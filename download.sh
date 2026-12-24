#!/bin/bash
set -euo pipefail

if [ $# -ne 1 ]; then
    echo "Please specify year+letter eg 2021b" >&2
    exit 1
fi
if ! command -v wget > /dev/null; then
    echo "wget is not installed" >&2
    exit 1
fi

cd "$(dirname "$0")"

# download and unpack in a temporary directory, so that ./input is only replaced if everything succeeds
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$tmp/input/tzdata-latest"
wget -P "$tmp/input" "https://www.iana.org/time-zones/repository/releases/tzdata$1.tar.gz"
tar -xvf "$tmp/input/tzdata$1.tar.gz" -C "$tmp/input/tzdata-latest"
sed -i -e 's/^\(Rule[\t ]*[^\t ]*[\t ]*[^\t ]*[\t ]*[^\t ]*[\t ]*[^\t ]*[\t ]*...\)[^\t ]*/\1/' "$tmp"/input/tzdata-latest/*

rm -rf ./input
mv "$tmp/input" ./input
