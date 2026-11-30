<?php
// Legatech: contact form handler for SiteGround (PHP mail).
// PROVJERITI: posiljatelj mora biti adresa na vašoj domeni koju SiteGround smije koristiti.
const PRIMATELJ = 'info@legatech.hr';
const POSILJATELJ = 'web@legatech.hr';

header('X-Content-Type-Options: nosniff');

$wantsJson = isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false;

function odgovor(bool $ok, string $greska = ''): void {
    global $wantsJson;
    if ($wantsJson) {
        http_response_code($ok ? 200 : 400);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'error' => $greska], JSON_UNESCAPED_UNICODE);
    } else {
        header('Location: ./?upit=' . ($ok ? 'poslan' : 'greska') . '#upit', true, 303);
    }
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    odgovor(false, 'method');
}

// Honeypot: bots fill the hidden field, people don't.
if (!empty($_POST['web'])) {
    odgovor(true);
}

$clean = static function ($v, int $max): string {
    $v = is_string($v) ? trim($v) : '';
    $v = str_replace(["\r", "\0"], '', $v);
    return mb_substr($v, 0, $max);
};

$ime     = $clean($_POST['ime'] ?? '', 120);
$kontakt = $clean($_POST['kontakt'] ?? '', 160);
$poruka  = $clean($_POST['poruka'] ?? '', 4000);
$rok     = $clean($_POST['rok'] ?? '', 120);

// Kratki obrazac šalje usluga[] kao polje, veliki obrazac sa stranice kontakta
// šalje usluga kao jedan odabir, uz paket, tvrtku i budžet.
$usluge  = array_slice(array_map(fn($u) => $clean($u, 60), (array)($_POST['usluga'] ?? [])), 0, 4);
$paket   = $clean($_POST['paket'] ?? '', 60);
$tvrtka  = $clean($_POST['tvrtka'] ?? '', 160);
$budzet  = $clean($_POST['budzet'] ?? '', 60);

$jeEmail   = (bool)filter_var($kontakt, FILTER_VALIDATE_EMAIL);
$jeTelefon = strlen(preg_replace('/\D/', '', $kontakt)) >= 8;

if (mb_strlen($ime) < 2 || (!$jeEmail && !$jeTelefon)) {
    odgovor(false, 'validation');
}

$redak = static fn(string $oznaka, string $v): string => $v !== '' ? "{$oznaka}: {$v}\n" : '';

$tijelo = "Novi upit s web stranice\n\n"
        . "Ime: {$ime}\n"
        . "Kontakt: {$kontakt}\n"
        . $redak('Tvrtka', $tvrtka)
        . 'Usluge: ' . ($usluge ? implode(', ', $usluge) : '-') . "\n"
        . $redak('Paket', $paket)
        . $redak('Budžet', $budzet)
        . 'Rok: ' . ($rok !== '' ? $rok : '-') . "\n\n"
        . "Poruka:\n" . ($poruka !== '' ? $poruka : '-') . "\n";

$zaglavlja = [
    'From: Legatech web <' . POSILJATELJ . '>',
    'Content-Type: text/plain; charset=UTF-8',
];
if ($jeEmail) {
    $zaglavlja[] = 'Reply-To: ' . str_replace(["\n", "\r"], '', $kontakt);
}

$naslov = '=?UTF-8?B?' . base64_encode('Upit s weba: ' . $ime) . '?=';
$poslano = mail(PRIMATELJ, $naslov, $tijelo, implode("\r\n", $zaglavlja));

odgovor($poslano, $poslano ? '' : 'mail');
