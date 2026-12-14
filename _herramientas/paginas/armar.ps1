# Arma las 6 paginas de tratamientos y actualiza sprite, menu y pie en las otras 4 paginas.
# Uso: clic derecho > Ejecutar con PowerShell, o en una terminal:  powershell -ExecutionPolicy Bypass -File armar.ps1
# OJO: vuelve a escribir las 6 paginas de tratamientos desde tratamientos.json y la plantilla.
# Si cambias una de esas paginas a mano, haz el cambio aqui tambien o se perdera.
# Archivo solo ASCII: todo el texto con tildes sale de los archivos UTF-8 de esta carpeta.
$ErrorActionPreference = 'Stop'
$gen = $PSScriptRoot
$web = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
$U = [Text.Encoding]::UTF8
$W = New-Object Text.UTF8Encoding($false)
function Read-Txt([string]$p) { return [IO.File]::ReadAllText($p, $U) }
function Save-Txt([string]$p, [string]$t) { [IO.File]::WriteAllText($p, $t, $W) }
function Norm([string]$t) { return $t.Replace("`r`n", "`n") }

$spriteT = Norm (Read-Txt "$gen\parcial-sprite.html")
$navT    = Norm (Read-Txt "$gen\parcial-nav.html")
$pieT    = Norm (Read-Txt "$gen\parcial-pie.html")
$plant   = Norm (Read-Txt "$gen\plantilla-tratamiento.html")
$frag    = (Read-Txt "$gen\fragmentos.json") | ConvertFrom-Json
# En PowerShell 5.1 ConvertFrom-Json entrega la lista entera como un solo objeto: se despliega aqui.
$trats   = @(((Read-Txt "$gen\tratamientos.json") | ConvertFrom-Json) | ForEach-Object { $_ })
if ($trats.Count -ne 6) { throw "Esperaba 6 tratamientos y hay $($trats.Count)" }
$N = "`n"
$CUR = ' aria-current="page"'

# ---------- Sprite (igual en todas las paginas) ----------
$sim = @()
foreach ($t in $trats) { $sim += '  <symbol id="t-' + $t.slug + '" viewBox="0 0 24 24"><path d="' + $t.icono + '"/></symbol>' }
$SPRITE = $spriteT.Replace('{{SIMBOLOS}}', ($sim -join $N)).TrimEnd()

# ---------- Menu ----------
function Build-Nav([string]$pag) {
  $esTrat = $false
  foreach ($t in $trats) { if ($t.slug -eq $pag) { $esTrat = $true } }
  $items = @()
  foreach ($t in $trats) {
    $c = ''; if ($t.slug -eq $pag) { $c = $CUR }
    $items += '            <li><a class="submenu__a" href="' + $t.slug + '.html"' + $c + '><span class="submenu__ico" aria-hidden="true"><svg><use href="#t-' + $t.slug + '"/></svg></span><span class="submenu__txt"><b>' + $t.nombre + '</b><small>Desde ' + $t.precio + '</small></span></a></li>'
  }
  $h = $navT
  if ($pag -eq 'index') { $h = $h.Replace('{{LOGO_HREF}}', '#inicio').Replace('{{OPINIONES_HREF}}', '#opiniones') }
  else { $h = $h.Replace('{{LOGO_HREF}}', 'index.html').Replace('{{OPINIONES_HREF}}', 'index.html#opiniones') }
  if ($esTrat) { $h = $h.Replace('{{SUB_ACTUAL}}', ' is-actual') } else { $h = $h.Replace('{{SUB_ACTUAL}}', '') }
  $h = $h.Replace('{{SUB_ITEMS}}', ($items -join $N))
  $h = $h.Replace('{{CUR_PRIMERA}}', $(if ($pag -eq 'primera-cita') { $CUR } else { '' }))
  $h = $h.Replace('{{CUR_EQUIPO}}', $(if ($pag -eq 'equipo') { $CUR } else { '' }))
  $h = $h.Replace('{{CUR_PREGUNTAS}}', $(if ($pag -eq 'preguntas') { $CUR } else { '' }))
  return $h.TrimEnd()
}

