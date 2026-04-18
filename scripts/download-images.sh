#!/bin/bash
# Download hand-picked Unsplash images for OBI Construction site.
set -e
cd "$(dirname "$0")/.."

BASE="https://images.unsplash.com"
Q="?w=2000&q=80&auto=format&fit=crop"

dl() {
  local id="$1" out="$2"
  if [ -f "$out" ]; then echo "exists $out"; return; fi
  curl -sSL "${BASE}/${id}${Q}" -o "$out" && echo "ok $out"
}

# Hero
dl "photo-1504307651254-35680f356dfd" "public/images/hero/hero-1.jpg"
dl "photo-1541888946425-d81bb19240f5" "public/images/hero/hero-2.jpg"

# Services (6)
dl "photo-1503387762-592deb58ef4e" "public/images/services/general.jpg"
dl "photo-1518005020951-eccb494ad742" "public/images/services/concrete.jpg"
dl "photo-1590725140738-59d3ebabd495" "public/images/services/cement.jpg"
dl "photo-1486406146926-c627a92ad1ab" "public/images/services/commercial.jpg"
dl "photo-1512917774080-9991f1c4c750" "public/images/services/residential.jpg"
dl "photo-1517089596392-fb9a9033e05b" "public/images/services/excavation.jpg"

# Gallery (9)
dl "photo-1448630360428-65456885c650" "public/images/gallery/g1.jpg"
dl "photo-1460317442991-0ec209397118" "public/images/gallery/g2.jpg"
dl "photo-1580587771525-78b9dba3b914" "public/images/gallery/g3.jpg"
dl "photo-1523217582562-09d0def993a6" "public/images/gallery/g4.jpg"
dl "photo-1519501025264-65ba15a82390" "public/images/gallery/g5.jpg"
dl "photo-1600585154340-be6161a56a0c" "public/images/gallery/g6.jpg"
dl "photo-1531834685032-c34bf0d84c77" "public/images/gallery/g7.jpg"
dl "photo-1599643478518-a784e5dc4c8f" "public/images/gallery/g8.jpg"
dl "photo-1504307651254-35680f356dfd" "public/images/gallery/g9.jpg"

# About
dl "photo-1521737604893-d14cc237f11d" "public/images/about/team.jpg"
dl "photo-1541888946425-d81bb19240f5" "public/images/about/site.jpg"

# Team — Shaun portrait (generic architect/contractor headshot)
dl "photo-1519085360753-af0119f7cbe7" "public/images/team/shaun.jpg"

echo "done"
