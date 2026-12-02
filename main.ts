import { writeFileSync } from 'node:fs';

const pitch = 'Vampire, grab our SPF 500 sunscreen. The villagers brought a roofer this time. Your skylight goes in at noon.';

writeFileSync('/output/entry.txt', pitch, 'utf8');
