<?php
/**
 * Marta Duo – handler for the "Poptávka" (inquiry) form.
 *
 * Receives a JSON POST from the website and e-mails the inquiry to TO_EMAIL.
 * Spam protection: honeypot field, minimum fill-in time, per-IP rate limit.
 */

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------

// Where inquiries are delivered.
const TO_EMAIL = 'mmmarta.duo@gmail.com';

// Sender address. It must belong to the domain the site is hosted on (ideally
// an existing mailbox), otherwise the hosting may refuse or spam-flag the mail.
// null = "noreply@<domain of the site>".
const FROM_EMAIL = 'info@martaduo.com';
const FROM_NAME = 'Marta Duo web';

const MAX_SUBMISSIONS = 5;      // per IP address ...
const RATE_WINDOW = 3600;       // ... per this many seconds
const MIN_FILL_SECONDS = 2;     // a human can't fill the form faster than this

// ---------------------------------------------------------------------------

date_default_timezone_set('Europe/Prague');

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, bool $success, string $message, array $errors = []): void
{
	http_response_code($status);
	$payload = ['success' => $success, 'message' => $message];
	if ($errors) {
		$payload['errors'] = $errors;
	}
	echo json_encode($payload, JSON_UNESCAPED_UNICODE);
	exit();
}

/** Trim, drop control characters (incl. line breaks unless allowed), limit length. */
function clean($value, int $maxLength, bool $multiline = false): string
{
	if (!is_string($value)) {
		return '';
	}
	$value = str_replace(["\r\n", "\r"], "\n", $value);
	$pattern = $multiline ? '/[^\P{C}\n\t]/u' : '/\p{C}/u';
	$value = preg_replace($pattern, '', $value) ?? '';
	return mb_substr(trim($value), 0, $maxLength);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
	header('Allow: POST');
	respond(405, false, 'Povolena je pouze metoda POST.');
}

$data = json_decode(file_get_contents('php://input'), true);
if (!is_array($data)) {
	respond(400, false, 'Neplatný formát dat.');
}

$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';

// Language of the page the form was sent from. The visitor gets the answers in
// it; the e-mail for Marta Duo is always Czech.
$lang = ($data['lang'] ?? 'cs') === 'en' ? 'en' : 'cs';

$texts = [
	'cs' => [
		'too_fast'  => 'Odeslání bylo příliš rychlé. Zkuste to prosím znovu.',
		'name'      => 'Vyplňte prosím jméno a příjmení.',
		'email'     => 'Zadejte prosím platný e-mail.',
		'phone'     => 'Telefonní číslo má neplatný formát.',
		'message'   => 'Napište nám prosím zprávu.',
		'date'      => 'Datum akce má neplatný formát.',
		'rate'      => 'Příliš mnoho pokusů. Zkuste to prosím později nebo nám napište přímo e-mailem.',
		'mail_fail' => 'Odeslání se nepovedlo. Zkuste to prosím později nebo nám napište přímo e-mailem.',
		'sent'      => 'Děkujeme! Poptávku jsme přijaly a brzy se vám ozveme.',
	],
	'en' => [
		'too_fast'  => 'That was sent too quickly. Please try again.',
		'name'      => 'Please fill in your full name.',
		'email'     => 'Please enter a valid email address.',
		'phone'     => 'The phone number has an invalid format.',
		'message'   => 'Please write us a message.',
		'date'      => 'The event date has an invalid format.',
		'rate'      => 'Too many attempts. Please try again later or email us directly.',
		'mail_fail' => 'Sending failed. Please try again later or email us directly.',
		'sent'      => 'Thank you! We’ve received your enquiry and will get back to you soon.',
	],
];
$t = $texts[$lang];

// --- Spam checks -----------------------------------------------------------

// 1. Honeypot: the hidden "website" field is only ever filled in by bots.
//    Pretend success so they don't learn anything.
if (!empty($data['website'])) {
	error_log("send-offer: honeypot triggered from $ip");
	respond(200, true, $t['sent']);
}

// 2. Time between showing the form and submitting it (measured in the browser).
$elapsed = $data['elapsed'] ?? null;
if (!is_numeric($elapsed) || $elapsed < MIN_FILL_SECONDS * 1000) {
	error_log("send-offer: too fast / missing timing from $ip");
	respond(400, false, $t['too_fast']);
}