# ---------- Pie ----------
function Build-Pie([string]$pag) {
  $items = @()
  foreach ($t in $trats) {
    $c = ''; if ($t.slug -eq $pag) { $c = $CUR }
    $items += '          <li><a href="' + $t.slug + '.html"' + $c + '>' + $t.nombre + '</a></li>'
  }
  $h = $pieT.Replace('{{PIE_TRAT}}', ($items -join $N))
  if ($pag -eq 'index') { $h = $h.Replace('{{OPINIONES_HREF}}', '#opiniones') } else { $h = $h.Replace('{{OPINIONES_HREF}}', 'index.html#opiniones') }
  $h = $h.Replace('{{CUR_PRIMERA}}', $(if ($pag -eq 'primera-cita') { $CUR } else { '' }))
  $h = $h.Replace('{{CUR_EQUIPO}}', $(if ($pag -eq 'equipo') { $CUR } else { '' }))
  $h = $h.Replace('{{CUR_PREGUNTAS}}', $(if ($pag -eq 'preguntas') { $CUR } else { '' }))
  return $h.TrimEnd()
}

# ---------- Paginas de tratamiento ----------
$hechas = @()
foreach ($t in $trats) {
  $h = $plant
  if ([string]::IsNullOrEmpty($t.etiqueta)) { $h = $h.Replace('{{ETIQUETA}}' + $N, '') }
  else { $h = $h.Replace('{{ETIQUETA}}', $frag.etiqueta.Replace('{{TXT}}', $t.etiqueta)) }

  $meta = @(); foreach ($m in $t.meta) { $meta += '          <div><dt>' + $m[0] + '</dt><dd>' + $m[1] + '</dd></div>' }
  $para = @(); foreach ($x in $t.paraTi) { $para += '        <li><svg class="iso-mini" aria-hidden="true"><use href="#iso"/></svg> ' + $x + '</li>' }
  $incl = @(); foreach ($x in $t.incluye) { $incl += '        <li><svg class="iso-mini" aria-hidden="true"><use href="#iso"/></svg> ' + $x + '</li>' }
  $eta = @(); $i = 0
  foreach ($e in $t.etapas) { $i++; $eta += '      <li class="etapa" data-etapa data-reveal><span class="etapa__n" aria-hidden="true">' + $i.ToString('00') + '</span><h3>' + $e[0] + '</h3><p>' + $e[1] + '</p></li>' }
  $faq = @()
  foreach ($q in $t.faq) {
    $faq += '      <div class="qa" data-reveal><h3><button class="qa__q" type="button" aria-expanded="false">' + $q[0] + '<span class="qa__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path pathLength="1000" d="M6 10.5C8 15 16 15 18 10.5"/></svg></span></button></h3><div class="qa__a"><div><p>' + $q[1] + '</p></div></div></div>'
  }
  $otros = @()
  foreach ($o in $trats) {
    if ($o.slug -eq $t.slug) { continue }
    $otros += '      <li data-reveal><a class="otro" href="' + $o.slug + '.html"><span class="submenu__ico" aria-hidden="true"><svg><use href="#t-' + $o.slug + '"/></svg></span><span class="otro__txt"><b>' + $o.nombre + '</b><small>Desde ' + $o.precio + '</small></span><svg class="otro__ir" aria-hidden="true"><use href="#flecha"/></svg></a></li>'
  }
  if ($t.cuotas) { $pago = $frag.cuotas.Replace('{{MINUS}}', $t.minus) } else { $pago = $frag.contado }

  $h = $h.Replace('{{TITLE}}', $t.title).Replace('{{DESC}}', $t.desc).Replace('{{SLUG}}', $t.slug)
  $h = $h.Replace('{{NOMBRE}}', $t.nombre).Replace('{{NUM}}', $t.num)
  $h = $h.Replace('{{H1A}}', $t.h1a).Replace('{{H1B}}', $t.h1b).Replace('{{LEAD}}', $t.lead)
  $h = $h.Replace('{{PRECIO}}', $t.precio).Replace('{{PRECIO_EXTRA}}', $t.precioExtra)
  $h = $h.Replace('{{META}}', ($meta -join $N)).Replace('{{ICONO}}', $t.icono)
  $h = $h.Replace('{{PARA_TI}}', ($para -join $N)).Replace('{{INCLUYE}}', ($incl -join $N)).Replace('{{PAGO}}', $pago)
  $h = $h.Replace('{{ETAPAS}}', ($eta -join $N)).Replace('{{FAQ_B}}', $t.faqB).Replace('{{FAQ}}', ($faq -join $N))
  $h = $h.Replace('{{OTROS}}', ($otros -join $N))
  $h = $h.Replace('{{WA_TRAT}}', $t.waTrat).Replace('{{WA_CIERRE}}', $t.waCierre)
  $h = $h.Replace('{{SPRITE}}', $SPRITE).Replace('{{NAV}}', (Build-Nav $t.slug)).Replace('{{PIE}}', (Build-Pie $t.slug))
  if ($h.Contains('{{')) { throw ('Quedo un marcador sin llenar en ' + $t.slug) }
  Save-Txt "$web\$($t.slug).html" $h
  $hechas += "$($t.slug).html"
}

# ---------- Paginas existentes: sprite, menu, pie y version ----------
function Swap-Block([string]$h, [string]$ini, [string]$fin, [string]$nuevo, [string]$nombre) {
  $a = $h.IndexOf($ini)
  if ($a -lt 0) { throw "No encontre el inicio de $nombre" }
  $b = $h.IndexOf($fin, $a)
  if ($b -lt 0) { throw "No encontre el final de $nombre" }
  $b = $b + $fin.Length
  return $h.Substring(0, $a) + $nuevo + $h.Substring($b)
}
function Swap-Marked([string]$h, [string]$ini, [string]$fin, [string]$nuevo, [string]$nombre) {
  $a = $h.IndexOf($ini)
  if ($a -lt 0) { throw "No encontre el inicio de $nombre" }
  $b = $h.IndexOf($fin, $a)
  if ($b -lt 0) { throw "No encontre el final de $nombre" }
  $b = $h.IndexOf('-->', $b) + 3
  return $h.Substring(0, $a) + $nuevo + $h.Substring($b)
}

foreach ($pag in @('index', 'primera-cita', 'equipo', 'preguntas')) {
  $ruta = "$web\$pag.html"
  $h = Norm (Read-Txt $ruta)
  $h = Swap-Block $h '<svg width="0" height="0"' '</svg>' $SPRITE 'sprite'
  $h = Swap-Marked $h '<!-- ===== INICIO Navegaci' '<!-- ===== FIN Navegaci' (Build-Nav $pag) 'menu'
  $h = Swap-Marked $h '<!-- ===== INICIO Footer' '<!-- ===== FIN Footer' (Build-Pie $pag) 'pie'
  if ($pag -eq 'index') {
    $a = $h.IndexOf('<!-- ===== INICIO Tratamientos y precios')
    if ($a -ge 0) {
      $b = $h.IndexOf('<!-- ===== FIN Tratamientos y precios', $a)
      $b = $h.IndexOf('-->', $b) + 3
      while ($b -lt $h.Length -and $h[$b] -eq "`n") { $b++ }
      $h = $h.Substring(0, $a) + $h.Substring($b)
    }
  }
  $h = $h.Replace('?v=20261208b', '?v=20261208c')
  Save-Txt $ruta $h
  $hechas += "$pag.html"
}
'Listo: ' + ($hechas -join ', ')