// --- Validation ------------------------------------------------------------

$name    = clean($data['jmeno'] ?? '', 100);
$email   = clean($data['email'] ?? '', 150);
$phone   = clean($data['telefon'] ?? '', 40);
$type    = clean($data['typ'] ?? '', 60);
$date    = clean($data['datum'] ?? '', 10);
$place   = clean($data['misto'] ?? '', 150);
$message = clean($data['zprava'] ?? '', 5000, true);

$errors = [];

if ($name === '') {
	$errors[] = $t['name'];
}
if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
	$errors[] = $t['email'];
}
if ($phone !== '' && !preg_match('/^[\d\s+\-()\/]+$/', $phone)) {
	$errors[] = $t['phone'];
}
if ($message === '') {
	$errors[] = $t['message'];
}

$dateFormatted = '';
if ($date !== '') {
	$parsed = DateTime::createFromFormat('!Y-m-d', $date);
	if ($parsed && $parsed->format('Y-m-d') === $date) {
		$dateFormatted = $parsed->format('j. n. Y');
	} else {
		$errors[] = $t['date'];
	}
}

if ($errors) {
	respond(400, false, implode(' ', $errors), $errors);
}

// --- Rate limiting (per IP, file based) --------------------------------------

$rateFile = sys_get_temp_dir() . '/marta_duo_offer_' . md5($ip) . '.json';
$now = time();
$submissions = [];
if (is_readable($rateFile)) {
	$stored = json_decode((string) @file_get_contents($rateFile), true);
	if (is_array($stored)) {
		$submissions = array_values(array_filter($stored, function ($t) use ($now) {
			return is_int($t) && ($now - $t) < RATE_WINDOW;
		}));
	}
}
if (count($submissions) >= MAX_SUBMISSIONS) {
	respond(429, false, $t['rate']);
}
$submissions[] = $now;
// If this fails we simply continue without rate limiting.
@file_put_contents($rateFile, json_encode($submissions), LOCK_EX);

// --- E-mail ------------------------------------------------------------------

$host = preg_replace('/^www\./i', '', strtolower($_SERVER['SERVER_NAME'] ?? 'localhost'));
$host = preg_replace('/[^a-z0-9.\-]/', '', $host);
$fromEmail = FROM_EMAIL ?: "noreply@$host";

$subject = 'Poptávka – ' . ($type !== '' ? $type : 'akce')
	. ($dateFormatted !== '' ? " – $dateFormatted" : '');

$lines = [
	'Nová poptávka z webu Marta Duo',
	'',
	"Jméno: $name",
	"E-mail: $email",
];
if ($phone !== '')         { $lines[] = "Telefon: $phone"; }
if ($type !== '')          { $lines[] = "Typ akce: $type"; }
if ($dateFormatted !== '') { $lines[] = "Datum akce: $dateFormatted"; }
if ($place !== '')         { $lines[] = "Místo konání: $place"; }
if ($lang === 'en')        { $lines[] = 'Jazyk: angličtina (odesláno z anglické verze webu)'; }
$lines[] = '';
$lines[] = 'Zpráva:';
$lines[] = $message;
$lines[] = '';
$lines[] = '---';
$lines[] = 'Odesláno: ' . date('j. n. Y H:i') . " ($host)";
$lines[] = 'Na tento e-mail můžete rovnou odpovědět – odpověď půjde zájemci.';

$body = str_replace("\n", "\r\n", implode("\n", $lines));

// $email is validated and contains no line breaks (see clean()), so it is safe in a header.
$headers = [
	'From: ' . mb_encode_mimeheader(FROM_NAME, 'UTF-8') . " <$fromEmail>",
	"Reply-To: $email",
	'MIME-Version: 1.0',
	'Content-Type: text/plain; charset=UTF-8',
	'Content-Transfer-Encoding: 8bit',
];

$sent = @mail(
	TO_EMAIL,
	mb_encode_mimeheader($subject, 'UTF-8'),
	$body,
	implode("\r\n", $headers),
	"-f$fromEmail"
);

if (!$sent) {
	error_log("send-offer: mail() failed for inquiry from $email");
	respond(500, false, $t['mail_fail']);
}

respond(200, true, $t['sent']);
