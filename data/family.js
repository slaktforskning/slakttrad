// Släktkrönika & data för Släkten Sandblom
// Alla uppgifter bygger på familjens släktforskning (Niklas Albin Johanssons pärm,
// korskontrollerad mot modern forskning, kyrkböcker och arkivhandlingar).

window.FAMILY_DATA_DEFAULT = {
  "meta": {
    "title": "Släkten Sandblom",
    "subtitle": "Från Tjörn, Hedekas, Västanfjärd och Nordjylland tillbaka till medeltidens adels- och kungahus",
    "rootPersonId": "utgangsperson",
    "language": "sv",
    "lastUpdated": "2026-12-27"
  },
  "branches": {
    "ff": {
      "label": "Farfar · Sandblom",
      "color": "#CBBBA8",
      "colorHover": "#BFA992",
      "accent": "#8C7055"
    },
    "fm": {
      "label": "Farmor · Tjörn, Månesköld & Krumme",
      "color": "#BAC6B2",
      "colorHover": "#A8B89E",
      "accent": "#4F6B54"
    },
    "mf": {
      "label": "Morfar · Ørum, Danmark",
      "color": "#B3BFC9",
      "colorHover": "#9FAFC0",
      "accent": "#4C6275"
    },
    "mm": {
      "label": "Mormor · Västanfjärd, Finland",
      "color": "#CAB2B5",
      "colorHover": "#BA9DA1",
      "accent": "#7E535A"
    }
  },
  "people": [
    {
      "id": "utgangsperson",
      "name": "Utgångsperson (Sandblom)",
      "shortName": "Utgångsperson",
      "initials": "US",
      "gender": "M",
      "birthYear": null,
      "birthDate": "",
      "birthPlace": "Sverige",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": "far",
      "motherId": "mor-nielsen",
      "spouses": [],
      "branch": "root",
      "summary": "Utgångsperson för släktträdet. Förenar bohuslänska storbönder och adelsätter på Tjörn (Månesköld, Green, Dufva, Krumme, Daa) med finlandssvensk skärgårdshistoria från Västanfjärd på Kimitoön och nordjylländska rötter från Ørum i Danmark.",
      "notes": "Klicka på Redigera för att lägga till foto, födelseår eller egna anteckningar.",
      "sources": [
        "Familjeuppgifter"
      ],
      "events": []
    },
    {
      "id": "far",
      "name": "Far (Sandblom)",
      "shortName": "Far",
      "initials": "FS",
      "gender": "M",
      "birthYear": null,
      "birthDate": "",
      "birthPlace": "",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "farfar-sandblom",
      "motherId": "farmor",
      "spouses": [
        "mor-nielsen"
      ],
      "branch": "ff",
      "summary": "Utgångspersonens far. Son till farfar Tommy Sandblom och farmor (f. Johansson) från Tjörn-grenen.",
      "notes": "",
      "sources": [
        "Familjeuppgifter"
      ],
      "events": []
    },
    {
      "id": "mor-nielsen",
      "name": "Mor (f. Nielsen)",
      "shortName": "Mor",
      "initials": "MN",
      "gender": "F",
      "birthYear": null,
      "birthDate": "",
      "birthPlace": "Surte",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "alfred-nielsen",
      "motherId": "eira-viola-henriksson",
      "spouses": [
        "far"
      ],
      "branch": "mm",
      "isOpenLead": true,
      "summary": "Utgångspersonens mor, dotter till Alfred Nielsen och Eira Viola Henriksson (medborgarskapsbeslutet i Surte 1976).",
      "notes": "Namn och födelsedatum dolda på publik sida av integritetsskäl (nu levande släkting).",
      "sources": [
        "Medborgarskapsbeslut 13 maj 1976, Länsstyrelsen i Älvsborgs län"
      ],
      "events": []
    },
    {
      "id": "farfar-sandblom",
      "name": "Tommy Frank Morgan Sandblom",
      "shortName": "Tommy Sandblom",
      "initials": "TS",
      "gender": "M",
      "birthYear": 1949,
      "birthDate": "1949",
      "birthPlace": "Hedekas-trakten, Bohuslän",
      "deathYear": 2022,
      "deathDate": "2022",
      "deathPlace": "Hedekas, Munkedals kommun, Bohuslän",
      "fatherId": "herder-sandblom",
      "motherId": "farfars-mor",
      "spouses": [
        "farmor"
      ],
      "branch": "ff",
      "summary": "Utgångspersonens farfar (1949–2022), hemmahörande i Hedekas i Munkedals kommun i Bohuslän och bl.a. aktiv inom fåravel. Son till Herder Natanael Sandblom. Vilar på Krokstad kyrkogård (Kr09 0021-22) — samma kyrkogård som sin farfar och farfars far!",
      "notes": "Fullständigt namn och gravplats på Krokstad kyrkogård bekräftade via SvenskaGravar.se samt dödsannons 2022 (exakta datum utelämnas enligt sidans integritetsregler för födda efter 1940).",
      "sources": [
        "Familjeuppgifter",
        "SvenskaGravar.se (Krokstad kyrkogård Kr09 0021-22)",
        "Dödsannons 2022 (familjesidan.se)"
      ],
      "events": [
        {
          "date": "1949–2022",
          "year": 1949,
          "type": "Hembygd",
          "title": "Hedekas & Krokstad i norra Bohuslän",
          "placeId": "hedekas",
          "place": "Hedekas, Munkedal, Bohuslän",
          "description": "Son till Herder Natanael Sandblom. Gravsatt på Krokstad kyrkogård."
        }
      ],
      "photoUrl": "assets/images/krokstads-kyrka.jpg",
      "photoFit": "cover"
    },
    {
      "id": "herder-sandblom",
      "name": "Herder Natanael Sandblom",
      "shortName": "Herder Sandblom",
      "initials": "HS",
      "gender": "M",
      "birthYear": 1925,
      "birthDate": "7 oktober 1925",
      "birthPlace": "Röd Lilla, Krokstads församling, Bohuslän",
      "deathYear": 1994,
      "deathDate": "29 november 1994",
      "deathPlace": "Maria Magdalena församling, Stockholm",
      "fatherId": "anders-ragnar-sandblom",
      "motherId": "hulda-emilia-andersson",
      "spouses": [
        "farfars-mor"
      ],
      "branch": "ff",
      "summary": "Utgångspersonens farfars far (generation 4)! Född den 7 oktober 1925 hos torparen Anders Ragnar Sandblom och Hulda Emilia Andersson på Röd Lilla i Krokstad (Sörbygden, Bohuslän). Far till Tommy Sandblom (1949–2022). Bodde senare i Stockholm (Maria Magdalena) och vilar på Skogskyrkogården (kv. 57, gravplats 00192).",
      "notes": "Väl primärkällbelagd via Riksarkivet Folkräkningen 1930 (Krokstad, Röd Lilla, församlingsboken s. 342, post-ID 130629272) och SvenskaGravar.se (Skogskyrkogården, gravsatt 15 dec 1994). Syskon i 1930 års folkräkning: Ragnar Sigvard (f. 1926) och Ingrid Alice Viktoria (f. 1928).",
      "sources": [
        "Riksarkivet Folkräkningen 1930 (Krokstad, Röd Lilla, s. 342, post 130629272)",
        "SvenskaGravar.se (Skogskyrkogården, Stockholm, kv. 57 nr 00192)"
      ],
      "events": [
        {
          "date": "7 okt 1925",
          "year": 1925,
          "type": "Födelse",
          "title": "Född på Röd Lilla i Krokstad",
          "placeId": "krokstad",
          "place": "Röd Lilla, Krokstad, Bohuslän",
          "description": "Född hos torparen Anders Ragnar Sandblom och Hulda Emilia Andersson (Folkräkningen 1930)."
        },
        {
          "date": "29 nov 1994",
          "year": 1994,
          "type": "Död",
          "title": "Avled i Stockholm (Maria Magdalena)",
          "placeId": "stockholm-skogskyrkogarden",
          "place": "Maria Magdalena & Skogskyrkogården, Stockholm",
          "description": "Avled 69 år gammal och gravsattes 15 december 1994 på Skogskyrkogården i Stockholm."
        }
      ],
      "photoUrl": "assets/images/skogskyrkogarden.jpg",
      "photoFit": "cover"
    },
    {
      "id": "farfars-mor",
      "name": "Farfars mor (rötter i Hallstahammar)",
      "shortName": "Farfars mor",
      "initials": "FM",
      "gender": "F",
      "birthYear": null,
      "birthDate": "",
      "birthPlace": "Hallstahammar-trakten, Västmanland (föräldrar)",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "herder-sandblom"
      ],
      "branch": "ff",
      "isOpenLead": true,
      "summary": "Utgångspersonens farfars mor (generation 4), gift med Herder Natanael Sandblom (1925–1994) och mor till Tommy Sandblom (1949–2022). Hennes föräldrar kom från Hallstahammar i Västmanland.",
      "notes": "Namn och datum dolda på publik sida av integritetsskäl.",
      "sources": [
        "Familjeuppgifter"
      ],
      "events": []
    },
    {
      "id": "anders-ragnar-sandblom",
      "name": "Anders Ragnar Sandblom (Röd Lilla, Krokstad)",
      "shortName": "Anders R. Sandblom",
      "initials": "AS",
      "gender": "M",
      "birthYear": 1901,
      "birthDate": "20 augusti 1901",
      "birthPlace": "Näset, Krokstads församling, Bohuslän",
      "deathYear": 1991,
      "deathDate": "10 september 1991",
      "deathPlace": "Krokstad, Munkedals kommun, Bohuslän",
      "fatherId": "edvin-tobiasson-sandblom",
      "motherId": "augusta-carlsdotter-sandblom",
      "spouses": [
        "hulda-emilia-andersson"
      ],
      "branch": "ff",
      "summary": "Utgångspersonens farfars farfar (generation 5)! Född den 20 augusti 1901 i Krokstad som son till Edvin Tobiasson Sandblom och Augusta Carlsdotter på Näset. Verkade som torpare på Röd Lilla i Krokstad (1930) tillsammans med hustrun Hulda Emilia Andersson; blev 90 år gammal och vilar på Krokstad kyrkogård (Kr02 0185a-b).",
      "notes": "Väl primärkällbelagd via Riksarkivet Folkräkningen 1910 (Krokstad moder, Näset, post 125680734), Folkräkningen 1930 (Krokstad, Röd Lilla, post 130629272) och SvenskaGravar.se (Krokstad kyrkogård Kr02 0185a-b).",
      "sources": [
        "Riksarkivet Folkräkningen 1910 (Krokstad, Näset, post 125680734)",
        "Riksarkivet Folkräkningen 1930 (Krokstad, Röd Lilla, post 130629272)",
        "SvenskaGravar.se (Krokstad kyrkogård Kr02 0185a-b)"
      ],
      "events": [
        {
          "date": "20 aug 1901",
          "year": 1901,
          "type": "Födelse",
          "title": "Född i Krokstad (Näset)",
          "placeId": "krokstad",
          "place": "Näset, Krokstad, Bohuslän",
          "description": "Son till Edvin Tobiasson Sandblom (1866–1950) och Augusta Carlsdotter (1872–1951)."
        },
        {
          "date": "1930",
          "year": 1930,
          "type": "Yrke",
          "title": "Torpare på Röd Lilla i Krokstad",
          "placeId": "krokstad",
          "place": "Röd Lilla, Krokstad, Bohuslän",
          "description": "Torpare med hustrun Hulda Emilia och barnen Herder Natanael (1925), Ragnar Sigvard (1926) och Ingrid Alice Viktoria (1928)."
        }
      ],
      "photoUrl": "assets/images/krokstads-kyrka.jpg",
      "photoFit": "cover"
    },
    {
      "id": "hulda-emilia-andersson",
      "name": "Hulda Emilia Sandblom (f. Andersson)",
      "shortName": "Hulda Emilia",
      "initials": "HA",
      "gender": "F",
      "birthYear": 1898,
      "birthDate": "14 september 1898",
      "birthPlace": "Krokstads församling, Bohuslän",
      "deathYear": 1980,
      "deathDate": "4 juli 1980",
      "deathPlace": "Krokstad, Munkedals kommun, Bohuslän",
      "fatherId": "anders-andersson-mo",
      "motherId": "anna-lisa-johannesdotter-krokstad",
      "spouses": [
        "anders-ragnar-sandblom"
      ],
      "branch": "ff",
      "summary": "Utgångspersonens farfars farmor (generation 5)! Född den 14 september 1898 i Krokstad som dotter till skogsarbetaren Anders Andersson (f. 1833 i Mo) och Anna Lisa Johannesdotter (f. 1862 i Krokstad) på Fjället Östra. Arbetade som piga på Lerhogen med Önne (1910), gifte sig med torparen Anders Ragnar Sandblom på Röd Lilla och blev mor till bl.a. Herder Natanael Sandblom (1925–1994). Vilar på Krokstad kyrkogård (Kr02 0185a-b).",
      "notes": "Väl primärkällbelagd via Riksarkivet Folkräkningen 1900 (Fjället Östra, post 110120139), 1910 (Lerhogen med Önne, post 125680767), 1930 (Röd Lilla, post 130629272) och SvenskaGravar.se (Kr02 0185a-b).",
      "sources": [
        "Riksarkivet Folkräkningen 1900 (Krokstad, Fjället Östra, post 110120139)",
        "Riksarkivet Folkräkningen 1910 (Krokstad, Lerhogen, post 125680767)",
        "Riksarkivet Folkräkningen 1930 (Krokstad, Röd Lilla, post 130629272)",
        "SvenskaGravar.se (Krokstad kyrkogård Kr02 0185a-b)"
      ],
      "events": []
    },
    {
      "id": "edvin-tobiasson-sandblom",
      "name": "Edvin Tobiasson Sandblom (Soldat · Näset, Krokstad)",
      "shortName": "Edvin Sandblom (1866)",
      "initials": "ES",
      "gender": "M",
      "birthYear": 1866,
      "birthDate": "2 maj 1866",
      "birthPlace": "Hoffoss, Krokstads församling, Bohuslän",
      "deathYear": 1950,
      "deathDate": "22 december 1950",
      "deathPlace": "Krokstad, Munkedals kommun, Bohuslän",
      "fatherId": "tobias-andersson-krokstad",
      "motherId": "maja-nilsdotter-krokstad",
      "spouses": [
        "augusta-carlsdotter-sandblom"
      ],
      "branch": "ff",
      "summary": "Generation 6 — och mannen som gav er släktnamnet Sandblom! Född den 2 maj 1866 på Hoffoss i Krokstad som son till torparen Tobias Andersson och Maja Nilsdotter. I 1890 års folkräkning står han som indelt soldat på Krokstads Sörgården under soldatnamnet 'Edwin Sandblom' — det var alltså så släktnamnet kom in i familjen! Senare jordägare på Näset i Krokstad med hustrun Augusta Carlsdotter och åtta barn (bl.a. Anders Ragnar, f. 1901).",
      "notes": "Väl primärkällbelagd i Krokstads kyrkoarkiv C/7 (1861–1869, nr 40, bildid=A0019121_00040, s. 71: f. 2 maj 1866 på Hoffoss; moder Maja Nilsdotter 38 år — Carolina Ivarsdotter i 1880 års folkräkning var styvmor!), Släktdata (Krokstad F2 SLD-id: 143008_F2_53500; kusinäktenskap med hustrun Augusta Carlsdotter, eftersom Edvins mor Maria Nilsdotter och Augustas far Carl Nilsson var helsyskon!), Folkräkningen 1880 (Hoffoss, post 118256575), Folkräkningen 1890 (Krokstads Sörgården, 'Edwin Sandblom, soldat', post 102901413), Folkräkningen 1910 (Näset, post 125680734) och SvenskaGravar.se (Kr02).",
      "sources": [
        "Krokstads kyrkoarkiv C/7 1861–1869 (bildid=A0019121_00040, nr 40)",
        "Riksarkivet Folkräkningen 1880, 1890 & 1910 (post 118256575, post 102901413, post 125680734)",
        "SvenskaGravar.se (Krokstad kyrkogård Kr02)"
      ],
      "events": [
        {
          "date": "2 maj 1866",
          "year": 1866,
          "type": "Födelse",
          "title": "Född på Hoffoss i Krokstad",
          "placeId": "krokstad",
          "place": "Hoffoss, Krokstad, Bohuslän",
          "description": "Son till torparen Tobias Andersson (1833–1899) och Maria/Maja Nilsdotter (f. 1827, d. 1870; Krokstad C/7 s. 71, bildid=A0019121_00040, nr 40).",
          "artifactId": "art-edvin-dop-1866"
        },
        {
          "date": "1890",
          "year": 1890,
          "type": "Yrke",
          "title": "Indelt soldat — tar soldatnamnet Sandblom!",
          "placeId": "krokstad",
          "place": "Krokstads Sörgården, Bohuslän",
          "description": "Skriven som 'Edwin Sandblom, soldat' i 1890 års folkräkning (post 102901413) — härifrån kommer släktnamnet Sandblom!"
        },
        {
          "date": "22 dec 1950",
          "year": 1950,
          "type": "Död",
          "title": "Avled i Krokstad (84 år)",
          "placeId": "krokstad",
          "place": "Krokstad kyrkogård, Bohuslän",
          "description": "Gravsatt på Krokstad kyrkogård (Kr02) tillsammans med hustrun Augusta."
        }
      ],
      "photoUrl": "assets/images/edvin-sandblom-dop-1866.jpg",
      "photoFit": "cover"
    },
    {
      "id": "augusta-carlsdotter-sandblom",
      "name": "Augusta Carlsdotter (Sandblom · Krokstad)",
      "shortName": "Augusta (1872)",
      "initials": "AC",
      "gender": "F",
      "birthYear": 1872,
      "birthDate": "20 september 1872",
      "birthPlace": "Bodilsröd, Krokstads församling, Bohuslän",
      "deathYear": 1951,
      "deathDate": "7 augusti 1951",
      "deathPlace": "Krokstad, Munkedals kommun, Bohuslän",
      "fatherId": "carl-nilsson-krokstad",
      "motherId": "johanna-andersdotter-krokstad",
      "spouses": [
        "edvin-tobiasson-sandblom"
      ],
      "branch": "ff",
      "summary": "Generation 6 på farfars Sandblom-linje! Född den 20 september 1872 (döpt 29 sep) på Bodilsröd i Krokstad som dotter till Carl Nilsson och Johanna Andersdotter. Gift med sin kusin, soldaten och jordägaren Edvin Tobiasson Sandblom på Näset i Krokstad (Augustas far Carl och Edvins mor Maria var helsyskon!), och mor till åtta barn (bl.a. Anders Ragnar, 1901–1991). Vilar på Krokstad kyrkogård (Kr02).",
      "notes": "Väl primärkällbelagd direkt i skannad originalkyrkbok Krokstad C/8 (1872 s. 17, nr 57, bildid=A0019122_00022: f. 20 sep, döpt 29 sep på Bodilsröd pag. 38), Släktdata (SLD-id: 143008_F2_59830), Folkräkningen 1880 (Krokstads Prästgård, post 118256976), 1910 (Näset, post 125680734) och SvenskaGravar.se (Kr02).",
      "sources": [
        "Krokstads kyrkoarkiv C/8 1870–1880 (bildid=A0019122_00022, s. 17, nr 57 — läst i original)",
        "Släktdata: Krokstad (O)-F2 (SLD-id: 143008_F2_59830)",
        "Riksarkivet Folkräkningen 1880 & 1910 (post 118256976 & post 125680734)",
        "SvenskaGravar.se (Krokstad kyrkogård Kr02)"
      ],
      "events": [
        {
          "date": "20 sep 1872",
          "year": 1872,
          "type": "Födelse",
          "title": "Född på Bodilsröd i Krokstad",
          "placeId": "krokstad",
          "place": "Bodilsröd, Krokstad, Bohuslän",
          "description": "Dotter till inhyses Carl Nilsson och Johanna Andersdotter på Bodilsröd (Krokstad C/8 bildid=A0019122_00022, nr 57).",
          "artifactId": "art-augusta-dop-1872"
        },
        {
          "date": "7 aug 1951",
          "year": 1951,
          "type": "Död",
          "title": "Avled i Krokstad (78 år)",
          "placeId": "krokstad",
          "place": "Krokstad kyrkogård, Bohuslän",
          "description": "Gravsatt på Krokstad kyrkogård (Kr02) tillsammans med maken Edvin Sandblom."
        }
      ],
      "photoUrl": "assets/images/augusta-carlsdotter-dop-1872.jpg",
      "photoFit": "cover"
    },
    {
      "id": "anders-andersson-mo",
      "name": "Anders Andersson (Skogvaktare · Östra Fjället, Krokstad)",
      "shortName": "Anders (f. 1833)",
      "initials": "AA",
      "gender": "M",
      "birthYear": 1833,
      "birthDate": "1833",
      "birthPlace": "Mo församling, Bohuslän",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "Krokstad, Bohuslän",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "anna-lisa-johannesdotter-krokstad"
      ],
      "branch": "ff",
      "summary": "Generation 6 på farfars sida! Född 1833 i Mo socken (Bohuslän), hemmansbrukare i Budalen/Fjället (1880) och skogvaktare / skogsarbetare på Östra Fjället i Krokstad. Gift 1:a med Elisabeth Andersdotter (1824–1887, d. 26 apr 1887 på Fjället) och 2:a den 24 september 1890 med den 29 år yngre Anna Lisa Johannesdotter (f. 1862 på Åseröd). Far till Hulda Emilia Andersson (1898–1980, farfars farmor).",
      "notes": "Väl primärkällbelagd via Riksarkivet Folkräkningen 1880 (Budalen och Fjellet, post 118255896), Folkräkningen 1900 (Fjället Östra, post 110120139) samt Släktdata (Krokstad V2, lysning 24 sep 1890, SLD-id: 143008_V2_14720; 1:a hustrun Elisabets död 26 apr 1887, SLD-id: 143008_D2_52300). Tidigare dödsår '1906' har avförts då Krokstad D2 1906-06-26 avsåg ett spädbarn f. 1904. I Mo (O)-F2 föddes två kandidater 1833 (20 jan på Hökelund och 29 dec i Hofveröd), så hans föräldrar lämnas öppna tills husförhörslängden ger exakt födelsedatum.",
      "sources": [
        "Riksarkivet Folkräkningen 1880 & 1900 (post 118255896 & post 110120139)",
        "Släktdata: Krokstad (O)-V2 (1890-09-24, SLD-id: 143008_V2_14720) & D2 (SLD-id: 143008_D2_52300)"
      ],
      "events": [
        {
          "date": "24 sep 1890",
          "year": 1890,
          "type": "Vigsel",
          "title": "Vigsel med Anna Lisa Johannesdotter",
          "placeId": "krokstad",
          "place": "Krokstad, Bohuslän",
          "description": "Skogvaktaren Anders Andersson på Östra Fjället vigdes med Anna Lisa Johannesdotter från Åseröd (SLD-id: 143008_V2_14720)."
        }
      ]
    },
    {
      "id": "anna-lisa-johannesdotter-krokstad",
      "name": "Anna Lisa Johannesdotter (Åseröd & Östra Fjället, Krokstad)",
      "shortName": "Anna Lisa (1862)",
      "initials": "AJ",
      "gender": "F",
      "birthYear": 1862,
      "birthDate": "28 november 1862",
      "birthPlace": "Åseröd, Krokstads församling, Bohuslän",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "johannes-eriksson-aserod",
      "motherId": "anna-maria-johansdotter-aserod",
      "spouses": [
        "anders-andersson-mo"
      ],
      "branch": "ff",
      "summary": "Generation 6 på farfars sida! Född den 28 november 1862 (döpt 2 dec) på Åseröd i Krokstad som dotter till torparen och backstugesittaren Johannes Eriksson och Anna Maria Johansdotter. Vigdes den 24 september 1890 med skogvaktaren Anders Andersson på Östra Fjället och blev mor till Hulda Emilia Andersson (1898–1980).",
      "notes": "Väl primärkällbelagd direkt i skannad originalkyrkbok Krokstad C/7 (1862 s. 25, nr 110, bildid=A0019121_00017 — tidigare felläst som 'Olofsson', nu rättad genom direkt granskning av originalbilderna för 1862 nr 110 och systern Augusta Mathilda 1866 nr 38, bildid=A0019121_00040, där fadern tydligt skrivs 'Eriksson, Johannes, Torp. u. Åseröd'!), Släktdata (SLD-id: 143008_F2_49800 & V2 143008_V2_14720) samt Folkräkningen 1900 (Fjället Östra, post 110120139).",
      "sources": [
        "Krokstads kyrkoarkiv C/7 1861–1869 (bildid=A0019121_00017, s. 25, nr 110 — läst i original)",
        "Släktdata: Krokstad (O)-F2 (SLD-id: 143008_F2_49800) & V2 (1890-09-24, SLD-id: 143008_V2_14720)",
        "Riksarkivet Folkräkningen 1900 (Fjället Östra, post 110120139)"
      ],
      "events": [
        {
          "date": "28 nov 1862",
          "year": 1862,
          "type": "Födelse",
          "title": "Född på Åseröd i Krokstad",
          "placeId": "krokstad",
          "place": "Åseröd, Krokstad, Bohuslän",
          "description": "Dotter till torparen Johannes Eriksson och Anna Maria Johansdotter på Åseröd pag. 266 (Krokstad C/7 bildid=A0019121_00017, nr 110).",
          "artifactId": "art-anna-lisa-dop-1862"
        },
        {
          "date": "24 sep 1890",
          "year": 1890,
          "type": "Vigsel",
          "title": "Vigsel med Anders Andersson",
          "placeId": "krokstad",
          "place": "Krokstad, Bohuslän",
          "description": "Backsittaredotter på Åseröd, gift med skogvaktaren Anders Andersson på Östra Fjället (SLD-id: 143008_V2_14720)."
        }
      ],
      "photoUrl": "assets/images/anna-lisa-dop-1862.jpg",
      "photoFit": "cover"
    },
    {
      "id": "johannes-eriksson-aserod",
      "name": "Johannes Eriksson (Torpare · Åseröd, Krokstad)",
      "shortName": "Johannes (1822–1891)",
      "initials": "JE",
      "gender": "M",
      "birthYear": 1822,
      "birthDate": "7 juni 1822",
      "birthPlace": "Krokstads församling, Bohuslän",
      "deathYear": 1891,
      "deathDate": "7 februari 1891",
      "deathPlace": "Åseröd, Krokstads församling, Bohuslän",
      "fatherId": "erik-johnsson-krokstad",
      "motherId": "brita-larsdotter-krokstad",
      "spouses": [
        "anna-maria-johansdotter-aserod"
      ],
      "branch": "ff",
      "summary": "Generation 7 på farfars sida — nyupptäckt och rättad genom originalkyrkboken! Född den 7 juni 1822 i Krokstad som son till Erik Johnsson och Brita Larsdotter. Vigdes den 27 oktober 1848 som dräng på Åseröd med Anna Maria Johansdotter från Långeland under Prästgården och verkade som torpare och backstugesittare på Åseröd (pag. 266). Far till bl.a. Anna Lisa (f. 1862) och Augusta Mathilda (f. 1866). Avled på Åseröd den 7 februari 1891, exakt 68 år och 8 månader gammal.",
      "notes": "Väl primärkällbelagd direkt i tre skannade originaluppslag i Krokstads kyrkoarkiv: C/7 1862 nr 110 (Anna Lisa, bildid=A0019121_00017), C/7 1866 nr 38 (Augusta Mathilda, bildid=A0019121_00040) och C/8 1872 nr 30 (dopvittne med hustrun Anna Maria, bildid=A0019122_00020). Födelse- och dödsdatum från Släktdata (SLD-id: 143008_F2_13720 & 143008_D2_53920) matchar på dagen (68 år 8 mån). Ersätter tidigare felaktiga kopplingen till Johannes Olofsson i Borgen.",
      "sources": [
        "Krokstads kyrkoarkiv C/7 & C/8 (bildid=A0019121_00017, A0019121_00040 & A0019122_00020 — lästa i original)",
        "Släktdata: Krokstad (O)-F2 (1822-06-07, SLD-id: 143008_F2_13720), V2 (1848-10-27) & D2 (1891-02-07, SLD-id: 143008_D2_53920)"
      ],
      "events": [
        {
          "date": "7 jun 1822",
          "year": 1822,
          "type": "Födelse",
          "title": "Född i Krokstad",
          "placeId": "krokstad",
          "place": "Krokstad, Bohuslän",
          "description": "Son till Erik Johnsson och Brita Larsdotter (SLD-id: 143008_F2_13720)."
        },
        {
          "date": "27 okt 1848",
          "year": 1848,
          "type": "Vigsel",
          "title": "Vigsel med Anna Maria Johansdotter",
          "placeId": "krokstad",
          "place": "Krokstad, Bohuslän",
          "description": "Drängen Johannes Eriksson i Åseröd och pigan Anna Maria Johansdotter från Långeland under Prästgården (Krokstad V2)."
        },
        {
          "date": "7 feb 1891",
          "year": 1891,
          "type": "Död",
          "title": "Avled på Åseröd (68 år 8 mån)",
          "placeId": "krokstad",
          "place": "Åseröd, Krokstad, Bohuslän",
          "description": "Åldern 68 år 8 månader stämmer på dagen med födelsen 7 juni 1822 (SLD-id: 143008_D2_53920)."
        }
      ]
    },
    {
      "id": "anna-maria-johansdotter-aserod",
      "name": "Anna Maria Johansdotter (Åseröd, Krokstad · f. ca 1825)",
      "shortName": "Anna Maria (ca 1825)",
      "initials": "AM",
      "gender": "F",
      "birthYear": 1825,
      "birthDate": "ca 1825",
      "birthPlace": "Bohuslän (okänd födelsesocken)",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "johannes-eriksson-aserod"
      ],
      "branch": "ff",
      "summary": "Generation 7 på farfars sida — rättad genom originalkyrkboken! Född omkring 1825 (37 år vid dottern Anna Lisas födelse i november 1862 och 41 år vid Augusta Mathildas födelse i april 1866). Piga i Långeland under Krokstads prästgård vid vigseln den 27 oktober 1848 med Johannes Eriksson på Åseröd.",
      "notes": "Väl primärkällbelagd direkt i skannade originalböckerna Krokstad C/7 (1862 nr 110, bildid=A0019121_00017; 1866 nr 38, bildid=A0019121_00040) och C/8 (1872 nr 30, bildid=A0019122_00020) samt vigsel i Släktdata (Krokstad V2 1848-10-27). Ingen Anna Maria med far Johan föddes i Krokstad, Sanne, Mo eller Hede 1824–1826, så hon kom sannolikt från en grannsocken (födelsesocken återfinns i Krokstads husförhörslängd för Åseröd pag. 266).",
      "sources": [
        "Krokstads kyrkoarkiv C/7 & C/8 (bildid=A0019121_00017, A0019121_00040 & A0019122_00020 — lästa i original)",
        "Släktdata: Krokstad (O)-V2 (1848-10-27)"
      ],
      "events": [
        {
          "date": "27 okt 1848",
          "year": 1848,
          "type": "Vigsel",
          "title": "Vigsel med Johannes Eriksson",
          "placeId": "krokstad",
          "place": "Krokstad, Bohuslän",
          "description": "Pigan Anna Maria Johansdotter i Långeland u. Prästgården vigdes med drängen Johannes Eriksson i Åseröd."
        }
      ]
    },
    {
      "id": "erik-johnsson-krokstad",
      "name": "Erik Johnsson / Jansson (Krokstads Prästgård)",
      "shortName": "Erik Johnsson",
      "initials": "EJ",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1700-tal",
      "birthPlace": "Bohuslän",
      "deathYear": 1836,
      "deathDate": "trol. 21 juli 1836",
      "deathPlace": "Krokstads Prästgård, Bohuslän",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "brita-larsdotter-krokstad"
      ],
      "branch": "ff",
      "certainty": "probable",
      "summary": "Generation 8 på farfars sida (trolig, via kyrkboksavskrift i Släktdata)! Vigdes den 23 december 1809 i Krokstad med änkan Brita Larsdotter på Prästgården och fick sex barn på Krokstads Prästgård 1810–1826, däribland Johannes Eriksson (f. 7 juni 1822).",
      "notes": "Bygger på Släktdatas avskrifter av Krokstads kyrkoarkiv: F2 1822-06-07 (SLD-id: 143008_F2_13720, exakt dagsmatch med Johannes Erikssons dödsålder 1891) och V2 1809-12-23 (Erik Jansson & änkan Brita Larsdotter, Prästgården). Sannolikt identisk med torparen Erik Jönsson som avled på Prästgården 21 juli 1836. Märkt 'trolig' tills skannad originalbok/HFL kontrollerats.",
      "sources": [
        "Släktdata: Krokstad (O)-F2 (1822-06-07, SLD-id: 143008_F2_13720) & V2 (1809-12-23)"
      ],
      "events": [
        {
          "date": "23 dec 1809",
          "year": 1809,
          "type": "Vigsel",
          "title": "Vigsel med Brita Larsdotter",
          "placeId": "krokstad",
          "place": "Krokstads Prästgård, Bohuslän",
          "description": "Drängen Erik Jansson och änkan Brita Larsdotter på Prästgården (Krokstad V2)."
        }
      ]
    },
    {
      "id": "brita-larsdotter-krokstad",
      "name": "Brita Larsdotter (Krokstads Prästgård)",
      "shortName": "Brita Larsdotter",
      "initials": "BL",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1700-tal",
      "birthPlace": "Bohuslän",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "erik-johnsson-krokstad"
      ],
      "branch": "ff",
      "certainty": "probable",
      "summary": "Generation 8 på farfars sida (trolig, via Släktdata)! Änka på Krokstads Prästgård vid vigseln den 23 december 1809 med Erik Johnsson/Jansson och mor till sex barn på Prästgården, däribland Johannes Eriksson (f. 7 juni 1822).",
      "notes": "Bygger på Släktdatas avskrifter av Krokstads kyrkoarkiv (F2 SLD-id: 143008_F2_13720 & V2 1809-12-23). Märkt 'trolig' tills skannad originalbok kontrollerats.",
      "sources": [
        "Släktdata: Krokstad (O)-F2 (1822-06-07, SLD-id: 143008_F2_13720) & V2 (1809-12-23)"
      ],
      "events": []
    },
    {
      "id": "carl-nilsson-krokstad",
      "name": "Carl Nilsson (Bodilsröd & Krokstads Prästgård)",
      "shortName": "Carl Nilsson (1819)",
      "initials": "CN",
      "gender": "M",
      "birthYear": 1819,
      "birthDate": "4 juni 1819",
      "birthPlace": "Bodilsröd, Krokstads församling, Bohuslän",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "nils-pehrsson-sanne",
      "motherId": "catharina-andersdotter-krokstad",
      "spouses": [
        "johanna-andersdotter-krokstad"
      ],
      "branch": "ff",
      "summary": "Generation 7 på farfars sida — och äldre bror till Edvin Sandbloms mor Maria Nilsdotter (anförlust/kusinäktenskap)! Född den 4 juni 1819 ('Kalle') på Bodilsröd i Krokstad som äldste son till torparen Nils Pehrsson och Catharina Andersdotter. Bodde på Halmstad under Prästgården vid 1:a vigseln (1842) med Sara Jönsdotter (d. 11 feb 1871 på Bodilsröd; dottern Gustafva föddes 11 maj 1866 på samma kyrkbokssida som systersonen Edvin!). Gift 2:a den 5 september 1871 med Johanna Andersdotter och far till Augusta Carlsdotter (1872–1951).",
      "notes": "Väl primärkällbelagd i skannade originalböckerna Krokstad C/7 (1866 nr 43, bildid=A0019121_00040, s. 71) och C/8 (1872 nr 57, bildid=A0019122_00022, s. 17), Folkräkningen 1880 (Krokstads Prästgård, post 118256976) samt Släktdata (F2 1819-06-04 SLD-id: 143008_F2_9810, V2 1842-05-27 & 1871-09-05 SLD-id: 143008_V2_12000). Alla åtta syskon efter Nils Pehrsson & Catharina Andersdotter har kartlagts i Krokstad F2 och bekräftar att Carl (1819) och Maria (1827) var helsyskon!",
      "sources": [
        "Krokstads kyrkoarkiv C/7 & C/8 (bildid=A0019121_00040 nr 43 & A0019122_00022 nr 57 — lästa i original)",
        "Släktdata: Krokstad (O)-F2 (1819-06-04, SLD-id: 143008_F2_9810) & V2 (1871-09-05, SLD-id: 143008_V2_12000)",
        "Riksarkivet Folkräkningen 1880 (Krokstads Prästgård, post 118256976)"
      ],
      "events": [
        {
          "date": "4 jun 1819",
          "year": 1819,
          "type": "Födelse",
          "title": "Född på Bodilsröd i Krokstad",
          "placeId": "krokstad",
          "place": "Bodilsröd, Krokstad, Bohuslän",
          "description": "Äldste son till torparen Nils Pehrsson och Catharina Andersdotter (SLD-id: 143008_F2_9810)."
        },
        {
          "date": "5 sep 1871",
          "year": 1871,
          "type": "Vigsel",
          "title": "2:a vigseln med Johanna Andersdotter",
          "placeId": "krokstad",
          "place": "Bodilsröd, Krokstad, Bohuslän",
          "description": "Torparen Carl Nilsson och pigan Johanna Andersdotter på Bodilsröd (SLD-id: 143008_V2_12000)."
        }
      ]
    },
    {
      "id": "johanna-andersdotter-krokstad",
      "name": "Johanna Andersdotter (Bodilsröd & Prästgården, Krokstad)",
      "shortName": "Johanna (1833–1908)",
      "initials": "JA",
      "gender": "F",
      "birthYear": 1833,
      "birthDate": "8 mars 1833 (enl. dödbok)",
      "birthPlace": "Krokstads församling, Bohuslän",
      "deathYear": 1908,
      "deathDate": "28 oktober 1908",
      "deathPlace": "Krokstad, Bohuslän",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "carl-nilsson-krokstad"
      ],
      "branch": "ff",
      "summary": "Generation 7 på farfars sida! Född 1833 (8 mars 1833 enligt dödboken), piga på Bodilsröd vid vigseln den 5 september 1871 med torparen Carl Nilsson, mor till Augusta Carlsdotter (1872–1951). Avled den 28 oktober 1908 i Krokstad som torpareänka.",
      "notes": "Väl primärkällbelagd i skannad originalbok Krokstad C/8 (1872 nr 57, bildid=A0019122_00022), Folkräkningen 1880 (post 118256976) samt Släktdata (V2 1871-09-05 SLD-id: 143008_V2_12000; D2 1908-10-28 SLD-id: 143008_D2_61150). Enda Johanna med far Anders i Krokstad F2 1833 föddes 29 april 1833 på Almtorp (Anders Larsson & Sara Johansdotter) — på grund av datumskillnaden (8 mars vs 29 april) lämnas hennes föräldrar öppna tills husförhörslängden kontrollerats.",
      "sources": [
        "Krokstads kyrkoarkiv C/8 1870–1880 (bildid=A0019122_00022, nr 57 — läst i original)",
        "Släktdata: Krokstad (O)-V2 (1871-09-05, SLD-id: 143008_V2_12000) & D2 (1908-10-28, SLD-id: 143008_D2_61150)",
        "Riksarkivet Folkräkningen 1880 (Krokstads Prästgård, post 118256976)"
      ],
      "events": [
        {
          "date": "28 okt 1908",
          "year": 1908,
          "type": "Död",
          "title": "Avled i Krokstad (75 år)",
          "placeId": "krokstad",
          "place": "Krokstad, Bohuslän",
          "description": "Torpareänkan Johanna Andersdotter, f. 8 mars 1833 enligt dödboken (SLD-id: 143008_D2_61150)."
        }
      ]
    },
    {
      "id": "tobias-andersson-krokstad",
      "name": "Tobias Andersson (Hoffoss & Ältnäs, Krokstad)",
      "shortName": "Tobias Andersson (1833)",
      "initials": "TA",
      "gender": "M",
      "birthYear": 1833,
      "birthDate": "4 augusti 1833",
      "birthPlace": "Ältnäs (Alnäs), Krokstads församling, Bohuslän",
      "deathYear": 1899,
      "deathDate": "7 oktober 1899",
      "deathPlace": "Hoffoss, Krokstads församling, Bohuslän",
      "fatherId": null,
      "motherId": "elin-engelbrechtsdotter",
      "spouses": [
        "maja-nilsdotter-krokstad"
      ],
      "branch": "ff",
      "summary": "Generation 7 på farfars Sandblom-linje! Född den 4 augusti 1833 (döpt 5 aug; 1 aug enligt dödboken) på Ältnäs i Krokstad som son till änkan Elin Engelbrechtsdotter ('oägta, fader obekant'). Dräng på Presttorp under Krokstads prästgård vid vigseln den 15 december 1854 med Maria (Maja) Nilsdotter från Halmstad, sedan torpare på Hoffoss (Myren Torp). Far till soldaten Edvin Tobiasson Sandblom (f. 1866). Gift 2:a den 22 april 1873 med Karolina Ivarsdotter (f. 1830 i Hede). Avled på Hoffoss den 7 oktober 1899.",
      "notes": "Väl primärkällbelagd i Krokstads kyrkoarkiv C/5 (1823–1837, bildid=C0041365_00085, s. 151), C/7 (1866 nr 40, bildid=A0019121_00040, s. 71 — läst i original), A I/13 (Ältnäs, bildid=C0041344_00055, s. 64), A I/21 (Hoffoss Östergård/Myren Torp, bildid=C0041352_00142, s. 143), Folkräkningen 1880 (post 118256575) samt Släktdata (V2 1854-12-15 SLD-id: 143008_V2_8970, V2 1873-04-22 & D2 1899-10-07 SLD-id: 143008_D2_57310).",
      "sources": [
        "Krokstads kyrkoarkiv C/5 (bildid=C0041365_00085, s. 151) & C/7 (bildid=A0019121_00040, s. 71)",
        "Krokstads kyrkoarkiv A I/13 & A I/21 (bildid=C0041344_00055 & C0041352_00142)",
        "Släktdata: Krokstad (O)-V2 (1854-12-15, SLD-id: 143008_V2_8970) & D2 (1899-10-07, SLD-id: 143008_D2_57310)",
        "Riksarkivet Folkräkningen 1880 (Hoffoss, post 118256575)"
      ],
      "events": [
        {
          "date": "4 aug 1833",
          "year": 1833,
          "type": "Födelse",
          "title": "Född på Ältnäs i Krokstad",
          "placeId": "krokstad",
          "place": "Ältnäs, Krokstad, Bohuslän",
          "description": "Född som son till änkan Elin Engelbrechtsdotter (f. 1803; Krokstad C/5 bildid=C0041365_00085)."
        },
        {
          "date": "15 dec 1854",
          "year": 1854,
          "type": "Vigsel",
          "title": "Vigsel med Maria Nilsdotter",
          "placeId": "krokstad",
          "place": "Krokstads Prästgård, Bohuslän",
          "description": "Drängen i Presttorp och hemmadottern Maria Nilsdotter i Halmstad under Krokstads prästgård (SLD-id: 143008_V2_8970)."
        },
        {
          "date": "7 okt 1899",
          "year": 1899,
          "type": "Död",
          "title": "Avled på Hoffoss (66 år)",
          "placeId": "krokstad",
          "place": "Hoffoss, Krokstad, Bohuslän",
          "description": "Avled på Hoffoss den 7 oktober 1899 (SLD-id: 143008_D2_57310)."
        }
      ],
      "photoUrl": "assets/images/krokstads-kyrka.jpg",
      "photoFit": "cover"
    },
    {
      "id": "maja-nilsdotter-krokstad",
      "name": "Maria (Maja) Nilsdotter (Halmstad & Hoffoss, Krokstad)",
      "shortName": "Maja Nilsdotter (1827)",
      "initials": "MN",
      "gender": "F",
      "birthYear": 1827,
      "birthDate": "hösten 1827 (trol. 2 november 1827)",
      "birthPlace": "Krokstads Prästgård, Bohuslän",
      "deathYear": 1870,
      "deathDate": "19 maj 1870",
      "deathPlace": "Hoffoss, Krokstads församling, Bohuslän",
      "fatherId": "nils-pehrsson-sanne",
      "motherId": "catharina-andersdotter-krokstad",
      "spouses": [
        "tobias-andersson-krokstad"
      ],
      "branch": "ff",
      "summary": "Generation 7 på farfars Sandblom-linje — och yngre syster till Carl Nilsson (anförlust/kusinäktenskap)! Född om hösten 1827 (2 november 1827 räknat från dödsåldern) på Krokstads Prästgård som dotter till torparen Nils Pehrsson och Catharina Andersdotter. Vigdes den 15 december 1854 från Halmstad under Prästgården med Tobias Andersson och blev mor till soldaten Edvin Tobiasson Sandblom (f. 2 maj 1866 på Hoffoss, då Maja var 38 år). Avled tidigt på Hoffoss den 19 maj 1870, bara fyra år efter Edvins födelse.",
      "notes": "Väl primärkällbelagd direkt i skannad originalbok Krokstad C/7 (1866 nr 40, bildid=A0019121_00040, s. 71: modrens ålder tydligt '38' år i maj 1866!) samt Släktdata: död 19 maj 1870 på Hoffoss, Make: Tobias Andersson, 42 år 6 mån 17 dgr = f. 2 nov 1827 (SLD-id: 143008_D2_43170); vigsel 15 dec 1854 från Halmstad u. Prästgården (SLD-id: 143008_V2_8970); födelse 'om hösten' 1827 på Prästgården (SLD-id: 143008_F2_16570). Ingen annan Maria Nilsdotter föddes i Krokstad 1826–1831 — vilket bekräftar syskonskapet med Carl Nilsson (1819)!",
      "sources": [
        "Krokstads kyrkoarkiv C/7 1861–1869 (bildid=A0019121_00040, s. 71, nr 40 — läst i original)",
        "Släktdata: Krokstad (O)-F2 (1827, SLD-id: 143008_F2_16570), V2 (1854-12-15, SLD-id: 143008_V2_8970) & D2 (1870-05-19, SLD-id: 143008_D2_43170)"
      ],
      "events": [
        {
          "date": "nov 1827",
          "year": 1827,
          "type": "Födelse",
          "title": "Född på Krokstads Prästgård",
          "placeId": "krokstad",
          "place": "Krokstads Prästgård, Bohuslän",
          "description": "Född 'om hösten' 1827 (2 nov enligt dödsåldern) som dotter till Nils Pehrsson och Catharina Andersdotter (SLD-id: 143008_F2_16570)."
        },
        {
          "date": "19 maj 1870",
          "year": 1870,
          "type": "Död",
          "title": "Avled på Hoffoss (42 år)",
          "placeId": "krokstad",
          "place": "Hoffoss, Krokstad, Bohuslän",
          "description": "Torparhustru till Tobias Andersson, avled 42 år 6 mån 17 dgr gammal när sonen Edvin bara var 4 år (SLD-id: 143008_D2_43170)."
        }
      ]
    },
    {
      "id": "nils-pehrsson-sanne",
      "name": "Nils Pehrsson (Ulkeröd, Sanne & Krokstads Prästgård)",
      "shortName": "Nils Pehrsson (1793)",
      "initials": "NP",
      "gender": "M",
      "birthYear": 1793,
      "birthDate": "12 augusti 1793",
      "birthPlace": "Ulkeröd, Sanne församling, Bohuslän",
      "deathYear": 1867,
      "deathDate": "8 december 1867",
      "deathPlace": "Krokstad, Bohuslän",
      "fatherId": "per-hansson-ulkerod",
      "motherId": "marta-nilsdotter-ulkerod",
      "spouses": [
        "catharina-andersdotter-krokstad"
      ],
      "branch": "ff",
      "certainty": "probable",
      "summary": "Generation 8 på farfars sida — gemensam anfader (anförlust) till både Edvin Sandblom och hans hustru Augusta Carlsdotter! Född den 12 augusti 1793 på Ulkeröd i Sanne som son till Per Hansson och Marta Nilsdotter. Dräng och senare torpare på Bodilsröd, Krokstads Prästgård och Halmstad; vigd den 23 november 1817 med Catharina Andersdotter och far till åtta barn (bl.a. Carl f. 1819 och Maria f. 1827). Avled i Krokstad den 8 december 1867, exakt 74 år, 3 månader och 26 dagar gammal.",
      "notes": "Mycket stark kyrkbokskedja i Släktdata: dödsåldern 74 år 3 mån 26 dgr vid döden 8 dec 1867 (Krokstad D2 SLD-id: 143008_D2_41540) stämmer på dagen med födelsen 12 aug 1793 på Ulkeröd i Sanne (Sanne F2 SLD-id: 143007_F2_18480), och inga andra Nils med far Per föddes i Krokstad 1788–1797. Vigsel 23 nov 1817 i Krokstads Prästgård (SLD-id: 143008_V2_2110). Märkt 'trolig' tills husförhörslängd i skannat original kontrollerats.",
      "sources": [
        "Släktdata: Sanne (O)-F2 (1793-08-12, SLD-id: 143007_F2_18480)",
        "Släktdata: Krokstad (O)-V2 (1817-11-23, SLD-id: 143008_V2_2110) & D2 (1867-12-08, SLD-id: 143008_D2_41540)"
      ],
      "events": [
        {
          "date": "12 aug 1793",
          "year": 1793,
          "type": "Födelse",
          "title": "Född på Ulkeröd i Sanne",
          "placeId": "sanne",
          "place": "Ulkeröd, Sanne, Bohuslän",
          "description": "Son till Per Hansson och Marta Nilsdotter på Ulkeröd (SLD-id: 143007_F2_18480)."
        },
        {
          "date": "23 nov 1817",
          "year": 1817,
          "type": "Vigsel",
          "title": "Vigsel med Catharina Andersdotter",
          "placeId": "krokstad",
          "place": "Krokstads Prästgård, Bohuslän",
          "description": "Drängen Nils Pehrsson och pigan Catharina Andersdotter på Prästgården (SLD-id: 143008_V2_2110)."
        },
        {
          "date": "8 dec 1867",
          "year": 1867,
          "type": "Död",
          "title": "Avled i Krokstad (74 år)",
          "placeId": "krokstad",
          "place": "Krokstad, Bohuslän",
          "description": "Torparen Nils Pehrsson, 74 år 3 mån 26 dgr — stämmer på dagen med födelsen 12 aug 1793 (SLD-id: 143008_D2_41540)."
        }
      ],
      "photoUrl": "assets/images/sanne-kyrka.jpg",
      "photoFit": "cover"
    },
    {
      "id": "catharina-andersdotter-krokstad",
      "name": "Catharina Andersdotter (Krokstads Prästgård)",
      "shortName": "Catharina (g. 1817)",
      "initials": "CA",
      "gender": "F",
      "birthYear": null,
      "birthDate": "ca 1790-tal",
      "birthPlace": "Bohuslän",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "nils-pehrsson-sanne"
      ],
      "branch": "ff",
      "certainty": "probable",
      "summary": "Generation 8 på farfars sida — gemensam anmoder (anförlust) till både Edvin Sandblom och hans hustru Augusta Carlsdotter! Piga på Krokstads Prästgård vid vigseln den 23 november 1817 med Nils Pehrsson och mor till åtta barn i Krokstad 1819–1834, däribland Carl (1819) och Maria (1827).",
      "notes": "Källbelagd i Släktdata: vigsel 23 nov 1817 (SLD-id: 143008_V2_2110) samt samtliga åtta barn i Krokstad F2 (Kalle 1819, Anna Britta 1821, Petter 1822, Fredrik 1825, Maria 1827, Fredrik 1831, Anna Stina 1832, Christina 1834). Hennes exakta födelse- och dödsdatum återstår att kontrollera i Krokstads husförhörslängd (Prästgården/Bodilsröd).",
      "sources": [
        "Släktdata: Krokstad (O)-V2 (1817-11-23, SLD-id: 143008_V2_2110) & F2 (SLD-id: 143008_F2_9810, 143008_F2_16570)"
      ],
      "events": []
    },
    {
      "id": "per-hansson-ulkerod",
      "name": "Per Hansson (Ulkeröd, Sanne · 1753–1800)",
      "shortName": "Per Hansson (1753)",
      "initials": "PH",
      "gender": "M",
      "birthYear": 1753,
      "birthDate": "ca april 1753",
      "birthPlace": "Sanne församling, Bohuslän",
      "deathYear": 1800,
      "deathDate": "30 november 1800",
      "deathPlace": "Ulkeröd, Sanne församling, Bohuslän",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "marta-nilsdotter-ulkerod"
      ],
      "branch": "ff",
      "certainty": "probable",
      "summary": "Generation 9 på farfars sida (dubbel anfader via sonen Nils Pehrsson)! Bonde på Ulkeröd i Sanne socken, gift med Marta Nilsdotter (far till Karin 1790, Nils 1793 och Börta 1797) samt senare Britta Andersdotter (sonen Hans 1798). Avled på Ulkeröd den 30 november 1800, 47 år och 7 månader gammal.",
      "notes": "Bygger på Släktdata: Sanne F2 (SLD-id: 143007_F2_18480), Sanne D2 1800-11-30 (SLD-id: 143007_D2_7340, 47 år 7 mån -> f. ca april 1753) samt bouppteckning 15 dec 1800 i Sörbygdens häradsrätt (Tunge-Stångenäs-Sörbygdens-Sotenäs HD B11). Trolig födelse i Sanne F2 17 april 1753 på Vassbotten (Hans Bengtsson & Börta Hansdotter) — lämnad öppen tills bouppteckning/originalbok granskats.",
      "sources": [
        "Släktdata: Sanne (O)-F2 (1793-08-12, SLD-id: 143007_F2_18480) & D2 (1800-11-30, SLD-id: 143007_D2_7340)"
      ],
      "events": [
        {
          "date": "30 nov 1800",
          "year": 1800,
          "type": "Död",
          "title": "Avled på Ulkeröd i Sanne (47 år)",
          "placeId": "sanne",
          "place": "Ulkeröd, Sanne, Bohuslän",
          "description": "Bonde på Ulkeröd, avled 47 år 7 mån gammal; bouppteckning förrättades 15 dec 1800 (SLD-id: 143007_D2_7340)."
        }
      ]
    },
    {
      "id": "marta-nilsdotter-ulkerod",
      "name": "Marta Nilsdotter (Ulkeröd, Sanne)",
      "shortName": "Marta Nilsdotter",
      "initials": "MN",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1700-tal",
      "birthPlace": "Sanne / Bohuslän",
      "deathYear": 1797,
      "deathDate": "ca 1797",
      "deathPlace": "Ulkeröd, Sanne, Bohuslän",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "per-hansson-ulkerod"
      ],
      "branch": "ff",
      "certainty": "probable",
      "summary": "Generation 9 på farfars sida (dubbel anmoder via sonen Nils Pehrsson)! Gift med Per Hansson på Ulkeröd i Sanne och mor till Karin (1790), Nils (12 augusti 1793) och Börta (7 mars 1797). Avled sannolikt kort efter Börtas födelse 1797 eftersom maken fick ett barn med Britta Andersdotter i april 1798.",
      "notes": "Bygger på Släktdatas avskrift av Sanne F2 (SLD-id: 143007_F2_18480). Märkt 'trolig' tills skannad originalbok kontrollerats.",
      "sources": [
        "Släktdata: Sanne (O)-F2 (1793-08-12, SLD-id: 143007_F2_18480)"
      ],
      "events": []
    },
    {
      "id": "elin-engelbrechtsdotter",
      "name": "Elin Engelbrechtsdotter (Gjörben & Ältnäs, Krokstad)",
      "shortName": "Elin (1803–1837)",
      "initials": "EE",
      "gender": "F",
      "birthYear": 1803,
      "birthDate": "22 september 1803",
      "birthPlace": "Gjörben (Jörben), Krokstads församling, Bohuslän",
      "deathYear": 1837,
      "deathDate": "18 april 1837",
      "deathPlace": "Ältnäs (Ahlnäs), Krokstads församling, Bohuslän",
      "fatherId": "engelbrecht-rasmusson",
      "motherId": "catharina-jacobsdotter-krokstad",
      "spouses": [],
      "branch": "ff",
      "summary": "Generation 8 på farfars sida! Född den 22 september 1803 på Gjörben i Krokstad som dotter till Engelbrecht Rasmusson och Catharina Jacobsdotter i Österbön. Vigdes bara 17 år gammal (19 nov 1820) med bonden Herman Johnsson på Ältnäs och fick fem barn 1821–1829. Som ung änka födde hon på Ältnäs den 4 augusti 1833 sonen Tobias Andersson (far till Edvin Sandblom). Gifte om sig den 8 september 1836 med drängen Olof Olsson från Hede, fick sonen Engelbrekt i mars 1837 och avled en månad senare, den 18 april 1837, bara 33 år gammal.",
      "notes": "Väl primärkällbelagd i Krokstads kyrkoarkiv C/4 (1780–1822, bildid=C0041364_00173, s. 323), A I/13 (1830–1834, Ältnäs, bildid=C0041344_00055, s. 64) samt Släktdata: 1:a vigsel 19 nov 1820 (SLD-id: 143008_V2_2720), 2:a vigsel 8 sep 1836 (SLD-id: 143008_V2_5300) och död 18 apr 1837 på Ahlnäs, 33 år 6 mån 20 dgr (SLD-id: 143008_D2_20710).",
      "sources": [
        "Krokstads kyrkoarkiv C/4 (bildid=C0041364_00173, s. 323) & A I/13 (bildid=C0041344_00055, s. 64)",
        "Släktdata: Krokstad (O)-V2 (SLD-id: 143008_V2_2720 & 143008_V2_5300) & D2 (1837-04-18, SLD-id: 143008_D2_20710)"
      ],
      "events": [
        {
          "date": "22 sep 1803",
          "year": 1803,
          "type": "Födelse",
          "title": "Född på Gjörben i Krokstad",
          "placeId": "krokstad",
          "place": "Gjörben, Krokstad, Bohuslän",
          "description": "Dotter till Engelbrecht Rasmusson och Catharina Jacobsdotter (Krokstad C/4 bildid=C0041364_00173)."
        },
        {
          "date": "19 nov 1820",
          "year": 1820,
          "type": "Vigsel",
          "title": "1:a vigseln på Ältnäs (17 år)",
          "placeId": "krokstad",
          "place": "Ältnäs, Krokstad, Bohuslän",
          "description": "Hemmadotter i Österbön, vigd med bonden Herman Johnsson på Ältnäs (SLD-id: 143008_V2_2720)."
        },
        {
          "date": "18 apr 1837",
          "year": 1837,
          "type": "Död",
          "title": "Avled på Ältnäs (33 år)",
          "placeId": "krokstad",
          "place": "Ältnäs, Krokstad, Bohuslän",
          "description": "Avled en månad efter sonen Engelbrekts födelse, 33 år 6 mån 20 dgr gammal (SLD-id: 143008_D2_20710)."
        }
      ]
    },
    {
      "id": "engelbrecht-rasmusson",
      "name": "Engelbrecht Rasmusson (Österbön, Krokstad)",
      "shortName": "Engelbrecht (1775–1812)",
      "initials": "ER",
      "gender": "M",
      "birthYear": 1775,
      "birthDate": "26 februari 1775",
      "birthPlace": "Österbön, Krokstads församling, Bohuslän",
      "deathYear": 1812,
      "deathDate": "18 oktober 1812",
      "deathPlace": "Österbön, Krokstads församling, Bohuslän",
      "fatherId": "rasmus-svensson-siman",
      "motherId": "elin-andersdotter-osterbon",
      "spouses": [
        "catharina-jacobsdotter-krokstad"
      ],
      "branch": "ff",
      "summary": "Generation 9 på farfars sida! Född den 26 februari 1775 (döpt 28 feb) på Österbön i Krokstad som son till rusthållaren Rasmus Svensson Fiman (Siman) och Elin Andersdotter — uppkallad efter sin farbror Engelbrekt (f. 1731 i Sanne). Vigdes den 30 december 1800 i Krokstad med Catharina Jacobsdotter och blev bonde i Österbön, far till bl.a. Andreas (1801) och Elin (1803). Avled tidigt den 18 oktober 1812 på Österbön, bara 37 år gammal.",
      "notes": "Väl primärkällbelagd i Krokstads kyrkoarkiv C/3 (1741–1780, bildid=C0041363_00224, s. 431), C/4 (vigsel 30 dec 1800, bildid=C0041364_00034, s. 49), A I/1 (1803–1805, Österbön, bildid=C0041332_00054, s. 25) samt Släktdata (F1 SLD-id: 143008_F1_43220; V2 SLD-id: 143008_V2_80; D2 1812-10-18, 37 år 5 mån 2 dgr, SLD-id: 143008_D2_7890).",
      "sources": [
        "Krokstads kyrkoarkiv C/3 (bildid=C0041363_00224, s. 431) & C/4 (bildid=C0041364_00034, s. 49)",
        "Krokstads kyrkoarkiv A I/1 (bildid=C0041332_00054, s. 25)",
        "Släktdata: Krokstad (O)-F1 (143008_F1_43220), V2 (143008_V2_80) & D2 (1812-10-18, SLD-id: 143008_D2_7890)"
      ],
      "events": [
        {
          "date": "26 feb 1775",
          "year": 1775,
          "type": "Födelse",
          "title": "Född på Österbön i Krokstad",
          "placeId": "krokstad",
          "place": "Österbön, Krokstad, Bohuslän",
          "description": "Son till rusthållaren Rasmus Svensson Fiman (Siman) och Elin Andersdotter (C/3 bildid=C0041363_00224)."
        },
        {
          "date": "30 dec 1800",
          "year": 1800,
          "type": "Vigsel",
          "title": "Vigsel med Catharina Jacobsdotter",
          "placeId": "krokstad",
          "place": "Krokstad, Bohuslän",
          "description": "Vigda näst sista dagen på 1700-talet i Krokstad (C/4 bildid=C0041364_00034; SLD-id: 143008_V2_80)."
        },
        {
          "date": "18 okt 1812",
          "year": 1812,
          "type": "Död",
          "title": "Avled på Österbön (37 år)",
          "placeId": "krokstad",
          "place": "Österbön, Krokstad, Bohuslän",
          "description": "Bonden Engelbrekt Rasmusson avled den 18 oktober 1812 på Österbön (SLD-id: 143008_D2_7890)."
        }
      ]
    },
    {
      "id": "catharina-jacobsdotter-krokstad",
      "name": "Catharina Jacobsdotter (Bergane Hög & Österbön, Krokstad)",
      "shortName": "Catharina (1779–1839)",
      "initials": "CJ",
      "gender": "F",
      "birthYear": 1779,
      "birthDate": "19 januari 1779 (ev. ca 1774)",
      "birthPlace": "Bergane Hög, Krokstads församling, Bohuslän",
      "deathYear": 1839,
      "deathDate": "3 december 1839",
      "deathPlace": "Österbön, Krokstads församling, Bohuslän",
      "fatherId": "jakob-jakobsson-bonberg",
      "motherId": "anna-andersdotter-bergane",
      "spouses": [
        "engelbrecht-rasmusson"
      ],
      "branch": "ff",
      "summary": "Generation 9 på farfars sida! Gift 1:a den 30 december 1800 i Krokstad med Engelbrecht Rasmusson (1775–1812) i Österbön och mor till Elin Engelbrechtsdotter (1803–1837). Som änka i Österbön gifte hon om sig den 29 april 1814 med Anders Öst och avled på Österbön den 3 december 1839, 60 år, 10 månader och 14 dagar gammal — en exakt åldersuppgift som pekar direkt på Katarina, född 19 januari 1779 på Bergane Hög.",
      "notes": "Väl primärkällbelagd i Krokstads kyrkoarkiv C/4 (bildid=C0041364_00034), A I/1 (bildid=C0041332_00054) samt Släktdata: 2:a vigsel 29 apr 1814 med Anders Öst i Österbön (SLD-id: 143008_V2_1550) och död 3 dec 1839 (SLD-id: 143008_D2_22690, 60 år 10 mån 14 dgr = f. 19 jan 1779, exakt dagsmatch med SLD-id: 143008_F1_45640). OBS: Tidigare anteckning utifrån vigseln 1800 / A I/1 angav ca 1774, så kopplingen till föräldrarna på Bergane Hög (1779) står märkt som 'trolig' tills A I/1 dubbelkollats i original.",
      "sources": [
        "Krokstads kyrkoarkiv C/4 & A I/1 (bildid=C0041364_00034 & C0041332_00054)",
        "Släktdata: Krokstad (O)-V2 (1814-04-29, SLD-id: 143008_V2_1550), D2 (1839-12-03, SLD-id: 143008_D2_22690) & F1 (1779-01-19, SLD-id: 143008_F1_45640)"
      ],
      "events": [
        {
          "date": "19 jan 1779",
          "year": 1779,
          "type": "Födelse",
          "title": "Född på Bergane Hög (trol.)",
          "placeId": "krokstad",
          "place": "Bergane Hög, Krokstad, Bohuslän",
          "description": "Exakt dagsmatch med dödsåldern 1839: Katarina, dotter till Jakob Jakobsson Bönberg och Anna Andersdotter (SLD-id: 143008_F1_45640)."
        },
        {
          "date": "29 apr 1814",
          "year": 1814,
          "type": "Vigsel",
          "title": "2:a vigseln med Anders Öst",
          "placeId": "krokstad",
          "place": "Österbön, Krokstad, Bohuslän",
          "description": "Änkan Catharina Jakobsdotter i Österbön gifte om sig med Anders Öst (SLD-id: 143008_V2_1550)."
        },
        {
          "date": "3 dec 1839",
          "year": 1839,
          "type": "Död",
          "title": "Avled på Österbön (60 år)",
          "placeId": "krokstad",
          "place": "Österbön, Krokstad, Bohuslän",
          "description": "Hustrun Catharina Jakobsdotter, 60 år 10 mån 14 dgr, make: Anders Öst (SLD-id: 143008_D2_22690)."
        }
      ]
    },
    {
      "id": "jakob-jakobsson-bonberg",
      "name": "Jakob Jakobsson Bönberg (Bergane Hög, Krokstad)",
      "shortName": "Jakob Bönberg",
      "initials": "JB",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1700-tal",
      "birthPlace": "Bohuslän",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "anna-andersdotter-bergane"
      ],
      "branch": "ff",
      "certainty": "probable",
      "summary": "Generation 10 på farfars sida (trolig, via Släktdata)! Bosatt på Bergane Hög i Krokstad, gift med Anna Andersdotter och far till Katarina (född 19 januari 1779 — exakt dagsmatch med Catharina Jacobsdotters dödsålder i Österbön 1839).",
      "notes": "Bygger på Släktdatas avskrift av Krokstad F1 1779-01-19 (SLD-id: 143008_F1_45640). OBS: Ska inte förväxlas med den äldre änkemannen Jakob Jakobsson på Stora Bergane (vigd 1758 med en annan Anna Andersdotter), som avled redan 20 mars 1764 vid 64 års ålder (SLD-id: 143008_D1_33460). Märkt 'trolig' tills husförhörslängd A I/1 kontrollerats i original.",
      "sources": [
        "Släktdata: Krokstad (O)-F1 (1779-01-19, Bergane Hög, SLD-id: 143008_F1_45640)"
      ],
      "events": []
    },
    {
      "id": "anna-andersdotter-bergane",
      "name": "Anna Andersdotter (Bergane Hög, Krokstad)",
      "shortName": "Anna (Bergane Hög)",
      "initials": "AA",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1700-tal",
      "birthPlace": "Bohuslän",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "jakob-jakobsson-bonberg"
      ],
      "branch": "ff",
      "certainty": "probable",
      "summary": "Generation 10 på farfars sida (trolig, via Släktdata)! Gift med Jakob Jakobsson Bönberg på Bergane Hög i Krokstad och mor till Katarina (född 19 januari 1779).",
      "notes": "Bygger på Släktdatas avskrift av Krokstad F1 1779-01-19 (SLD-id: 143008_F1_45640). Märkt 'trolig' tills husförhörslängd A I/1 kontrollerats i original.",
      "sources": [
        "Släktdata: Krokstad (O)-F1 (1779-01-19, Bergane Hög, SLD-id: 143008_F1_45640)"
      ],
      "events": []
    },
    {
      "id": "rasmus-svensson-siman",
      "name": "Rasmus Svensson Fiman (Siman · Österbön, 1728–1785)",
      "shortName": "Rasmus Fiman (1728)",
      "initials": "RS",
      "gender": "M",
      "birthYear": 1728,
      "birthDate": "döpt 6 augusti 1728 (trol.)",
      "birthPlace": "Stora Lersäter, Sanne / Österbön, Krokstad, Bohuslän",
      "deathYear": 1785,
      "deathDate": "16 januari 1785 (ev. ca 1805)",
      "deathPlace": "Österbön, Krokstads församling, Bohuslän",
      "fatherId": "sven-rasmusson-rannelanda",
      "motherId": "ingeborg-godesdotter-sanne",
      "spouses": [
        "elin-andersdotter-osterbon"
      ],
      "branch": "ff",
      "summary": "Generation 10 på farfar Sandbloms bohuslänska sida! Rusthållare på Österbön i Krokstad (i dopboken 1775 skriven 'Rasmus Svensson Fiman', även läst 'Siman' på grund av 1700-talets långa s), gift med Elin Andersdotter och far till åtta kända barn i Österbön 1754–1775 (Karin, Olof, Anna, Elin, Elin, Sven, Ingeborg och Engelbrecht). Dödsnotisen i Krokstad (16 jan 1785, 57 år -> f. ca 1728) och den exakta namnkedjan (syskonen Karin & Engelbrekt, modern Ingeborg) binder honom starkt till Rasmus, döpt den 6 augusti 1728 på Stora Lersäter i grannsocknen Sanne!",
      "notes": "Väl primärkällbelagd i Krokstads kyrkoarkiv C/3 (1775, bildid=C0041363_00224, s. 431; Släktdata SLD-id: 143008_F1_43220, 'Rasmus, Svensson Fiman') och Släktdata Krokstad D1 (1785-01-16, Österbön, 57 år, SLD-id: 143008_D1_45000). Ingen annan Rasmus med far Sven föddes i Krokstad 1692–1755, medan grannsocknen Sanne (Stora Lersäter) har Rasmus döpt 6 aug 1728 (SLD-id: 143007_F2_5610) med syskonen Karin (1724) och Engelbrekt (1731) — exakt de namn Rasmus gav sina egna barn på Österbön! OBS: I Krokstads äldsta husförhörslängd A I/1 (1803–1805, bildid=C0041332_00054, s. 25) förekommer 'Inhyses Rasmus Svensson, f. 1730, död' vid Kerstin Eriksdotter (f. 1756), vilket kan vara antingen en överförd avliden make eller en annan namne i Österbön — föräldrakopplingen i Sanne märks därför som 'trolig' tills originalbok/bouppteckning granskats.",
      "sources": [
        "Krokstads kyrkoarkiv C/3 1741–1780 (bildid=C0041363_00224, s. 431) & A I/1 (bildid=C0041332_00054, s. 25)",
        "Släktdata: Krokstad (O)-F1 (SLD-id: 143008_F1_43220) & D1 (1785-01-16, SLD-id: 143008_D1_45000)",
        "Släktdata: Sanne (O)-F2 (dop 1728-08-06, Stora Lersäter, SLD-id: 143007_F2_5610)"
      ],
      "events": [
        {
          "date": "6 aug 1728",
          "year": 1728,
          "type": "Födelse",
          "title": "Döpt på Stora Lersäter i Sanne (trol.)",
          "placeId": "sanne",
          "place": "Stora Lersäter, Sanne, Bohuslän",
          "description": "Son till Sven Rasmusson (från Härö i Rännelanda) och Ingeborg Gödesdotter (SLD-id: 143007_F2_5610)."
        },
        {
          "date": "1754–1775",
          "year": 1754,
          "type": "Livshändelse",
          "title": "Rusthållare i Österbön (8 barn)",
          "placeId": "krokstad",
          "place": "Österbön, Krokstad, Bohuslän",
          "description": "Fick åtta barn på Österbön med Elin Andersdotter, från Karin (1754) och Ingeborg (1769) till Engelbrecht (1775)."
        },
        {
          "date": "16 jan 1785",
          "year": 1785,
          "type": "Död",
          "title": "Avled på Österbön (57 år)",
          "placeId": "krokstad",
          "place": "Österbön, Krokstad, Bohuslän",
          "description": "Rasmus Svensson i Österbön avled 57 år gammal (SLD-id: 143008_D1_45000)."
        }
      ],
      "photoUrl": "assets/images/krokstads-kyrka.jpg",
      "photoFit": "cover"
    },
    {
      "id": "elin-andersdotter-osterbon",
      "name": "Elin Andersdotter (Österbön, Krokstad)",
      "shortName": "Elin (Österbön)",
      "initials": "EA",
      "gender": "F",
      "birthYear": 1730,
      "birthDate": "ca 1730-tal",
      "birthPlace": "Bohuslän",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "rasmus-svensson-siman"
      ],
      "branch": "ff",
      "summary": "Generation 10 på farfar Sandbloms sida! Gift med rusthållaren Rasmus Svensson Fiman (Siman) på Österbön i Krokstad och mor till åtta barn 1754–1775, däribland Engelbrecht Rasmusson (f. 26 feb 1775).",
      "notes": "Väl primärkällbelagd i Krokstads kyrkoarkiv C/3 (bildid=C0041363_00224, s. 431) samt Släktdata Krokstad F1 (åtta barn 1754–1775 i Österbön). Vigsel och hennes exakta föräldrar har inte återfunnits i Släktdatas register för Krokstad, Sanne, Mo eller Hede (öppet spår i angränsande socken).",
      "sources": [
        "Krokstads kyrkoarkiv C/3 1741–1780 (bildid=C0041363_00224, s. 431)",
        "Släktdata: Krokstad (O)-F1 (SLD-id: 143008_F1_43220)"
      ],
      "events": []
    },
    {
      "id": "sven-rasmusson-rannelanda",
      "name": "Sven Rasmusson (Härö i Rännelanda & Stora Lersäter)",
      "shortName": "Sven Rasmusson (g. 1722)",
      "initials": "SR",
      "gender": "M",
      "birthYear": 1698,
      "birthDate": "ca 1690–1701",
      "birthPlace": "Härö, Rännelanda församling, Dalsland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "ingeborg-godesdotter-sanne"
      ],
      "branch": "ff",
      "certainty": "probable",
      "summary": "Generation 11 på farfars sida — här korsar Sandblom-linjen landskapsgränsen in i Dalsland! Från Härö i Rännelanda socken, vigd den 28 december 1722 i Sanne med Ingeborg Gödesdotter från Stora Lersäter. Far till Karin (1724), Rasmus (döpt 6 aug 1728), Engelbrekt (1731) på Stora Lersäter samt Hans (1735) efter flytten till Sälgfjället i Rännelanda.",
      "notes": "Bygger på Släktdatas avskrifter: Sanne V5 1722-12-28 (SLD-id: 143007_V5_920, 'X Rännelanda Härö'), Sanne F2 1728-08-06 (SLD-id: 143007_F2_5610) samt Rännelanda F2 1735-01-24 (Sälgfjället, SLD-id: 150707_F2_3820). Rännelandas födelsebok (F2) har en uttalad arkivlucka 1688–1701 som täcker Svens egen födelse — dock förekommer 'Rasmus & Anna' på Härö 1682–1706 (t.ex. sonen Hans döpt 11 apr 1706, SLD-id: 150707_F2_2320), sannolika föräldrar/syskon som ej läggs in utan direkt belägg.",
      "sources": [
        "Släktdata: Sanne (O)-V5 (1722-12-28, SLD-id: 143007_V5_920) & F2 (1728-08-06, SLD-id: 143007_F2_5610)",
        "Släktdata: Rännelanda (P)-F2 (1735-01-24, Sälgfjället, SLD-id: 150707_F2_3820)"
      ],
      "events": [
        {
          "date": "28 dec 1722",
          "year": 1722,
          "type": "Vigsel",
          "title": "Vigsel i Sanne med Ingeborg Gödesdotter",
          "placeId": "sanne",
          "place": "Lersäter, Sanne, Bohuslän",
          "description": "Sven Rasmusson från Härö i Rännelanda (Dalsland) vigdes med Ingeborg Gödesdotter från Lersäter (SLD-id: 143007_V5_920)."
        },
        {
          "date": "24 jan 1735",
          "year": 1735,
          "type": "Livshändelse",
          "title": "Bosatt på Sälgfjället i Rännelanda",
          "placeId": "rannelanda",
          "place": "Sälgfjället, Rännelanda, Dalsland",
          "description": "Sonen Hans föddes på Sälgfjället i Rännelanda (SLD-id: 150707_F2_3820)."
        }
      ],
      "photoUrl": "assets/images/rannelanda-kyrka.jpg",
      "photoFit": "cover"
    },
    {
      "id": "ingeborg-godesdotter-sanne",
      "name": "Ingeborg Gödesdotter (Stora Lersäter, Sanne · 1701–1766)",
      "shortName": "Ingeborg (1701–1766)",
      "initials": "IG",
      "gender": "F",
      "birthYear": 1701,
      "birthDate": "döpt 20 oktober 1701",
      "birthPlace": "Stora Lersäter, Sanne församling, Bohuslän",
      "deathYear": 1766,
      "deathDate": "26 juli 1766",
      "deathPlace": "Ryr, Sanne församling, Bohuslän",
      "fatherId": "gode-jonsson-lersater",
      "motherId": "karin-jonsdotter-lersater",
      "spouses": [
        "sven-rasmusson-rannelanda"
      ],
      "branch": "ff",
      "certainty": "probable",
      "summary": "Generation 11 på farfars sida (trolig, via Släktdata)! Döpt den 20 oktober 1701 på Lersäter i Sanne som dotter till Göde Jonsson och Karin Jonsdotter. Vigd 1:a den 28 december 1722 med Sven Rasmusson från Härö i Rännelanda (mor till bl.a. Rasmus f. 1728 och Engelbrekt f. 1731) och omgift 1764. Avled som änka på Ryr i Sanne den 26 juli 1766.",
      "notes": "Bygger på Släktdatas avskrifter av Sanne kyrkoarkiv: dop 20 okt 1701 (SLD-id: 143007_F2_1720), vigsel 28 dec 1722 (SLD-id: 143007_V5_920), Rasmus dop 6 aug 1728 (SLD-id: 143007_F2_5610) samt död 26 jul 1766 på Ryr (SLD-id: 143007_D2_5150, uppgiven ålder 70 år). Märkt 'trolig' tills skannade originalböcker granskats.",
      "sources": [
        "Släktdata: Sanne (O)-F2 (1701-10-20, SLD-id: 143007_F2_1720) & V5 (1722-12-28, SLD-id: 143007_V5_920)",
        "Släktdata: Sanne (O)-D2 (1766-07-26, Ryr, SLD-id: 143007_D2_5150)"
      ],
      "events": [
        {
          "date": "20 okt 1701",
          "year": 1701,
          "type": "Födelse",
          "title": "Döpt på Lersäter i Sanne",
          "placeId": "sanne",
          "place": "Lersäter, Sanne, Bohuslän",
          "description": "Dotter till Göde och Karin Jonsdotter på Lersäter (SLD-id: 143007_F2_1720)."
        },
        {
          "date": "26 jul 1766",
          "year": 1766,
          "type": "Död",
          "title": "Avled på Ryr i Sanne",
          "placeId": "sanne",
          "place": "Ryr, Sanne, Bohuslän",
          "description": "Änkan Ingeborg Gödesdotter på Ryr avled den 26 juli 1766 (SLD-id: 143007_D2_5150)."
        }
      ],
      "photoUrl": "assets/images/sanne-kyrka.jpg",
      "photoFit": "cover"
    },
    {
      "id": "gode-jonsson-lersater",
      "name": "Göde Jonsson (Stora Lersäter, Sanne · ca 1650–1740)",
      "shortName": "Göde Jonsson (ca 1650)",
      "initials": "GJ",
      "gender": "M",
      "birthYear": 1650,
      "birthDate": "ca 1650",
      "birthPlace": "Bohuslän (dansk-norska tiden före 1658)",
      "deathYear": 1740,
      "deathDate": "27 juni 1740",
      "deathPlace": "Lersäter, Sanne församling, Bohuslän",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "karin-jonsdotter-lersater"
      ],
      "branch": "ff",
      "certainty": "probable",
      "summary": "Generation 12 — nu den äldste spårade förfadern på farfar Sandbloms bohuslänska sida (född ca 1650, alltså när Bohuslän fortfarande tillhörde Norge/Danmark före freden i Roskilde 1658)! Bonde på Stora Lersäter i Sanne, gift med Karin Jonsdotter och far till Jon (1688), Kerstin (1694), Ingeborg (1701) och Anna (1705). Avled på Lersäter den 27 juni 1740 vid den ansenliga åldern av 90 år.",
      "notes": "Bygger på Släktdatas avskrifter av Sanne kyrkoarkiv: D2 1740-06-27 (SLD-id: 143007_D2_3150, Göde Jonsson, Lersäter, 90 år) samt barnens dop i Sanne F2 (Jon 1688, Kerstin 1694 'Göde Jonsson', Ingeborg 1701 SLD-id: 143007_F2_1720 och Anna 1705 'Göde Jonsson'). OBS: I avskriften för Ingeborgs dop 1701 står faderns patronymikon råkat skrivet 'Göde Olsson', medan syskonen 1694 & 1705 och dödboken 1740 på samma gård Lersäter med samma hustru Karin Jonsdotter anger 'Göde Jonsson' — bör kontrolleras i skannad originalbok.",
      "sources": [
        "Släktdata: Sanne (O)-D2 (1740-06-27, Lersäter, 90 år, SLD-id: 143007_D2_3150)",
        "Släktdata: Sanne (O)-F2 (1688–1705, bl.a. Ingeborg 1701-10-20, SLD-id: 143007_F2_1720)"
      ],
      "events": [
        {
          "date": "ca 1650",
          "year": 1650,
          "type": "Födelse",
          "title": "Född under norsk-danska tiden (ca 1650)",
          "placeId": "sanne",
          "place": "Lersäter, Sanne, Bohuslän",
          "description": "Född omkring 1650 utifrån dödsåldern 90 år 1740 — före freden i Roskilde 1658 då Bohuslän blev svenskt."
        },
        {
          "date": "27 jun 1740",
          "year": 1740,
          "type": "Död",
          "title": "Avled på Lersäter i Sanne (90 år)",
          "placeId": "sanne",
          "place": "Lersäter, Sanne, Bohuslän",
          "description": "Göde Jonsson på Lersäter avled 90 år gammal (SLD-id: 143007_D2_3150)."
        }
      ],
      "photoUrl": "assets/images/sanne-kyrka.jpg",
      "photoFit": "cover"
    },
    {
      "id": "karin-jonsdotter-lersater",
      "name": "Karin Jonsdotter (Stora Lersäter, Sanne · ca 1665–1719)",
      "shortName": "Karin (ca 1665–1719)",
      "initials": "KJ",
      "gender": "F",
      "birthYear": 1665,
      "birthDate": "ca 1665",
      "birthPlace": "Bohuslän",
      "deathYear": 1719,
      "deathDate": "3 maj 1719",
      "deathPlace": "Stora Lersäter, Sanne församling, Bohuslän",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "gode-jonsson-lersater"
      ],
      "branch": "ff",
      "certainty": "probable",
      "summary": "Generation 12 på farfars sida (trolig, via Släktdata)! Född omkring 1665, gift med Göde Jonsson på Stora Lersäter i Sanne och mor till bl.a. Ingeborg Gödesdotter (döpt 20 okt 1701). Avled på Stora Lersäter den 3 maj 1719, 54 år gammal.",
      "notes": "Bygger på Släktdatas avskrifter av Sanne kyrkoarkiv: F2 1701-10-20 (SLD-id: 143007_F2_1720) och D2 1719-05-03 (Stora Lersäter, 54 år, SLD-id: 143007_D2_1650). Märkt 'trolig' tills skannade originalböcker kontrollerats.",
      "sources": [
        "Släktdata: Sanne (O)-F2 (1701-10-20, SLD-id: 143007_F2_1720) & D2 (1719-05-03, SLD-id: 143007_D2_1650)"
      ],
      "events": [
        {
          "date": "3 maj 1719",
          "year": 1719,
          "type": "Död",
          "title": "Avled på Stora Lersäter (54 år)",
          "placeId": "sanne",
          "place": "Stora Lersäter, Sanne, Bohuslän",
          "description": "Karin Jonsdotter på Stora Lersäter avled 54 år gammal (SLD-id: 143007_D2_1650)."
        }
      ],
      "photoUrl": "assets/images/sanne-kyrka.jpg",
      "photoFit": "cover"
    },
    {
      "id": "farmor",
      "name": "Farmor (f. Johansson)",
      "shortName": "Farmor",
      "initials": "FJ",
      "gender": "F",
      "birthYear": null,
      "birthDate": "",
      "birthPlace": "Tjörn",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "gustav-johansson",
      "motherId": "gammelfarmor-johansson",
      "spouses": [
        "farfar-sandblom"
      ],
      "branch": "fm",
      "summary": "Utgångspersonens farmor (namn dolt av integritetsskäl). Dotter till Gustav Johansson (1927–2016) och Anna-Lisa Nyqvist — länken mellan dagens familj och den långa bohuslänska släktlinjen från Tolleby, Sunna och Olsnäs.",
      "notes": "",
      "sources": [
        "Familjeuppgifter",
        "Niklas Albin Johanssons släktpärm"
      ],
      "events": []
    },
    {
      "id": "alfred-nielsen",
      "name": "Alfred Nielsen",
      "shortName": "Alfred",
      "initials": "AN",
      "gender": "M",
      "birthYear": 1933,
      "birthDate": "6 januari 1933",
      "birthPlace": "Ørum, Nordjylland, Danmark",
      "deathYear": 2018,
      "deathDate": "22 oktober 2018",
      "fatherId": "martin-nielsen",
      "motherId": "sine-nielsen",
      "spouses": [
        "eira-viola-henriksson"
      ],
      "branch": "mf",
      "summary": "Född på Sønderhede i Ørum sogn (Dronninglund herred, Hjørring amt på Nordjylland) som ett av sju syskon till husmannen Martin Andersen Nielsen och Sine Jørgensen. Döpt i Ørum Kirke den 7 maj 1933. Flyttade till Sverige, bosatte sig med hustrun Eira Viola i Surte och blev svensk medborgare den 13 maj 1976.",
      "notes": "Född som ett av sju syskon i Folketælling 1940 på Ørum Sønderhede (matr. nr 19 c); syskonens namn och exakta födelsedatum (1924–efter 1940) är dolda av integritetsskäl eftersom flera kan vara i livet. Fem barn med Eira Viola (födda 1959–1972; namn och datum dolda av integritetsskäl).",
      "sources": [
        "Ørum Sogn Kontraministerialbog 1933–1953 (Rigsarkivet bsid=173910, opslag 2, nr 1)",
        "Folketælling 1940 Ørum Sogn (Rigsarkivet bsid=226817, opslag 5–6, skema 501)",
        "Medborgarskapsbeslut 13 maj 1976, Länsstyrelsen i Älvsborgs län"
      ],
      "artifacts": [
        "art-orum-kirke",
        "art-medborgarskap-1976"
      ],
      "events": [
        {
          "date": "6 jan 1933",
          "year": 1933,
          "type": "Födelse",
          "title": "Född på Sønderhede i Ørum",
          "placeId": "orum",
          "place": "Sønderhede, Ørum sogn, Danmark",
          "description": "Född 6 januari och döpt 7 maj 1933 i Ørum Kirke (Rigsarkivet bsid=173910, opslag 2, nr 1).",
          "artifactId": "art-orum-kirke"
        },
        {
          "date": "30 apr 1976",
          "year": 1976,
          "type": "Händelse",
          "title": "Ansökan om svenskt medborgarskap",
          "placeId": "surte",
          "place": "Surte (Nödinge församling)",
          "description": "Ansökte tillsammans med hustrun Eira Viola om svenskt medborgarskap i Nödinge församling."
        },
        {
          "date": "13 maj 1976",
          "year": 1976,
          "type": "Medborgarskap",
          "title": "Svensk medborgare",
          "placeId": "surte",
          "place": "Surte (Älvsborgs län)",
          "description": "Beviljades svenskt medborgarskap samma dag som Eira Viola genom beslut av Länsstyrelsen i Älvsborgs län.",
          "artifactId": "art-medborgarskap-1976"
        }
      ],
      "photoUrl": "assets/images/orum-kirke.jpg",
      "photoFit": "cover"
    },
    {
      "id": "eira-viola-henriksson",
      "name": "Eira Viola Nielsen (f. Henriksson)",
      "shortName": "Eira Viola",
      "initials": "EN",
      "gender": "F",
      "birthYear": 1936,
      "birthDate": "29 december 1936",
      "birthPlace": "Västanfjärd, Kimitoön, Finland",
      "deathYear": 2026,
      "deathDate": "2026",
      "fatherId": "gustaf-edvin-henriksson",
      "motherId": "vaini-juliana-holmstrom",
      "spouses": [
        "alfred-nielsen"
      ],
      "branch": "mm",
      "summary": "Född som tolfte barnet av sexton i en svenskspråkig småbrukarfamilj i Västanfjärd på Kimitoön i Åbolands skärgård. Flyttade till Sverige, bodde med maken Alfred Nielsen i Surte och blev svensk medborgare den 13 maj 1976.",
      "notes": "Fem barn med Alfred Nielsen (födda 1959–1972; namn och datum dolda av integritetsskäl).",
      "sources": [
        "Ämbetsbetyg Pastorsämbetet i Västanfjärd (1936, med baksidesanteckning)",
        "Medborgarskapsbeslut 13 maj 1976, Länsstyrelsen i Älvsborgs län"
      ],
      "artifacts": [
        "art-medborgarskap-1976",
        "art-vastanfjard-1936"
      ],
      "events": [
        {
          "date": "29 dec 1936",
          "year": 1936,
          "type": "Födelse",
          "title": "Född i Västanfjärd",
          "placeId": "vastanfjard",
          "place": "Västanfjärd, Kimitoön, Finland",
          "description": "Född som barn nummer 12 av 16 till Gustaf Edvin och Väini Juliana Henriksson i Åbolands skärgård.",
          "artifactId": "art-vastanfjard-1936"
        },
        {
          "date": "13 maj 1976",
          "year": 1976,
          "type": "Medborgarskap",
          "title": "Svensk medborgare i Surte",
          "placeId": "surte",
          "place": "Surte (Nödinge församling)",
          "description": "Blev svensk medborgare genom beslut av Länsstyrelsen i Älvsborgs län tillsammans med maken Alfred.",
          "artifactId": "art-medborgarskap-1976"
        }
      ],
      "photoUrl": "assets/images/surte-glasbruk.jpg",
      "photoFit": "cover"
    },
    {
      "id": "gustav-johansson",
      "name": "Gustav Adolf Valdemar Johansson",
      "shortName": "Gustav",
      "initials": "GJ",
      "gender": "M",
      "birthYear": 1927,
      "birthDate": "24 februari 1927",
      "birthPlace": "Tjörn (notering: Hedekas, Brattöns gård)",
      "deathYear": 2016,
      "deathDate": "2016",
      "fatherId": "axel-ivar-johansson",
      "motherId": "anna-tolleby",
      "spouses": [
        "gammelfarmor-johansson"
      ],
      "branch": "fm",
      "summary": "Utgångspersonens farmors far (1927–2016, pärmens led 14). Född på Tjörn med noteringen Hedekas, Brattöns gård. Son till jordbrukaren Axel Ivar Johansson i Tolleby och brorson till släktpärmens utgångsperson Niklas Albin Johansson.",
      "notes": "Syskon: Agnes (f. 20 januari 1917), Johan, Nils, Anders och Arne. (Not: I äldre avskrift förekommer felstavningen 'Brattåns' istället för det verkliga gårdsnamnet Brattöns gård i Hedekas, Munkedal.) Kyrkboksbekräftad: SCB:s utdrag för Stenkyrka 1927 (SE/RA/420401/01/H 1 AA/2584, nr 11, bild A0032423_00177). Fullständigt namn: Gustav Adolf Valdemar, född 24 februari 1927 i Stenkyrka; föräldrar hemmansägare Axel Ivar Johansson (f. 29/12 1882) och Anna Matilda Ottilia Olausson Roy (f. 1/9 1886, gifta 14/9 1915). Hela kedjan 1927–1749 är nu kyrkboksbekräftad!",
      "sources": [
        "Niklas Albin Johanssons släktpärm (led 14)"
      ],
      "artifacts": [
        "art-slaktparmen"
      ],
      "events": [
        {
          "date": "24 feb 1927",
          "year": 1927,
          "type": "Födelse",
          "title": "Född på Tjörn",
          "placeId": "tolleby",
          "place": "Tjörn",
          "description": "Född som son till Axel Ivar Johansson och Anna. I pärmen finns även noteringen Hedekas, Brattöns gård."
        },
        {
          "date": "1900-tal",
          "year": 1950,
          "type": "Bosättning",
          "title": "Brattöns gård i Hedekas",
          "placeId": "hedekas",
          "place": "Hedekas, Bohuslän",
          "description": "Noterad med koppling till Brattöns gård söder om Hedekas i Bohuslän."
        }
      ]
    },
    {
      "id": "gammelfarmor-johansson",
      "name": "Anna-Lisa Nyqvist (Johansson)",
      "shortName": "Anna-Lisa Nyqvist",
      "initials": "AN",
      "gender": "F",
      "birthYear": null,
      "birthDate": "",
      "birthPlace": "Bohuslän",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "gustav-johansson"
      ],
      "branch": "fm",
      "summary": "Utgångspersonens gammelfarmor (farmors mor), gift med Gustav Johansson (1927–2016, Brattöns gård i Hedekas).",
      "notes": "Namnet bekräftat via familjeuppgifter. Födelse- och dödsår samt Nyqvist-släktens rötter är ett öppet forskningsspår.",
      "sources": [
        "Familjeuppgifter"
      ],
      "events": []
    },
    {
      "id": "martin-nielsen",
      "name": "Martin Andersen Nielsen",
      "shortName": "Martin",
      "initials": "MN",
      "gender": "M",
      "birthYear": 1899,
      "birthDate": "13 juli 1899",
      "birthPlace": "Fjerritslev, Kollerup sogn, Thisted amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "jeppe-larsen-nielsen",
      "motherId": "nikoline-jensen",
      "spouses": [
        "sine-nielsen"
      ],
      "branch": "mf",
      "summary": "Född i Fjerritslev på Nordjylland som son till gårdsägaren Jeppe Larsen Nielsen och Nikoline Jensen, döpt i Kollerup Kirke 17 september 1899. Arbetade som lantarbetare i Ny Ravnstrup i Ørum sogn där han den 1 maj 1923 gifte sig med Sine Jørgensen, och blev därefter husman på Sønderhede (matr. nr 19 c) i Ørum. Far till Alfred och sex syskon.",
      "notes": "Källkritik: Primärkällorna (Ørums kyrkbok 1923 & 1933 samt Folketælling 1940) visar att Martin Andersen Nielsen var husman på Sønderhede — alltså en annan person än muraren Martin Nielsen i Klokkerholm (Kronborghuset) som tidigare fanns som lös ledtråd.",
      "sources": [
        "Kollerup Sogn Kirkebog 1892–1906 (Link-Lives pa/12-3221190)",
        "Ørum Sogn Ægteviede 1923 (Rigsarkivet bsid=173909, opslag 134, nr 4)",
        "Ørum Sogn Fødte 1933 (bsid=173910, opslag 2)",
        "Folketælling 1940 Ørum Sønderhede (bsid=226817, skema 501)"
      ],
      "artifacts": [
        "art-kollerup-kirke",
        "art-orum-kirke"
      ],
      "events": [
        {
          "date": "13 jul 1899",
          "year": 1899,
          "type": "Födelse",
          "title": "Född i Fjerritslev, Kollerup sogn",
          "placeId": "fjerritslev",
          "place": "Fjerritslev, Kollerup, Danmark",
          "description": "Född 13 juli och döpt 17 september 1899 i Kollerup Kirke som son till gårdsägaren Jeppe Larsen Nielsen och Nikoline Jensen.",
          "artifactId": "art-kollerup-kirke"
        },
        {
          "date": "1 maj 1923",
          "year": 1923,
          "type": "Vigsel",
          "title": "Vigsel med Sine Jørgensen i Ørum Kirke",
          "placeId": "orum",
          "place": "Ørum Kirke, Nordjylland",
          "description": "Landmand i Ny Ravnstrup, vigd 1 maj 1923 med Sine Jørgensen från Ny Ravnstrup.",
          "artifactId": "art-orum-kirke"
        },
        {
          "date": "5 nov 1940",
          "year": 1940,
          "type": "Folkräkning",
          "title": "Husman på Ørum Sønderhede (Matr. 19 c)",
          "placeId": "orum",
          "place": "Sønderhede, Ørum sogn",
          "description": "Noterad i Folketælling 1940 som husman med hustrun Sine och sex barn födda 1924–1937 (före sjunde barnet yngre syskonet)."
        }
      ],
      "photoUrl": "assets/images/kollerup-kirke.jpg",
      "photoFit": "cover"
    },
    {
      "id": "sine-nielsen",
      "name": "Sine Nielsen (f. Jørgensen)",
      "shortName": "Sine",
      "initials": "SN",
      "gender": "F",
      "birthYear": 1899,
      "birthDate": "11 december 1899",
      "birthPlace": "Allerup, Hellevad sogn, Hjørring amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "jakob-jorgensen",
      "motherId": "johanne-margrethe-larsen",
      "spouses": [
        "martin-nielsen"
      ],
      "branch": "mf",
      "summary": "Mysteriet om namnet 'Sine' är löst — hon döptes faktiskt till just Sine Jørgensen den 1 januari 1900 i Hellevad Kirke! Född i Allerup i Hellevad sogn som dotter till gårdsägaren Jakob Jørgensen och Johanne Margrethe Larsen (senare i Ny Ravnstrup, Ørum). Mor till sju barn på Sønderhede, inklusive morfar Alfred.",
      "notes": "I Folketælling 1940 råkade födelseåret skrivas 1900, men både födelseboken i Hellevad (1899), FT 1901, vigseln 1923 och Alfreds dopnotis 1933 styrker födelsedatumet 11 december 1899.",
      "sources": [
        "Hellevad Sogn Kirkebog 1897–1902 (Link-Lives pa/12-1909044)",
        "Ørum Sogn Ægteviede 1923 (Rigsarkivet bsid=173909, opslag 134)",
        "Folketælling 1901 Allerup (Link-Lives pa/9-167624) & FT 1940 Ørum (bsid=226817)"
      ],
      "artifacts": [
        "art-orum-kirke"
      ],
      "events": [
        {
          "date": "11 dec 1899",
          "year": 1899,
          "type": "Födelse",
          "title": "Född i Allerup, Hellevad sogn",
          "placeId": "hellevad",
          "place": "Allerup, Hellevad, Nordjylland",
          "description": "Född 11 december 1899 och döpt 1 januari 1900 i Hellevad Kirke till Sine Jørgensen."
        },
        {
          "date": "1 maj 1923",
          "year": 1923,
          "type": "Vigsel",
          "title": "Vigsel med Martin Andersen Nielsen",
          "placeId": "orum",
          "place": "Ørum Kirke, Nordjylland",
          "description": "Vigd i Ørum Kirke; bosatte sig som husmanshustru på Sønderhede i Ørum.",
          "artifactId": "art-orum-kirke"
        }
      ],
      "photoUrl": "assets/images/hellevad-kirke.jpg",
      "photoFit": "cover"
    },
    {
      "id": "gustaf-edvin-henriksson",
      "name": "Gustaf Edvin Henriksson",
      "shortName": "Gustaf Edvin",
      "initials": "GH",
      "gender": "M",
      "birthYear": 1896,
      "birthDate": "11 september 1896",
      "birthPlace": "Galtarby Norrgård, Västanfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "samuel-henriksson",
      "motherId": "andrietta-maria-johansdotter",
      "spouses": [
        "vaini-juliana-holmstrom"
      ],
      "branch": "mm",
      "summary": "Småbrukare i den svenskspråkiga skärgårdsbygden Västanfjärd på Kimitoön i Åboland. Gifte sig den 22 maj 1920 med Väini Juliana Holmström och fick hela 16 barn, inklusive två tvillingpar.",
      "notes": "Alla 16 barn (enligt 1936 års ämbetsbetyg + handskriven komplettering; endast bekräftat avlidna namnges av integritetsskäl): Greta Maria (1921, †), tvillingarna Gertrud Elise (1923–2017, gift Leppänen, utvandrade till Toronto i Kanada) & tvillingsyster (f. 1923), Gunnar Erland (1926–1976), Gunvor Elisabeth (1927–1995, gravsatt på Oskarströms kyrkogård i Halland), sex syskon födda 1928–1935 (namn dolda), Eira Viola (1936–2026), syskon (f. 1938), tvillingarna Henry Viking (1939, †) & tvillingbror (f. 1939), samt yngsta syskonet (f. 1941).\n\nGustaf Edvins 7 syskon: Anna Lovisa, Henrik Julius (19/1 1888–11/11 1918, emigrerade till Kanada och dog i spanska sjukan i Hedley, BC), Emil Alexander, Edvard Magnus, Axel Walfrid (1899–1969), Sven Samuel och Otto Bernhard.",
      "sources": [
        "Ämbetsbetyg Pastorsämbetet i Västanfjärd 29 jan 1936 (kh Bertel Glade)",
        "Västanfjärds rippikirja 1902–1911"
      ],
      "artifacts": [
        "art-vastanfjard-1936"
      ],
      "events": [
        {
          "date": "11 sep 1896",
          "year": 1896,
          "type": "Födelse",
          "title": "Född på Galtarby Norrgård",
          "placeId": "vastanfjard",
          "place": "Galtarby Norrgård, Västanfjärd",
          "description": "Född i en syskonskara om åtta barn till Samuel Henriksson och Andrietta Maria Johansdotter."
        },
        {
          "date": "22 maj 1920",
          "year": 1920,
          "type": "Vigsel",
          "title": "Vigsel med Väini Juliana Holmström",
          "placeId": "vastanfjard",
          "place": "Västanfjärd, Kimitoön",
          "description": "Gifte sig med Väini Juliana. Mellan 1921 och 1941 föddes sexton barn i familjen.",
          "artifactId": "art-vastanfjard-1936"
        },
        {
          "date": "29 jan 1936",
          "year": 1936,
          "type": "Dokument",
          "title": "Ämbetsbetyg utfärdat av Bertel Glade",
          "placeId": "vastanfjard",
          "place": "Pastorsämbetet i Västanfjärd",
          "description": "Kyrkoherde Bertel Glade utfärdade det ämbetsbetyg som bevarat familjens barnlista, senare kompletterad för hand på baksidan.",
          "artifactId": "art-vastanfjard-1936"
        }
      ],
      "photoUrl": "assets/images/vastanfjard-kyrka.jpg",
      "photoFit": "cover"
    },
    {
      "id": "vaini-juliana-holmstrom",
      "name": "Väini Juliana Henriksson (f. Holmström)",
      "shortName": "Väini Juliana",
      "initials": "VH",
      "gender": "F",
      "birthYear": 1900,
      "birthDate": "5 september 1900",
      "birthPlace": "Västanfjärd, Kimitoön, Finland",
      "deathYear": 1969,
      "deathDate": "10 januari 1969",
      "deathPlace": "Dalsbruk, Kimitoön, Finland",
      "fatherId": "august-wilhelm-holmstrom",
      "motherId": "julia-augusta-henriksdotter",
      "spouses": [
        "gustaf-edvin-henriksson"
      ],
      "branch": "mm",
      "summary": "Mor till 16 barn i Västanfjärd på Kimitoön. Avled i Dalsbruk den 10 januari 1969 och jordfästes den 26 januari på Västanfjärds nya begravningsplats.",
      "notes": "Enligt Geni (förvaltad av Jari Henriksson) var hennes föräldrar August Wilhelm Holmström och Julia Augusta Henriksdotter, och bland syskonen fanns Ella Matilda Ekholm (1906–1966) samt syskon gifta Steen och Bergkvist. Hela den nya föräldralinjen (Holmström → Laxell / Pusulin → Händell/Knapi) är markerad som trolig sekundärkälla tills Västanfjärds kyrkbok 1900 kontrollerats i original!",
      "sources": [
        "Ämbetsbetyg Pastorsämbetet i Västanfjärd 1936",
        "Dödsannons januari 1969"
      ],
      "artifacts": [
        "art-vastanfjard-1936",
        "art-dodsannons-1969"
      ],
      "events": [
        {
          "date": "5 sep 1900",
          "year": 1900,
          "type": "Födelse",
          "title": "Född i Västanfjärd",
          "placeId": "vastanfjard",
          "place": "Västanfjärd, Kimitoön",
          "description": "Född i Västanfjärd på Kimitoön i Åbolands skärgård."
        },
        {
          "date": "22 maj 1920",
          "year": 1920,
          "type": "Vigsel",
          "title": "Gift med Gustaf Edvin Henriksson",
          "placeId": "vastanfjard",
          "place": "Västanfjärd, Kimitoön",
          "description": "Inledde ett äktenskap som kom att omfatta sexton barn."
        },
        {
          "date": "10 jan 1969",
          "year": 1969,
          "type": "Död",
          "title": "Avled i Dalsbruk",
          "placeId": "dalsbruk",
          "place": "Dalsbruk, Kimitoön, Finland",
          "description": "Avled 68 år gammal och jordfästes den 26 januari på Västanfjärds nya begravningsplats.",
          "artifactId": "art-dodsannons-1969"
        }
      ],
      "photoUrl": "assets/images/vastanfjard-kyrka.jpg",
      "photoFit": "cover"
    },
    {
      "id": "axel-ivar-johansson",
      "name": "Axel Ivar Johansson",
      "shortName": "Axel Ivar",
      "initials": "AJ",
      "gender": "M",
      "birthYear": 1882,
      "birthDate": "29 december 1882",
      "birthPlace": "Tolleby, Stenkyrka socken, Tjörn",
      "deathYear": 1946,
      "deathDate": "13 september 1946",
      "fatherId": "johan-nilsson",
      "motherId": "anna-gustava-samuelsdotter",
      "spouses": [
        "anna-tolleby"
      ],
      "branch": "fm",
      "summary": "Hemmansägare på Tolleby mellangård i Stenkyrka socken på Tjörn (pärmens led 13), yngre bror till släktpärmens utgångsperson Niklas Albin Johansson. Gift 14 september 1915 i Valla kyrka med Anna Matilda Ottilia Olausson Roy (1886–1934) och far till bl.a. Gustav Johansson (1927–2016). Efter Annas tidiga bortgång 1934 levde Axel Ivar kvar på Tolleby tills han avled 13 september 1946 vid 63 års ålder; vilar i familjegraven ST 06 49 på Stenkyrka kyrkogård.",
      "notes": "Axel Ivars sex syskon:\n• Niklas Albin (1880–1942): Sjöman, jordbrukare i Bö, kommunalman, stångad av tjur. Pärmens utgångsperson.\n• Selma (1885–1976): Gift m. Anders Johan Lundberg i Tolleby (4 barn).\n• John (1888–1973): Jordbrukare i Tolleby, gift m. Augusta Berntsson (5 barn).\n• Henrietta (f. 1891): Gift m. handlaren/redaren Axel Bernhard Nilsson i Nordvik (11 barn).\n• Alfrida Nicolina (f. 1894): Gift m. Oskar Olsson i Törreby Övra, Jörlanda (5 barn).\n• Rut (f. 1901): Gift m. skepparen Göran Nilsson i Nordvik (1 dotter, Gertrud). Kyrkboksbekräftad: Stenkyrka kyrkoarkiv, Födelse- och dopböcker SE/GLA/13501/C/7 (1876–1893), nr 105 (bild A0019453_00100). Född 29 december 1882 och döpt 6 januari 1883 i Tolleby; föräldrar hemmansägare Johan Nilsson och hustru Anna Gustava Samuelsdotter.",
      "sources": [
        "Niklas Albin Johanssons släktpärm (led 13)",
        "Gravar.se (Tjörns pastorat): Stenkyrka kyrkogård, familjegrav ST 06 49 (d. 13 sep 1946, gravsatt 20 sep 1946)"
      ],
      "artifacts": [
        "art-slaktparmen"
      ],
      "events": [
        {
          "date": "29 dec 1882",
          "year": 1882,
          "type": "Födelse",
          "title": "Född i Tolleby på Tjörn",
          "placeId": "tolleby",
          "place": "Tolleby, Stenkyrka, Tjörn",
          "description": "Född som andra barn till Johan Nilsson och Anna Gustava Samuelsdotter.",
          "artifactId": "art-axel-ivar-dop-1882"
        },
        {
          "date": "14 september 1915",
          "year": 1915,
          "type": "Vigsel",
          "title": "Vigsel i Valla kyrka med Anna Olausson Roy",
          "placeId": "valla-tjorn",
          "place": "Valla, Tjörn",
          "description": "Vigd 14 september 1915 i Valla kyrka med Anna Matilda Ottilia Olausson Roy från Efja.",
          "artifactId": "art-vigsel-1915"
        },
        {
          "date": "13 september 1946",
          "year": 1946,
          "type": "Död",
          "title": "Avled på Tolleby · Stenkyrka kyrkogård (ST 06 49)",
          "placeId": "stenkyrka",
          "place": "Tolleby, Stenkyrka, Tjörn",
          "description": "Avled 13 september 1946 och gravsattes 20 september 1946 i släktgraven ST 06 49 bredvid hustrun Anna, barnen Brita Gustafa, Agnes och Nils samt föräldrarna Johan Nilsson och Anna Gustava."
        }
      ],
      "photoUrl": "assets/images/axel-ivar-dop-1882.jpg",
      "photoFit": "cover",
      "deathPlace": "Tolleby, Stenkyrka, Tjörn"
    },
    {
      "id": "anna-tolleby",
      "name": "Anna Matilda Ottilia Olausson Roy",
      "shortName": "Anna Olausson Roy",
      "initials": "AO",
      "gender": "F",
      "birthYear": 1886,
      "birthDate": "1 september 1886",
      "birthPlaceId": "masthugget",
      "birthPlace": "Masthugget, Göteborg (senare Tjörn)",
      "deathYear": 1934,
      "deathDate": "15 juli 1934",
      "fatherId": "karl-olausson-roy",
      "motherId": "josefina-matilda-svensdotter",
      "spouses": [
        "axel-ivar-johansson"
      ],
      "branch": "fm",
      "isOpenLead": false,
      "summary": "Född 1 september 1886 i Göteborgs Masthugg (dotter till målaren Karl Olausson Roy & Josefina Matilda Svensdotter), bodde 1910 som fosterdotter på sin fasters gård Efja i Valla och vigdes 14 september 1915 i Valla kyrka med Axel Ivar Johansson på Tolleby mellangård. Mor till bl.a. Agnes (1917–1935), Nils (1918–2007), Brita Gustafa (1921–1925), Gustav (1927–2016), Johan, Anders och Arne. Avled den 15 juli 1934 — bara 47 år gammal, när Gustav var 7 år — och vilar i familjegraven ST 06 49 på Stenkyrka kyrkogård.",
      "notes": "Kyrkboksbekräftad: Född 1 september 1886 i Göteborgs Masthugg (SCB SE/RA/420401/01/H 1 AA/867, nr 432, bild A0036366_00462). Bodde 1900 hemma i Masthugget med föräldrar och fem syskon, 1910 som fosterdotter hos sin faster Ingegärd Kristina på Efja (Ävja) i Valla på Tjörn. Vigsel med Axel Ivar Johansson september 1915 i Valla (nr 4, SCB SE/RA/420401/01/H 1 AA/1930, bild A0031172_00097). 1930 bosatta på Tolleby mellangård med sex barn. Gravar.se (Stenkyrka kyrkogård, ST 06 49) anger dödsdatum 15 juli 1934 och gravsättning 25 juli 1934 (i det digitala gravregistret har födelseåret råkat knappas in som 1884-09-01 i stället för 1886-09-01, men dagen 1 sep, initialerna Anna M. O. Johansson och familjegraven bekräftar identiteten).",
      "sources": [
        "SCB Göteborgs Masthugg födda 1886 nr 432 (SE/RA/420401/01/H 1 AA/867, bild A0036366_00462)",
        "SCB Valla vigda september 1915 nr 4 (SE/RA/420401/01/H 1 AA/1930, bild A0031172_00097)",
        "Folkräkningarna 1900, 1910 & 1930 (Riksarkivet)",
        "Niklas Albin Johanssons släktpärm",
        "Gravar.se (Tjörns pastorat): Stenkyrka kyrkogård, familjegrav ST 06 49 (d. 15 juli 1934, gravsatt 25 juli 1934)"
      ],
      "events": [
        {
          "year": 1886,
          "date": "1 sep 1886",
          "type": "Födelse",
          "title": "Född i Göteborgs Masthugg",
          "place": "Masthugget, Göteborg",
          "placeId": "masthugget",
          "description": "Dotter till målaren Karl Olausson Roy och Josefina Matilda Svensdotter (nr 432).",
          "artifactId": "art-anna-roy-dop-1886"
        },
        {
          "year": 1910,
          "date": "1910",
          "type": "Bosättning",
          "title": "Fosterdotter på Efja i Valla",
          "place": "Efja, Valla, Tjörn",
          "placeId": "valla-tjorn",
          "description": "Bodde hos sin faster Ingegärd Kristina på farfars gård Efja i Valla på Tjörn."
        },
        {
          "year": 1915,
          "date": "sep 1915",
          "type": "Vigsel",
          "title": "Gift med Axel Ivar Johansson",
          "place": "Valla, Tjörn",
          "placeId": "valla-tjorn",
          "description": "Vigd i Valla församling (nr 4) med hemmansägaren Axel Ivar Johansson i Tolleby.",
          "artifactId": "art-vigsel-1915"
        },
        {
          "date": "15 juli 1934",
          "year": 1934,
          "type": "Död",
          "title": "Avled vid 47 års ålder · Stenkyrka kyrkogård (ST 06 49)",
          "placeId": "stenkyrka",
          "place": "Tolleby, Stenkyrka, Tjörn",
          "description": "Avled den 15 juli 1934 och gravsattes 25 juli 1934 i familjegraven ST 06 49 på Stenkyrka kyrkogård."
        }
      ],
      "photoUrl": "assets/images/masthugget-goteborg.jpg",
      "photoFit": "cover",
      "deathPlace": "Tolleby, Stenkyrka, Tjörn"
    },
    {
      "id": "niklas-albin-johansson",
      "name": "Niklas Albin Johansson",
      "shortName": "Niklas Albin",
      "initials": "NJ",
      "gender": "M",
      "birthYear": 1880,
      "birthDate": "12 augusti 1880",
      "birthPlace": "Tolleby, Stenkyrka socken, Tjörn",
      "deathYear": 1942,
      "deathDate": "9 oktober 1942",
      "deathPlace": "Bö, Tjörn",
      "fatherId": "johan-nilsson",
      "motherId": "anna-gustava-samuelsdotter",
      "spouses": [],
      "branch": "fm",
      "isCollateral": true,
      "relationOverride": "Farmors farfars bror (pärmens utgångsperson)",
      "summary": "Utgångsperson för den maskinskrivna släktpärmen som räddade Tjörn-linjens historia. Sjöman i ungdomen, utbildad vid Billströmska folkhögskolan, sedan jordbrukare och tung kommunalman (kyrkoråd, kommunalfullmäktige, pensions- och taxeringsnämnd). Köpte gård i Bö 1919 och byggde nytt hus och ladugård 1923. Omkom tragiskt 1942 efter att ha blivit stångad av en tjur.",
      "notes": "Källnotis: I föräldrarnas barnlista står födelsedatumet 12 september 1880, medan hans biografi uppger 12 augusti 1880.\n\nGift 1:a med Lena Pettersson (1881–1910, från Brevik; son Gustav 1908–1961). Gift 2:a 14/11 1912 med Josefina Berntsson (1881–1956, från Grinneröd, tidigare hembiträde och hemmastickerska i Göteborg; barn: Johan 1913, Inger 1916, Annie 1919, Nils 1921, Bror 1923).",
      "sources": [
        "Niklas Albin Johanssons släktpärm"
      ],
      "artifacts": [
        "art-slaktparmen"
      ],
      "events": [
        {
          "date": "12 aug 1880",
          "year": 1880,
          "type": "Födelse",
          "title": "Född i Tolleby",
          "placeId": "tolleby",
          "place": "Tolleby, Tjörn",
          "description": "Äldste sonen till Johan Nilsson och Anna Gustava Samuelsdotter."
        },
        {
          "date": "1919",
          "year": 1919,
          "type": "Bosättning",
          "title": "Köpte gård i Bö",
          "placeId": "bo-tjorn",
          "place": "Bö, Tjörn",
          "description": "Flyttade till en nyinköpt gård i Bö och uppförde nytt boningshus och ny ladugård 1923."
        },
        {
          "date": "9 okt 1942",
          "year": 1942,
          "type": "Död",
          "title": "Tragisk olycka på gården",
          "placeId": "bo-tjorn",
          "place": "Bö, Tjörn",
          "description": "Avled 62 år gammal efter att ha blivit stångad av en tjur.",
          "artifactId": "art-slaktparmen"
        }
      ]
    },
    {
      "id": "samuel-henriksson",
      "name": "Samuel Henriksson",
      "shortName": "Samuel",
      "initials": "SH",
      "gender": "M",
      "birthYear": 1854,
      "birthDate": "1 februari 1854",
      "birthPlace": "Stusnäs, Dragsfjärd, Finland",
      "deathYear": 1905,
      "deathDate": "5 maj 1905",
      "deathPlace": "Galtarby Norrgård, Västanfjärd, Finland",
      "fatherId": "henrik-eriksson-stusnas",
      "motherId": "lovisa-danielsdotter",
      "spouses": [
        "andrietta-maria-johansdotter"
      ],
      "branch": "mm",
      "summary": "Född på Stusnäs i Dragsfjärd som son till den då 61-årige sjömannen Henrik Eriksson och hans andra hustru Lovisa Danielsdotter. Bosatt på Galtarby Norrgård i Västanfjärd på Kimitoön med hustrun Andrietta Maria Johansdotter. Far till åtta barn, varav sonen Henrik Julius (f. 19/1 1888) emigrerade till Kanada och dog under spanska sjukan på vapenstilleståndsdagen 11 november 1918 i gruvstaden Hedley, British Columbia.",
      "notes": "Källnotis: I Dragsfjärds födelsebok (SSHY JK626, s. 103, nr 4) står Samuel som född 1 februari 1854 och döpt 2 februari 1854 (senare husförhörslängder anger dopdagen 2 februari). Syskon på Stusnäs: halvsyskonet Erica Charlotta (1837) samt Berndt (1845), Magnus (1847), Alexander (1849) och Edla Lovisa (1859).",
      "sources": [
        "Dragsfjärd Syntyneet 1820–1855 (SSHY JK626, Kuva 57, s. 103)",
        "Dragsfjärd Rippikirja 1854–1860 (Stusnäs, JK625–626, s. 226)",
        "Västanfjärds rippikirja 1902–1911"
      ],
      "artifacts": [
        "art-dragsfjard-kyrka",
        "art-vastanfjard-kyrka",
        "art-hedley-bc"
      ],
      "events": [
        {
          "date": "1 feb 1854",
          "year": 1854,
          "type": "Födelse",
          "title": "Född på Stusnäs i Dragsfjärd",
          "placeId": "dragsfjard",
          "place": "Stusnäs, Dragsfjärd, Finland",
          "description": "Född 1 februari och döpt 2 februari i Dragsfjärd som son till sjömannen Henrik Eriksson och Lovisa Danielsdotter (35 år).",
          "artifactId": "art-dragsfjard-kyrka"
        },
        {
          "date": "5 maj 1905",
          "year": 1905,
          "type": "Död",
          "title": "Avled på Galtarby Norrgård",
          "placeId": "vastanfjard",
          "place": "Galtarby Norrgård, Västanfjärd",
          "description": "Avled 51 år gammal på släktgården i Galtarby."
        }
      ],
      "photoUrl": "assets/images/vastanfjard-kyrka.jpg",
      "photoFit": "cover"
    },
    {
      "id": "andrietta-maria-johansdotter",
      "name": "Andrietta Maria Johansdotter",
      "shortName": "Andrietta",
      "initials": "AJ",
      "gender": "F",
      "birthYear": 1858,
      "birthDate": "9 december 1858",
      "birthPlace": "Tynglax, Dragsfjärd, Finland",
      "deathYear": 1924,
      "deathDate": "29 januari 1924",
      "deathPlace": "Galtarby Norrgård, Västanfjärd, Finland",
      "fatherId": "johan-johansson-tynglax",
      "motherId": "edla-gustava-fagerstrom",
      "spouses": [
        "samuel-henriksson"
      ],
      "branch": "mm",
      "summary": "Född i Tynglax, Dragsfjärd som dotter till landbondesonen Johan Johansson och torpardottern Edla Gustava Fagerström från Norra Mågsholm. Bosatt på Galtarby Norrgård i Västanfjärd. Mor till Gustaf Edvin och hans sju syskon; överlevde maken Samuel med nästan nitton år.",
      "notes": "Döpt 12 december 1858 i Dragsfjärd (SSHY Syntyneet 1856–1877, nr 71). Hennes anor kunde via Dragsfjärds, Västanfjärds och Hitis originalkyrkböcker spåras hela fem generationer längre bakåt, ner till Tynglax år 1734.",
      "sources": [
        "Dragsfjärd Syntyneet 1856–1877 (SSHY JK626–627, Kuva 23, s. 40–41)",
        "Dragsfjärd Rippikirja 1854–1860 (Tynglax Westergård, s. 148)",
        "Västanfjärds rippikirja 1902–1911"
      ],
      "artifacts": [
        "art-dragsfjard-kyrka",
        "art-vastanfjard-kyrka"
      ],
      "events": [
        {
          "date": "9 dec 1858",
          "year": 1858,
          "type": "Födelse",
          "title": "Född i Tynglax, Dragsfjärd",
          "placeId": "dragsfjard",
          "place": "Tynglax Westergård, Dragsfjärd",
          "description": "Född 9 december och döpt 12 december som dotter till landbondesonen Johan Johansson och Edla Gustava Fagerström (26 år).",
          "artifactId": "art-dragsfjard-kyrka"
        },
        {
          "date": "29 jan 1924",
          "year": 1924,
          "type": "Död",
          "title": "Avled på Galtarby Norrgård",
          "placeId": "vastanfjard",
          "place": "Galtarby Norrgård, Västanfjärd",
          "description": "Avled 65 år gammal i Västanfjärd."
        }
      ]
    },
    {
      "id": "johan-nilsson",
      "name": "Johan Nilsson",
      "shortName": "Johan Nilsson",
      "initials": "JN",
      "gender": "M",
      "birthYear": 1850,
      "birthDate": "6 mars 1850",
      "birthPlace": "Tyfta, Tjörn",
      "deathYear": 1948,
      "deathDate": "4 mars 1948",
      "deathPlace": "Tolleby, Tjörn",
      "fatherId": "nils-andersson",
      "motherId": "inger-mattsdotter",
      "spouses": [
        "anna-gustava-samuelsdotter"
      ],
      "branch": "fm",
      "summary": "Jordbrukare i Tolleby som uppnådde nästan 98 års ålder — han avled bara två dagar före sin 98-årsdag 1948. Gifte sig 1877 med den blott 17-åriga föräldralösa Anna Gustava Samuelsdotter och överlevde henne med 45 år.",
      "notes": "Far till sju barn i Tolleby: Niklas Albin, Axel Ivar, Selma, John, Henrietta, Alfrida Nicolina och Rut.",
      "sources": [
        "Niklas Albin Johanssons släktpärm (led 12)"
      ],
      "events": [
        {
          "date": "6 mar 1850",
          "year": 1850,
          "type": "Födelse",
          "title": "Född i Tyfta",
          "placeId": "tyfta",
          "place": "Tyfta, Tjörn",
          "description": "Son till jordbrukaren Nils Andersson och Inger Mattsdotter."
        },
        {
          "date": "21 sep 1877",
          "year": 1877,
          "type": "Vigsel",
          "title": "Vigsel med Anna Gustava Samuelsdotter",
          "placeId": "tolleby",
          "place": "Tjörn",
          "description": "Gifte sig med Anna Gustava, ensam överlevande dotter ur sin syskonskara."
        },
        {
          "date": "4 mar 1948",
          "year": 1948,
          "type": "Död",
          "title": "Avled nästan 98 år gammal",
          "placeId": "tolleby",
          "place": "Tolleby, Tjörn",
          "description": "Gick bort två dagar före sin 98-årsdag efter att ha bevittnat ett helt sekel på Tjörn."
        }
      ]
    },
    {
      "id": "anna-gustava-samuelsdotter",
      "name": "Anna Gustava Samuelsdotter",
      "shortName": "Anna Gustava",
      "initials": "AS",
      "gender": "F",
      "birthYear": 1860,
      "birthDate": "6 januari 1860",
      "birthPlace": "Tjörn",
      "deathYear": 1903,
      "deathDate": "31 januari 1903",
      "deathPlace": "Tolleby, Tjörn",
      "fatherId": "anders-samuel-gabrielsson",
      "motherId": "malena-hansdotter",
      "spouses": [
        "johan-nilsson"
      ],
      "branch": "fm",
      "summary": "Enda överlevande barnet i en hårt prövad familj: två syskon dog som spädbarn och vid sju års ålder var hon helt föräldralös. Gifte sig vid 17 års ålder med Johan Nilsson, födde sju barn som alla nådde vuxen ålder och bar därmed hela Månesköld-linjen vidare in i 1900-talet. Avled vid 43 års ålder.",
      "notes": " Kyrkboksbekräftad: Stenkyrka kyrkoarkiv, Födelse- och dopböcker SE/GLA/13501/C/5 (1855–1861), s. 46 (bild C0042278_00034). Född 6 januari och döpt 8 januari 1860 (släktpärmen har felaktigt 9 januari); föräldrar åbo Anders Samuel Gabrielsson i Hovlanda och hustru Malena Hansdotter (24 år); första fadder farbrodern Hans Gabrielsson i Hovlanda.",
      "sources": [
        "Niklas Albin Johanssons släktpärm (led 12)"
      ],
      "events": [
        {
          "date": "9 jan 1860",
          "year": 1860,
          "type": "Födelse",
          "title": "Född på Tjörn",
          "placeId": "tolleby",
          "place": "Tjörn",
          "description": "Mellanbarn till Anders Samuel Gabrielsson och Malena Hansdotter."
        },
        {
          "date": "11 mar 1867",
          "year": 1867,
          "type": "Händelse",
          "title": "Föräldralös vid 7 års ålder",
          "placeId": "tolleby",
          "place": "Tjörn",
          "description": "Efter att både fadern (1865), modern (1867) och de två syskonen (äldre systern Anna Helena och yngre brodern Herman) gått bort som spädbarn stod Anna Gustava ensam kvar."
        },
        {
          "date": "21 sep 1877",
          "year": 1877,
          "type": "Vigsel",
          "title": "Gift med Johan Nilsson",
          "placeId": "tolleby",
          "place": "Tolleby, Tjörn",
          "description": "Grundade familjen i Tolleby med sju barn."
        },
        {
          "date": "31 jan 1903",
          "year": 1903,
          "type": "Död",
          "title": "Avled vid 43 års ålder",
          "placeId": "tolleby",
          "place": "Tolleby, Tjörn",
          "description": "Avled mindre än två år efter yngsta dottern Ruts födelse."
        }
      ]
    },
    {
      "id": "nils-andersson",
      "name": "Nils Andersson",
      "shortName": "Nils Andersson",
      "initials": "NA",
      "gender": "M",
      "birthYear": 1805,
      "birthDate": "29 november 1805",
      "birthPlace": "Tyfta, Tjörn",
      "deathYear": 1872,
      "deathDate": "30 mars 1872",
      "deathPlace": "Tyfta, Tjörn",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "inger-mattsdotter"
      ],
      "branch": "fm",
      "summary": "Jordbrukare i Tyfta i Stenkyrka socken på Tjörn. Gift med Inger Mattsdotter och far till hemmansägaren Johan Nilsson (1850–1948) på Tolleby mellangård, som gifte sig med Anna Gustava Samuelsdotter. Fädernelinjen före Nils är ännu ett öppet kyrkboksspår på Tjörn.",
      "notes": "",
      "sources": [
        "Niklas Albin Johanssons släktpärm"
      ],
      "events": [
        {
          "date": "29 nov 1805",
          "year": 1805,
          "type": "Födelse",
          "title": "Född i Tyfta",
          "placeId": "tyfta",
          "place": "Tyfta, Tjörn",
          "description": "Jordbrukare i Tyfta."
        }
      ]
    },
    {
      "id": "inger-mattsdotter",
      "name": "Inger Mattsdotter",
      "shortName": "Inger Mattsdotter",
      "initials": "IM",
      "gender": "F",
      "birthYear": 1812,
      "birthDate": "30 januari 1812",
      "birthPlace": "Tyfta, Tjörn",
      "deathYear": 1869,
      "deathDate": "31 augusti 1869",
      "deathPlace": "Tyfta, Tjörn",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "nils-andersson"
      ],
      "branch": "fm",
      "summary": "Bosatt i Tyfta i Stenkyrka socken på Tjörn tillsammans med maken Nils Andersson. Mor till hemmansägaren Johan Nilsson (1850–1948) i Tolleby, farfar till Gustav Johansson.",
      "notes": "",
      "sources": [
        "Niklas Albin Johanssons släktpärm"
      ],
      "events": []
    },
    {
      "id": "anders-samuel-gabrielsson",
      "name": "Anders Samuel Gabrielsson",
      "shortName": "Anders Samuel",
      "initials": "AG",
      "gender": "M",
      "birthYear": 1825,
      "birthDate": "10 maj 1825",
      "birthPlace": "Tjörn",
      "deathYear": 1865,
      "deathDate": "14 mars 1865",
      "deathPlace": "Tjörn",
      "fatherId": "gabriel-hansson",
      "motherId": "anna-rutgersdotter",
      "spouses": [
        "malena-hansdotter"
      ],
      "branch": "fm",
      "summary": "Jordbrukare på Tjörn (pärmens led 11). En hårt drabbad generation: två av tre barn dog späda (Anna Helena 1858–1859 och Herman 1864–1864), och själv dog han knappt 40 år gammal 1865, två år före sin hustru.",
      "notes": " Kyrkboksbekräftad: Stenkyrka kyrkoarkiv, Födelse- och dopböcker SE/GLA/13501/C/2 (1809–1827), s. 305 (bild C0042275_00169), född och döpt 10 maj 1825 i Hovlanda; föräldrar åbo Gabriel Hansson och hustru Anna Rutgersdotter; första fadder Olof Rutgersson i Sunna (Annas bror).",
      "sources": [
        "Niklas Albin Johanssons släktpärm (led 11)"
      ],
      "events": [
        {
          "date": "10 maj 1825",
          "year": 1825,
          "type": "Födelse",
          "title": "Född på Tjörn",
          "placeId": "hovlanda",
          "place": "Hovlanda / Tjörn",
          "description": "Son till Gabriel Hansson och Anna Rutgersdotter."
        },
        {
          "date": "14 mar 1865",
          "year": 1865,
          "type": "Död",
          "title": "Avled vid 39 års ålder",
          "placeId": "tolleby",
          "place": "Tjörn",
          "description": "Efterlämnade hustrun Malena och femåriga dottern Anna Gustava."
        }
      ]
    },
    {
      "id": "malena-hansdotter",
      "name": "Malena Hansdotter",
      "shortName": "Malena",
      "initials": "MH",
      "gender": "F",
      "birthYear": 1835,
      "birthDate": "22 oktober 1835",
      "birthPlace": "Hällebäck, Tjörn",
      "deathYear": 1867,
      "deathDate": "11 mars 1867",
      "deathPlace": "Tjörn",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "anders-samuel-gabrielsson"
      ],
      "branch": "fm",
      "summary": "Från Hällebäck på Tjörn. Förlorade två småbarn och maken Anders Samuel inom sex år och avled själv bara 31 år gammal 1867.",
      "notes": "",
      "sources": [
        "Niklas Albin Johanssons släktpärm (led 11)"
      ],
      "events": [
        {
          "date": "22 okt 1835",
          "year": 1835,
          "type": "Födelse",
          "title": "Född i Hällebäck",
          "placeId": "tolleby",
          "place": "Hällebäck, Tjörn",
          "description": "Född i Hällebäck på Tjörn."
        },
        {
          "date": "11 mar 1867",
          "year": 1867,
          "type": "Död",
          "title": "Avled vid 31 års ålder",
          "placeId": "tolleby",
          "place": "Tjörn",
          "description": "Avled två år efter maken Anders Samuel."
        }
      ]
    },
    {
      "id": "gabriel-hansson",
      "name": "Gabriel Hansson",
      "shortName": "Gabriel Hansson",
      "initials": "GH",
      "gender": "M",
      "birthYear": 1792,
      "birthDate": "23 juli 1792",
      "birthPlace": "Hovlanda, Tjörn",
      "deathYear": 1843,
      "deathDate": "18 januari 1843",
      "deathPlace": "Tjörn",
      "fatherId": "hans-svensson",
      "motherId": "annika-gullbrantsdotter",
      "spouses": [
        "anna-rutgersdotter"
      ],
      "branch": "fm",
      "summary": "Jordbrukare från Hovlanda på Tjörn (pärmens led 10). Gifte sig 1820 med Anna Rutgersdotter från Sunna Östergård.",
      "notes": "Barn: Rutger (f. 1820), Hans (f. 1822), Anders Samuel (f. 1825), Inger Christina (f. 1827) och Christian (f. 1833).",
      "sources": [
        "Niklas Albin Johanssons släktpärm (led 10)"
      ],
      "events": [
        {
          "date": "23 jul 1792",
          "year": 1792,
          "type": "Födelse",
          "title": "Född i Hovlanda",
          "placeId": "hovlanda",
          "place": "Hovlanda, Tjörn",
          "description": "Son till Hans Svensson och Annika Gullbrantsdotter."
        },
        {
          "date": "1820",
          "year": 1820,
          "type": "Vigsel",
          "title": "Vigsel med Anna Rutgersdotter",
          "placeId": "sunna",
          "place": "Tjörn",
          "description": "Gifte sig med Anna från Sunna Östergård."
        }
      ]
    },
    {
      "id": "anna-rutgersdotter",
      "name": "Anna Rutgersdotter",
      "shortName": "Anna Rutgersdotter",
      "initials": "AR",
      "gender": "F",
      "birthYear": 1789,
      "birthDate": "troligen 24 april 1789 (pärmen: 1792)",
      "birthPlace": "Sunna Östergård, Tjörn",
      "deathYear": 1855,
      "deathDate": "22 januari 1855",
      "deathPlace": "Tjörn",
      "fatherId": "rutger-olsson",
      "motherId": "helena-persdotter",
      "spouses": [
        "gabriel-hansson"
      ],
      "branch": "fm",
      "summary": "Dotter till Rutger Olsson och Helena Persdotter på Sunna Östergård (pärmens led 10). Gifte sig 1820 med Gabriel Hansson från Hovlanda.",
      "notes": "Syskon: Olov Rutgersson (1796–1884), Mätta, Petronella (f. 1782) och Annika (f. 1789). Källnotis (Stenkyrka C/2, s. 305, 10 maj 1825): Vid sonen Anders Samuels dop anges moderns ålder till 36 år (dvs. född ca 1789 snarare än 1792 som i släktpärmen), men första faddern Olof Rutgersson i Sunna bekräftar kopplingen till Rutger Olsson. Kyrkboksbekräftad koppling till Rutger Olsson & Helena Persdotter i Sunna (Klövedals kyrkoarkiv SE/GLA/13286/C/3): troligen identisk med systern Annika, född 24 april 1789 (s. 45, bild C0041330_00032 — exakt 36 år vid sonens dop 1825), medan yngre systern Anna f. 23 april 1792 (bild C0041330_00039) har ett kors i marginalen.",
      "sources": [
        "Niklas Albin Johanssons släktpärm (led 10)"
      ],
      "events": [],
      "photoUrl": "assets/images/klovedal-kyrka.jpg",
      "photoFit": "cover"
    },
    {
      "id": "hans-svensson",
      "name": "Hans Svensson",
      "shortName": "Hans Svensson",
      "initials": "HS",
      "gender": "M",
      "birthYear": 1769,
      "birthDate": "3 mars 1769",
      "birthPlace": "Hovlanda, Tjörn",
      "deathYear": 1840,
      "deathDate": "6 december 1840",
      "deathPlace": "Hovlanda, Tjörn",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "annika-gullbrantsdotter"
      ],
      "branch": "fm",
      "summary": "Jordbrukare på gården Hovlanda i Stenkyrka socken på Tjörn under 1700-talet. Gift med Annika Gullbrantsdotter och far till åbon Gabriel Hansson i Hovlanda, som gifte sig med Anna (Annika) Rutgersdotter från Sunna.",
      "notes": "",
      "sources": [
        "Niklas Albin Johanssons släktpärm"
      ],
      "events": []
    },
    {
      "id": "annika-gullbrantsdotter",
      "name": "Annika Gullbrantsdotter",
      "shortName": "Annika",
      "initials": "AG",
      "gender": "F",
      "birthYear": 1770,
      "birthDate": "15 augusti 1770",
      "birthPlace": "Hovlanda, Tjörn",
      "deathYear": 1843,
      "deathDate": "27 april 1843",
      "deathPlace": "Hovlanda, Tjörn",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "hans-svensson"
      ],
      "branch": "fm",
      "summary": "Bosatt i Hovlanda i Stenkyrka socken på Tjörn tillsammans med maken Hans Svensson. Mor till åbon Gabriel Hansson i Hovlanda och farmor till Anders Samuel Gabrielsson (f. 1825, bekräftad i Stenkyrka C/2).",
      "notes": "",
      "sources": [
        "Niklas Albin Johanssons släktpärm"
      ],
      "events": []
    },
    {
      "id": "rutger-olsson",
      "name": "Rutger Olsson",
      "shortName": "Rutger Olsson",
      "initials": "RO",
      "gender": "M",
      "birthYear": 1749,
      "birthDate": "1749",
      "birthPlace": "Olsnäs, Tjörn",
      "deathYear": 1811,
      "deathDate": "1811",
      "deathPlace": "Sunna Östergård, Tjörn",
      "fatherId": "olof-knutsson-maneskold",
      "motherId": "matta-persdotter",
      "spouses": [
        "helena-persdotter"
      ],
      "branch": "fm",
      "summary": "Den förste i släkten att åter bosätta sig på släktgården Sunna efter att den återinlösts från 130 års utpantning (sedan Knut Pedersson Månesköld pantsatte den 1633). Gift med sin kusin Helena Persdotter från Fagerfjäll.",
      "notes": "Källnotis: På pärmens förstasida anges felaktigt födelseåret 1756 (vilket är hustrun Helenas födelseår), medan detaljsidan korrekt anger 1749.\n\nÖvriga barn: Olov Rutgersson (1796–1884, g.m. Elsa Hermansdotter-Brems), Mätta Rutgersdotter (g. 1:a m. Christoffer Knutsson, ättling till knapadelsmannen Bengt Christoffersson-Bamse; 2:a m. Anders Eriksson i Brog), Petronella (f. 1782) och Annika (f. 1789).",
      "sources": [
        "Niklas Albin Johanssons släktpärm (led 9)",
        "Tjörns släktforskare"
      ],
      "artifacts": [
        "art-pantbrev-1633"
      ],
      "events": [
        {
          "date": "1749",
          "year": 1749,
          "type": "Födelse",
          "title": "Född på Olsnäs",
          "placeId": "olsnas",
          "place": "Olsnäs, Tjörn",
          "description": "Född på den gamla sätesgården Olsnäs som son till Olof Knutsson Månesköld."
        },
        {
          "date": "ca 1775",
          "year": 1775,
          "type": "Bosättning",
          "title": "Återkomsten till Sunna efter 130 år",
          "placeId": "sunna",
          "place": "Sunna Östergård, Tjörn",
          "description": "Bosatte sig på Sunna Östergård sedan släkten äntligen lyckats lösa tillbaka gården från pantsättningen år 1633.",
          "artifactId": "art-pantbrev-1633"
        },
        {
          "date": "1811",
          "year": 1811,
          "type": "Död",
          "title": "Avled på Sunna Östergård",
          "placeId": "sunna",
          "place": "Sunna Östergård, Tjörn",
          "description": "Avled 62 år gammal på gården han återtagit i släktens besittning."
        }
      ],
      "photoUrl": "assets/images/klovedal-kyrka.jpg",
      "photoFit": "cover"
    },
    {
      "id": "helena-persdotter",
      "name": "Helena Persdotter",
      "shortName": "Helena",
      "initials": "HP",
      "gender": "F",
      "birthYear": 1756,
      "birthDate": "19 augusti 1756",
      "birthPlace": "Fagerfjäll, Tjörn",
      "deathYear": 1836,
      "deathDate": "1836",
      "deathPlace": "Sunna, Tjörn",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "rutger-olsson"
      ],
      "branch": "fm",
      "summary": "Född i Fagerfjäll på Tjörn och gift med sin kusin Rutger Olsson på Sunna Östergård. Levde till 80 års ålder.",
      "notes": "",
      "sources": [
        "Niklas Albin Johanssons släktpärm (led 9)"
      ],
      "events": []
    },
    {
      "id": "olof-knutsson-maneskold",
      "name": "Olof (Olov) Knutsson Månesköld",
      "shortName": "Olof Månesköld",
      "initials": "OM",
      "gender": "M",
      "birthYear": 1716,
      "birthDate": "1716",
      "birthPlace": "Olsnäs, Tjörn",
      "deathYear": 1782,
      "deathDate": "1782",
      "deathPlace": "Olsnäs, Tjörn",
      "fatherId": "knut-jorgensson-maneskold",
      "motherId": "matta-rasmusdotter",
      "spouses": [
        "matta-persdotter"
      ],
      "branch": "fm",
      "summary": "Huvudman för Sunnaledet av knapadelsätten Månesköld (pärmens led 8). Ägde ½ mantal i Olsnäs och ⅙ mantal i Sunna. Gift med sin kusin Mätta Persdotter från Fagerfjäll.",
      "notes": "Övriga barn: Knut (Lirås, 9 barn, Pater Noster-linjen), Peter (Rönnäng/Kårevik), Olov (6 barn), Andreas (4 barn), Mikael (ägde gårdar i Olsnäs, Tyfta och Fagerfjäll), Malena (Tyfta) och Annika (Morlanda).",
      "sources": [
        "Niklas Albin Johanssons släktpärm (led 8)",
        "Tjörns släktforskare"
      ],
      "events": [
        {
          "date": "1716",
          "year": 1716,
          "type": "Födelse",
          "title": "Född på Olsnäs",
          "placeId": "olsnas",
          "place": "Olsnäs, Tjörn",
          "description": "Född på Olsnäs som son till Knut Jörgensson Månesköld och Mätta Rasmusdotter."
        },
        {
          "date": "1782",
          "year": 1782,
          "type": "Död",
          "title": "Avled på Olsnäs",
          "placeId": "olsnas",
          "place": "Olsnäs, Tjörn",
          "description": "Avled på släktgården Olsnäs 66 år gammal."
        }
      ]
    },
    {
      "id": "matta-persdotter",
      "name": "Mätta Persdotter",
      "shortName": "Mätta",
      "initials": "MP",
      "gender": "F",
      "birthYear": 1713,
      "birthDate": "1713",
      "birthPlace": "Fagerfjäll, Tjörn",
      "deathYear": 1779,
      "deathDate": "1779",
      "deathPlace": "Olsnäs, Tjörn",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "olof-knutsson-maneskold"
      ],
      "branch": "fm",
      "summary": "Född i Fagerfjäll på Tjörn och gift med sin kusin Olof Knutsson Månesköld på släktgården Olsnäs — ett tidigt exempel på ingifte (anförlust) bland Tjörns storbönder och adelsättlingar. Mor till Rutger Olsson i Sunna Östergård.",
      "notes": "",
      "sources": [
        "Niklas Albin Johanssons släktpärm (led 8)"
      ],
      "events": []
    },
    {
      "id": "knut-jorgensson-maneskold",
      "name": "Knut Jörgensson Månesköld",
      "shortName": "Knut Jörgensson",
      "initials": "KM",
      "gender": "M",
      "birthYear": 1662,
      "birthDate": "1662",
      "birthPlace": "Olsnäs, Tjörn",
      "deathYear": 1721,
      "deathDate": "1721",
      "deathPlace": "Olsnäs, Tjörn",
      "fatherId": "jorgen-knutsson-maneskold",
      "motherId": "borta-olofsdotter-green",
      "spouses": [
        "matta-rasmusdotter"
      ],
      "branch": "fm",
      "summary": "Ägare till hela Olsnäs, ¼ mantal Åkervik och ⅓ mantal Sunna (pärmens led 7). Gift med länsmansdottern Mätta Rasmusdotter från Viken.",
      "notes": "Källnotis: Släktpärmen skriver dödsåret 1723, men modern forskning anger 1721.\n\nÖvriga barn: Petter (Olsnäsledet), Jonas (ogift, ägde ⅓ mtl Olsnäs), Kjerstin (g.m. Olov Torkelsson, Åkervik) och Elsa Katharina (g.m. släktingen Jonas Henriksson på Stora Halla).",
      "sources": [
        "Niklas Albin Johanssons släktpärm (led 7)",
        "Tjörns släktforskare"
      ],
      "events": [
        {
          "date": "1662",
          "year": 1662,
          "type": "Födelse",
          "title": "Född på Olsnäs",
          "placeId": "olsnas",
          "place": "Olsnäs, Tjörn",
          "description": "Son till Jörgen Knutsson Månesköld och Börta Olofsdotter Green."
        },
        {
          "date": "1721",
          "year": 1721,
          "type": "Död",
          "title": "Avled på Olsnäs",
          "placeId": "olsnas",
          "place": "Olsnäs, Tjörn",
          "description": "Efter hans död gifte Mätta Rasmusdotter om sig med Lars Björnsson och flyttade 1740 till Sunna."
        }
      ]
    },
    {
      "id": "matta-rasmusdotter",
      "name": "Mätta Rasmusdotter",
      "shortName": "Mätta Rasmusdotter",
      "initials": "MR",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1600-tal",
      "birthPlace": "Viken, Tjörn",
      "deathYear": null,
      "deathDate": "efter 1740",
      "deathPlace": "Sunna, Tjörn",
      "fatherId": "rasmus-andersson",
      "motherId": null,
      "spouses": [
        "knut-jorgensson-maneskold"
      ],
      "branch": "fm",
      "summary": "Dotter till länsmannen Rasmus Andersson i Viken och syster till länsmannen Jakob Rasmusson. Efter Knut Jörgenssons död gifte hon om sig med Lars Björnsson, fick sonen Knut Larsson och flyttade 1740 till Sunna.",
      "notes": "",
      "sources": [
        "Niklas Albin Johanssons släktpärm (led 7)"
      ],
      "events": [
        {
          "date": "1740",
          "year": 1740,
          "type": "Bosättning",
          "title": "Flyttade till Sunna",
          "placeId": "sunna",
          "place": "Sunna, Tjörn",
          "description": "Bosatte sig på Sunna med sin andre make Lars Björnsson."
        }
      ]
    },
    {
      "id": "rasmus-andersson",
      "name": "Rasmus Andersson (länsman)",
      "shortName": "Rasmus Andersson",
      "initials": "RA",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1600-tal",
      "birthPlace": "Viken, Tjörn",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Länsman i Viken på Tjörn under 1600-talet — ett av lokalsamhällets viktigaste förtroende- och kronoämbeten. Far till Mätta Rasmusdotter (gift med kaptenen Knut Pedersson Månesköld på Olsnäs) samt till länsmannen Jakob Rasmusson.",
      "notes": "",
      "sources": [
        "Niklas Albin Johanssons släktpärm"
      ],
      "events": [
        {
          "date": "1600-tal",
          "year": 1650,
          "type": "Ämbete",
          "title": "Länsman i Viken på Tjörn",
          "placeId": "olsnas",
          "place": "Viken, Tjörn",
          "description": "Verksam som länsman i Viken på Tjörn; far till Mätta Rasmusdotter på Olsnäs."
        }
      ]
    },
    {
      "id": "jorgen-knutsson-maneskold",
      "name": "Jörgen Knutsson Månesköld",
      "shortName": "Jörgen Månesköld",
      "initials": "JM",
      "gender": "M",
      "birthYear": 1637,
      "birthDate": "ca 1637",
      "birthPlace": "Olsnäs, Tjörn",
      "deathYear": 1698,
      "deathDate": "1698",
      "deathPlace": "Olsnäs, Tjörn",
      "fatherId": "knut-pedersson-maneskold",
      "motherId": "kerstin-larsdotter-dufva",
      "spouses": [
        "borta-olofsdotter-green"
      ],
      "branch": "fm",
      "summary": "Stamfar för dagens Tjörn-gren av ätten Månesköld (pärmens led 6). Flydde som ung tillsammans med storebrodern Peder undan styvfadern Peder Krabbe till släktingar i Norge. Medan släktpärmen skönmålar honom som en handlingskraftig godsförvaltare visar Orusts och Tjörns dombok 1680 att det i verkligheten var hans hustru Börta Green som höll ihop gårdarna och förde familjens talan på tinget.",
      "notes": "Källkritik (Dombok dec 1680): Jörgens egen bror kapten Peder beskriver honom i rätten som \"ofullkomlig och omyndig och ej man att stå något före\" – sannolikt på grund av en funktionsnedsättning.\n\nÖvriga barn med Börta Green: Anna, Kjerstin och Beata.",
      "sources": [
        "Orusts och Tjörns dombok december 1680",
        "Niklas Albin Johanssons släktpärm (led 6)",
        "Tjörns släktforskare"
      ],
      "artifacts": [
        "art-dombok-1680"
      ],
      "events": [
        {
          "date": "ca 1637",
          "year": 1637,
          "type": "Födelse",
          "title": "Född på Olsnäs",
          "placeId": "olsnas",
          "place": "Olsnäs, Tjörn",
          "description": "Yngre son till Knut Pedersson Månesköld och Kerstin Larsdotter Dufva."
        },
        {
          "date": "ca 1662",
          "year": 1662,
          "type": "Vigsel",
          "title": "Gift med Börta Olofsdotter Green",
          "placeId": "olsnas",
          "place": "Tjörn",
          "description": "Förenade återigen ätterna Månesköld och Green."
        },
        {
          "date": "dec 1680",
          "year": 1680,
          "type": "Domstol",
          "title": "Omtalad i Orusts och Tjörns dombok",
          "placeId": "olsnas",
          "place": "Orusts och Tjörns häradsrätt",
          "description": "Domboken avslöjar att Börta Green var den som skötte rättsprocesserna och räddade familjens gårdar.",
          "artifactId": "art-dombok-1680"
        }
      ]
    },
    {
      "id": "borta-olofsdotter-green",
      "name": "Börta (Bertha) Olofsdotter Green till Rossö",
      "shortName": "Börta Green",
      "initials": "BG",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1600-tal",
      "birthPlace": "Rossö, Orust",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "olov-hermansson-green",
      "motherId": "anna-jonsdotter-bjorn",
      "spouses": [
        "jorgen-knutsson-maneskold"
      ],
      "branch": "fm",
      "summary": "Dotter till Olov Reersson/Hermansson Green och Anna Jonsdotter Björn till Kärrslätts sätesgård. Gifte sig ca 1662 med Jörgen Knutsson Månesköld. Det var Börta som i praktiken förde familjens talan på tinget och räddade de bohuslänska släktgårdarna.",
      "notes": "För in en andra blodslinje från ätten Green samt ätten Björn från Kärrslätts sätesgård.",
      "sources": [
        "Orusts och Tjörns dombok 1680",
        "Tjörns släktforskare"
      ],
      "artifacts": [
        "art-dombok-1680"
      ],
      "events": [
        {
          "date": "dec 1680",
          "year": 1680,
          "type": "Domstol",
          "title": "Försvarade släktgårdarna på tinget",
          "placeId": "olsnas",
          "place": "Orusts och Tjörns häradsrätt",
          "description": "Trädde fram i rätten och säkrade familjens innehav kring Olsnäs, Åkervik och Fagerfjäll.",
          "artifactId": "art-dombok-1680"
        }
      ]
    },
    {
      "id": "olov-hermansson-green",
      "name": "Olov Reersson / Hermansson Green",
      "shortName": "Olov Green",
      "initials": "OG",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1600-tal",
      "birthPlace": "Rossö, Orust",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "anna-jonsdotter-bjorn"
      ],
      "branch": "fm",
      "summary": "Tillhörde Rossö-grenen av den bohuslänsk-norska adelsätten Green. Far till Börta Olofsdotter Green.",
      "notes": "",
      "sources": [
        "Tjörns släktforskare",
        "Svenska adelns ättartavlor"
      ],
      "events": []
    },
    {
      "id": "anna-jonsdotter-bjorn",
      "name": "Anna Jonsdotter Björn",
      "shortName": "Anna Björn",
      "initials": "AB",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1600-tal",
      "birthPlace": "Kärrslätt, Bohuslän",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "olov-hermansson-green"
      ],
      "branch": "fm",
      "summary": "Tillhörde ätten Björn till Kärrslätts sätesgård i Bohuslän. Mor till Börta Olofsdotter Green.",
      "notes": "",
      "sources": [
        "Tjörns släktforskare"
      ],
      "events": []
    },
    {
      "id": "knut-pedersson-maneskold",
      "name": "Knut Pedersson Månesköld",
      "shortName": "Knut Pedersson",
      "initials": "KM",
      "gender": "M",
      "birthYear": 1580,
      "birthDate": "ca 1580",
      "birthPlace": "Olsnäs, Tjörn",
      "deathYear": 1638,
      "deathDate": "1635–1638",
      "deathPlace": "Olsnäs, Tjörn",
      "fatherId": "peder-knutsson-maneskold",
      "motherId": "bodil-lauritsdotter-green",
      "spouses": [
        "kerstin-larsdotter-dufva"
      ],
      "branch": "fm",
      "summary": "Studerade juridik vid Sorö akademi i Danmark. Ägde 5 ¾ hemman på Tjörn (bl.a. Olsnäs, Åkervik, Skedet, Höggeröd, Fagerfjäll och Sunna) samt gårdar i Norge. Tvingades den 30 januari 1633 pantsätta Sunna för 166 danska silverdaler — en pant som tog släkten 130 år att lösa tillbaka.",
      "notes": "Källkritik: Pärmen anger felaktigt födelseåret 1550 (vilket skulle gjort honom 87 år när sonen Jörgen föddes!) och dödsåret 1639. Verkligt födelseår är ca 1580.\n\nGift 1:a med Lucia Eriksdotter (d. ca 1629; ej din blodslinje). Gift 2:a med Kerstin Larsdotter Dufva (söner: kapten Peder f. 1635, sårades i slaget vid Bohus och dog barnlös på Hisingen, samt Jörgen f. 1637).",
      "sources": [
        "Svenska adelns ättartavlor (supplement 2008)",
        "Faurås härads dombok 1647",
        "Niklas Albin Johanssons släktpärm (led 5)"
      ],
      "artifacts": [
        "art-pantbrev-1633",
        "art-dombok-1647"
      ],
      "events": [
        {
          "date": "ca 1580",
          "year": 1580,
          "type": "Födelse",
          "title": "Född på Olsnäs",
          "placeId": "olsnas",
          "place": "Olsnäs, Tjörn",
          "description": "Son till amiralen och lagmannen Peder Knutsson Månesköld och Bodil Lauritsdotter Green."
        },
        {
          "date": "ca 1600",
          "year": 1600,
          "type": "Utbildning",
          "title": "Juridikstudier vid Sorö akademi",
          "placeId": "soro",
          "place": "Sorø, Själland, Danmark",
          "description": "Studerade juridik vid den danska adelsakademin i Sorø."
        },
        {
          "date": "30 jan 1633",
          "year": 1633,
          "type": "Dokument",
          "title": "Pantsättningen av Sunna",
          "placeId": "sunna",
          "place": "Sunna, Tjörn",
          "description": "Pantsatte Sunna, Rössmet, Sumpen och Steffansholmen för 166 danska silverdaler. Det tog 130 år att lösa tillbaka gården.",
          "artifactId": "art-pantbrev-1633"
        }
      ]
    },
    {
      "id": "kerstin-larsdotter-dufva",
      "name": "Kerstin Larsdotter Dufva",
      "shortName": "Kerstin Dufva",
      "initials": "KD",
      "photoUrl": "assets/images/dufva-vapen.png",
      "photoFit": "contain",
      "gender": "F",
      "birthYear": null,
      "birthDate": "tidigt 1600-tal",
      "birthPlace": "Kårtorp, Västergötland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "lars-hakansson-dufva",
      "motherId": "else-jorgensdatter-daa",
      "spouses": [
        "knut-pedersson-maneskold"
      ],
      "branch": "fm",
      "summary": "Länge en släktforskningsgåta — i den gamla pärmen felaktigt kallad \"Kjerstin Jörgensdotter Due\". År 2003 gjorde Sture Svengren det mycket troligt via referat av Faurås härads dombok (19 juni 1647) att hon var Kerstin Larsdotter Dufva, vilket öppnade hela den danska högadelslinjen (Daa, Grubbe, Beck, Ravensberg) ner till 1388.",
      "notes": "Efter Knut Pederssons död gifte hon om sig med Peder Krabbe, som misskötte förmynderskapet och fick sönerna Peder och Jörgen att fly till släktingar i Norge. Modersfrågan avgjord via Elgenstierna (Dufva i Västergötland nr 183, tab. 3): dottern Christina \"i Östnäs i Norge [?]\" förs till Lars Håkanssons första gifte med Else Daa; andra hustrun Ingeborg Store kan uteslutas då hennes förre man Erik Sting levde 1633 och hon var troligen barnlös (Sting nr 124, tab. 2). Ytterligare stöd: en stamtavla från 1740 anger \"Kirstin Due\" som dotter till Else Daa (dock med felskriven far Jörgen Due), och Kerstins son fick namnet Jörgen efter morfadern Jørgen Daa. Obs: Faurås dombok 1647 är läst i referat, ej original.",
      "sources": [
        "Sture Svengren (2003) via Faurås härads dombok 19 juni 1647",
        "Svenska adelns ättartavlor (supplement 2008)"
      ],
      "artifacts": [
        "art-dombok-1647"
      ],
      "events": [
        {
          "date": "19 jun 1647",
          "year": 1647,
          "type": "Domstol",
          "title": "Nyckeldokumentet i Faurås härads dombok",
          "placeId": "falkenberg",
          "place": "Faurås härad, Halland",
          "description": "Peder Krabbe handlade med sin svåger \"Anders Due\" (= Anders Larsson Dufva), vilket 356 år senare gjorde Kerstins koppling till ätten Dufva mycket trolig (läst i referat).",
          "artifactId": "art-dombok-1647"
        }
      ]
    },
    {
      "id": "peder-knutsson-maneskold",
      "name": "Peder Knutsson (Krumme / Månesköld)",
      "shortName": "Peder Månesköld",
      "initials": "PM",
      "photoUrl": "assets/images/maneskold-vapen.jpg",
      "photoFit": "contain",
      "gender": "M",
      "birthYear": 1529,
      "birthDate": "ca 1529",
      "birthPlace": "Halland (Arlöse / Fyllinge)",
      "deathYear": 1607,
      "deathDate": "30 oktober 1607",
      "deathPlace": "Stenkyrka, Tjörn",
      "fatherId": "knud-jensen-jude",
      "motherId": "anne-pedersdotter",
      "spouses": [
        "bodil-lauritsdotter-green"
      ],
      "branch": "fm",
      "summary": "En av 1500-talets största maktspelare i Bohuslän och Danmark-Norge (pärmens led 4). Kallade sig först Krumme efter sin mormor innan han tog namnet Månesköld. Kunglig kammarherre (1557–64), amiral i danska flottan (1565), kommendant på Bohus slott (1592), lagman i Viken och Oslo samt förlänad hela Finnmarken med Vardö slott. Uppförde 1594 sätesgården Olsnäs på Tjörn — enligt sägnen en borg med slottsspiror och 20 silverflöjlar — och förfogade över ca 163 gårdar.",
      "notes": "Dramatiska arkivfynd utanför pärmen:\n• 1569: Order om fängslande efter anklagelse om dråp på en präst.\n• 1574: Öppen arvstvist med svågern, Norges rikskansler Anders Green.\n• 1601: Hämtade på kungens uppdrag en dokumentkista på Dragsmarks kloster med Anders Green.\n• 1606: Ett samtida oljeporträtt av honom hänger än idag i S:ta Marie kapell på Kållandsö.\n• Begravd under altaret i Stenkyrka kyrka.\n\nÖvriga 7 barn med Bodil Green: Olav (kommendant på Vardö slott 1601–03), Laurits (stupade i krig), Kjerstin (g.m. Claus Passlich), Birgitta (d. 1647 [pärmen: \"1947\"], begravd i Stala kyrka), Anna (hovdam i danska kungahuset), Barbro (gjordes arvlös av morfar Laurits Green för ofrälse gifte) och Isak (löjtnant på amiralskeppet Gideon, miste godsen 1624 för svensksympatier, fängslad på Dragsholm 1626, rymde 1630, dog där 1632).",
      "sources": [
        "Svenska adelns ättartavlor",
        "Tjörns släktforskare",
        "Oljeporträtt 1606 i S:ta Marie kapell, Kållandsö",
        "Niklas Albin Johanssons släktpärm (led 4)"
      ],
      "artifacts": [
        "art-portratt-1606"
      ],
      "events": [
        {
          "date": "ca 1529",
          "year": 1529,
          "type": "Födelse",
          "title": "Född i Halland",
          "placeId": "arlosa",
          "place": "Arlöse, Halland",
          "description": "Son till landsdomaren Knud Jensen \"Jude\" och Anne Pedersdotter (Krumme-linjen)."
        },
        {
          "date": "1557–1565",
          "year": 1565,
          "type": "Karriär",
          "title": "Kammarherre & amiral i danska flottan",
          "placeId": "kopenhamn",
          "place": "Danmark-Norge",
          "description": "Tjänstgjorde som kunglig kammarherre (1557–64) och blev 1565 amiral i danska flottan under Nordiska sjuårskriget."
        },
        {
          "date": "1592",
          "year": 1592,
          "type": "Karriär",
          "title": "Kommendant på Bohus slott",
          "placeId": "bohus",
          "place": "Bohus fästning",
          "description": "Kommendant på Bohus slott, lagman i Viken och Oslo samt läntagare över Finnmarken med Vardö slott."
        },
        {
          "date": "1594",
          "year": 1594,
          "type": "Byggnation",
          "title": "Uppförde sätesgården Olsnäs",
          "placeId": "olsnas",
          "place": "Olsnäs, Tjörn",
          "description": "Byggde ättens nya huvudsäte Olsnäs på Tjörn — enligt traditionen smyckat med 20 silverflöjlar."
        },
        {
          "date": "1601",
          "year": 1601,
          "type": "Händelse",
          "title": "Dokumentkistan i Dragsmarks kloster",
          "placeId": "dragsmark",
          "place": "Dragsmarks kloster, Bohuslän",
          "description": "Hämtade på kungens uppdrag en dokumentkista på Dragsmarks kloster tillsammans med svågern Anders Green."
        },
        {
          "date": "1606",
          "year": 1606,
          "type": "Konst",
          "title": "Oljeporträttet målas",
          "placeId": "kallandso",
          "place": "S:ta Marie kapell, Kållandsö",
          "description": "Ett samtida oljeporträtt av Peder Knutsson färdigställdes och finns bevarat än idag.",
          "artifactId": "art-portratt-1606"
        },
        {
          "date": "30 okt 1607",
          "year": 1607,
          "type": "Död",
          "title": "Begravd under altaret i Stenkyrka",
          "placeId": "stenkyrka",
          "place": "Stenkyrka kyrka, Tjörn",
          "description": "Avled ca 78 år gammal och gravsattes i släktens gravkor i Stenkyrka gamla kyrka."
        }
      ]
    },
    {
      "id": "bodil-lauritsdotter-green",
      "name": "Bodil Lauritsdotter Green",
      "shortName": "Bodil Green",
      "initials": "BG",
      "gender": "F",
      "birthYear": 1532,
      "birthDate": "1530–1535",
      "birthPlace": "Sundsby, Mjörn, Bohuslän",
      "deathYear": 1598,
      "deathDate": "sent 1590-tal",
      "deathPlace": "Olsnäs, Tjörn",
      "fatherId": "laurits-olausson-green",
      "motherId": "benta-jernskjegg-baden",
      "spouses": [
        "peder-knutsson-maneskold"
      ],
      "branch": "fm",
      "summary": "Född på Sundsby säteri vid Tjörn. Bodil och hennes bror Anders Green (Norges rikskansler) var den första generationen som antog släktnamnet Green. Via hennes syster Gudrun gick Sundsby säteri i arv till den legendariska Margareta Huitfeldt, grundare av Hvitfeldtska gymnasiet i Göteborg.",
      "notes": "Mor till åtta kända barn med Peder Knutsson Månesköld.",
      "sources": [
        "Svenska adelns ättartavlor",
        "Tjörns släktforskare"
      ],
      "events": [
        {
          "date": "ca 1532",
          "year": 1532,
          "type": "Födelse",
          "title": "Född på Sundsby säteri",
          "placeId": "sundsby",
          "place": "Sundsby, Mjörn (Tjörn)",
          "description": "Dotter till lagmannen Laurits Olausson och Benta Jernskjegg-Baden."
        }
      ]
    },
    {
      "id": "lars-hakansson-dufva",
      "name": "Lars Håkansson Dufva",
      "shortName": "Lars Dufva",
      "initials": "LD",
      "photoUrl": "assets/images/dufva-vapen.png",
      "photoFit": "contain",
      "gender": "M",
      "birthYear": 1580,
      "birthDate": "ca 1580",
      "birthPlace": "Kårtorp, Kinne-Vedum, Västergötland",
      "deathYear": 1647,
      "deathDate": "1647",
      "deathPlace": "Kinne-Vedums kyrka, Västergötland",
      "fatherId": "hakan-larsson-dufva",
      "motherId": "brita-svensdotter-stalhandske",
      "spouses": [
        "else-jorgensdatter-daa"
      ],
      "branch": "fm",
      "summary": "Löjtnant och ryttmästare vid Västgöta ryttare, hovjunkare hos hertig Johan av Östergötland och häradshövding i Väne härad. Lät 1632 introducera ätten Dufva i Västergötland (nr 183) på Riddarhuset. Hamnade i skarp konflikt med sina barn och sålde 1642 Kårtorp till överste Nils Kagg för 2 000 riksdaler. Begravdes 1647 i familjegraven i Kinne-Vedums kyrka, där hans målade vapensköld (L.H.S.D.) sattes upp.",
      "notes": "Son till Håkan Larsson, som adlades Dufva av kung Sigismund 1594. Kerstin Larsdotter Dufvas far.",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Dufva i Västergötland nr 183)",
        "Sture Svengren (2003)"
      ],
      "artifacts": [
        "art-dufva-vapen",
        "art-kinne-vedum",
        "art-dombok-1647"
      ],
      "events": [
        {
          "date": "1632",
          "year": 1632,
          "type": "Adelskap",
          "title": "Introducerade ätten Dufva på Riddarhuset",
          "placeId": "stockholm",
          "place": "Stockholm / Riddarhuset",
          "description": "Introducerade adliga ätten Dufva i Västergötland (nr 183) på svenska Riddarhuset."
        },
        {
          "date": "1642",
          "year": 1642,
          "type": "Tvist",
          "title": "Sålde Kårtorp för 2 000 riksdaler",
          "placeId": "kartorp",
          "place": "Kårtorp, Kinne-Vedum",
          "description": "Efter konflikter med barnen sålde Lars sätesgården Kårtorp till överste Nils Kagg, vilket ledde till långa arvstvister."
        },
        {
          "date": "1647",
          "year": 1647,
          "type": "Död",
          "title": "Begravd i Kinne-Vedums kyrka",
          "placeId": "kartorp",
          "place": "Kinne-Vedums kyrka, Västergötland",
          "description": "Begravdes i familjegraven i medeltidskyrkan i Kinne-Vedum med ättens målade vapensköld (L.H.S.D.).",
          "artifactId": "art-kinne-vedum"
        }
      ]
    },
    {
      "id": "hakan-larsson-dufva",
      "name": "Håkan Larsson (adlad Dufva 1594)",
      "shortName": "Håkan Dufva",
      "initials": "HD",
      "photoUrl": "assets/images/dufva-vapen.png",
      "photoFit": "contain",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1500-tal",
      "birthPlace": "Kårtorp, Kinne-Vedum, Västergötland",
      "deathYear": null,
      "deathDate": "efter 1594",
      "fatherId": "lars-hakansson-kartorp",
      "motherId": "ingeborg-rasmusdotter-ruuth",
      "spouses": [
        "brita-svensdotter-stalhandske"
      ],
      "branch": "fm",
      "summary": "Stamfar till den adliga ätten Dufva i Västergötland (nr 183). Adlades den 2 maj 1594 av kung Sigismund och innehade sätesgården Kårtorp i Kinne-Vedums socken (samt Lygnö och Boderne). Gift 1:a med Brita Svensdotter (Stålhandske i Västergötland), mor till Lars Håkansson Dufva.",
      "notes": "Väl belagt i Elgenstiernas Svenska adelns ättartavlor (Adelsvapen). Genom hans 1:a äktenskap med Brita Svensdotter Stålhandske öppnas en väl belagd svensk frälsegren vidare in i ätterna Svenske och uradliga Forstenasläkten (nr 2 på Riddarhuset)!",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Dufva i Västergötland nr 183)"
      ],
      "artifacts": [
        "art-dufva-vapen",
        "art-kinne-vedum"
      ],
      "events": [
        {
          "date": "1594",
          "year": 1594,
          "type": "Adelskap",
          "title": "Adlades Dufva av kung Sigismund",
          "placeId": "kartorp",
          "place": "Sverige / Kårtorp",
          "description": "Erhöll sköldebrev av kung Sigismund med silverduvan på tre röda tegelstenar i blått fält.",
          "artifactId": "art-dufva-vapen"
        }
      ]
    },
    {
      "id": "else-jorgensdatter-daa",
      "name": "Else Jörgensdatter Daa",
      "shortName": "Else Daa",
      "initials": "ED",
      "photoUrl": "assets/images/daa-vapen.jpg",
      "photoFit": "contain",
      "gender": "F",
      "birthYear": null,
      "birthDate": "sent 1500-tal",
      "birthPlace": "Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "jorgen-eriksen-daa",
      "motherId": "kirsten-joachimsdatter-beck",
      "spouses": [
        "lars-hakansson-dufva"
      ],
      "branch": "fm",
      "summary": "Dansk högadelsdam som dömdes för \"lösaktighet\" (Danske Domme nr 810) och flydde till Sverige för att gifta sig med Lars Håkansson Dufva — undan sin bror Herluf Daa, som dock lyckades lägga beslag på hennes arvegods.",
      "notes": "För in tre danska högadelsätter i släktträdet: Daa (till 1388), Grubbe (tidigt 1400-tal) och Beck / Ravensberg (1442).",
      "sources": [
        "Danske Domme nr 810",
        "Svenska adelns ättartavlor (2008)"
      ],
      "events": [
        {
          "date": "ca 1600",
          "year": 1600,
          "type": "Flykt",
          "title": "Flykten från Danmark till Sverige",
          "placeId": "kartorp",
          "place": "Danmark → Västergötland",
          "description": "Lämnade Danmark efter rättegången (Danske Domme nr 810) och gifte sig med Lars Håkansson Dufva i Sverige."
        }
      ]
    },
    {
      "id": "knud-jensen-jude",
      "name": "Knud Jensen \"Jude\"",
      "shortName": "Knud \"Jude\"",
      "initials": "KJ",
      "gender": "M",
      "birthYear": null,
      "birthDate": "ca 1500",
      "birthPlace": "Jylland / Halland",
      "deathYear": 1567,
      "deathDate": "ca 1564–1567",
      "deathPlace": "Arlösa, Halland",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "anne-pedersdotter"
      ],
      "branch": "fm",
      "summary": "Den äldste helt källbelagda personen i manslinjen Månesköld (pärmens led 3). Nämns 1532 som \"Knut Iøde, her Holgers fogitt\", fick Arlösa i Halland i förläning 1536 och var dansk landsdomare i södra Halland. Tillnamnet Jude (Jøde) betyder jyllänning; han bar aldrig namnet Månesköld.",
      "notes": "Övriga barn: Jens (dog ung), Björn (d. 1595, landsdomare i Halland, stamfar för den danska linjen) och Jörgen (Dalhult i Halland, stupade 20 oktober 1565 — datumet för slaget vid Axtorna!).",
      "sources": [
        "Danska medeltids- och 1500-talskällor (1532, 1536)",
        "Svenska adelns ättartavlor"
      ],
      "events": [
        {
          "date": "1532",
          "year": 1532,
          "type": "Dokument",
          "title": "Första belägget: \"Knut Iøde, her Holgers fogitt\"",
          "placeId": "arlosa",
          "place": "Halland",
          "description": "Äldsta kända skriftliga belägget för Månesköld-linjens stamfar."
        },
        {
          "date": "1536",
          "year": 1536,
          "type": "Förläning",
          "title": "Fick Arlösa i förläning",
          "placeId": "arlosa",
          "place": "Arlösa, Halland",
          "description": "Erhöll Arlösa i södra Halland och verkade som dansk landsdomare."
        },
        {
          "date": "20 okt 1565",
          "year": 1565,
          "type": "Krig",
          "title": "Sonen Jörgen stupar vid slaget vid Axtorna",
          "placeId": "arlosa",
          "place": "Axtorna, Halland",
          "description": "Knuds son Jörgen till Dalhult stupade i ett av Nordiska sjuårskrigets blodigaste fältslag."
        }
      ]
    },
    {
      "id": "anne-pedersdotter",
      "name": "Anne Pedersdotter",
      "shortName": "Anne Pedersdotter",
      "initials": "AP",
      "gender": "F",
      "birthYear": null,
      "birthDate": "ca 1505",
      "birthPlace": "Halland / Småland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "peder-staffensen",
      "motherId": "kristina-bjornsdotter-krumme",
      "spouses": [
        "knud-jensen-jude"
      ],
      "branch": "fm",
      "summary": "Gift med Knud Jensen \"Jude\" (i pärmen kallad Anna Pedersdotter-Haar). Via hennes mor Kristina Björnsdotter Krumme bryter släktträdet igenom 1500-talsväggen rakt ner i 1300-talets svenska högfrälse.",
      "notes": "",
      "sources": [
        "Äldre svenska frälsesläkter",
        "Svenska adelns ättartavlor"
      ],
      "events": []
    },
    {
      "id": "laurits-olausson-green",
      "name": "Laurits Olsson Green (till Sundsby)",
      "shortName": "Laurits Green",
      "initials": "LG",
      "gender": "M",
      "birthYear": 1507,
      "birthDate": "ca 1507",
      "birthPlace": "Sundsby, Mjörn, Bohuslän",
      "deathYear": 1579,
      "deathDate": "1579",
      "deathPlace": "Sundsby, Mjörn",
      "fatherId": "olof-lauritsson-green",
      "motherId": "anna-andersdotter-darre",
      "spouses": [
        "benta-jernskjegg-baden"
      ],
      "branch": "fm",
      "summary": "Lagman i Viken (från 1554) och herre till Sundsby säteri vid Tjörn (ca 1507–1579/före aug 1581). Son till Olof Lauritsson (Hjorthuvud / Green) och Anna Andersdotter Darre. Far till Bodil Lauritsdotter Green, Norges rikskansler Anders Green (1550–1614) och Gudrun (mormor till Margareta Huitfeldt). Gjorde dotterdottern Barbro Månesköld arvlös när hon gifte sig ofrälse.",
      "notes": "",
      "sources": [
        "Svenska adelns ättartavlor",
        "Tjörns släktforskare (tjsf.se)"
      ],
      "artifacts": [
        "art-sundsby",
        "art-margareta-huitfeldt"
      ],
      "events": []
    },
    {
      "id": "benta-jernskjegg-baden",
      "name": "Bente Andersdatter (Baden / Jernskjegg)",
      "shortName": "Bente Baden",
      "initials": "BB",
      "gender": "F",
      "birthYear": null,
      "birthDate": "ca 1505",
      "birthPlace": "Halland / Norge",
      "deathYear": 1581,
      "deathDate": "före aug 1581",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "laurits-olausson-green"
      ],
      "branch": "fm",
      "summary": "Gift med lagmannen Laurits Olsson Green på Sundsby. Tillhörde kretsen kring den dansk-norska adelsätten Baden / Jernskjegg. I det bevarade arvskiftet den 9 augusti 1581 redovisas hennes ärvda gods i södra Halland (bl.a. Wrangerup och Övergårde i Karups socken).",
      "notes": "Arvskifte 9 augusti 1581 dokumenterat i Tjörns släktforskares källor.",
      "sources": [
        "Arvskifte 9 aug 1581 (tjsf.se)",
        "Svenska adelns ättartavlor"
      ],
      "artifacts": [
        "art-sundsby"
      ],
      "events": [
        {
          "date": "9 aug 1581",
          "year": 1581,
          "type": "Dokument",
          "title": "Arvskiftet efter Bente Andersdatter",
          "placeId": "sundsby",
          "place": "Sundsby / Halland",
          "description": "Redovisar hennes ärvda jordegendomar i södra Halland (Karups socken)."
        }
      ]
    },
    {
      "id": "jorgen-eriksen-daa",
      "name": "Jørgen Eriksen Daa",
      "shortName": "Jørgen Daa",
      "initials": "JD",
      "photoUrl": "assets/images/daa-vapen.jpg",
      "photoFit": "contain",
      "gender": "M",
      "birthYear": 1532,
      "birthDate": "1532",
      "birthPlace": "Snedinge / Vollerup, Själland, Danmark",
      "deathYear": 1598,
      "deathDate": "1598",
      "deathPlace": "Danmark",
      "fatherId": "erik-sorensen-daa",
      "motherId": "inger-torbensdatter-present",
      "spouses": [
        "kirsten-joachimsdatter-beck"
      ],
      "branch": "fm",
      "summary": "Dansk hovman och amiral till Snedinge och Vollerup av den sönderjyska uradelsätten Daa. Son till Erik Sørensen Daa och Inger Torbensdatter Present (den sista av ätten Present). Far till Else Jörgensdatter Daa (och Herluf Daa) — en dansk dom från 2 november 1603 bekräftar att Else var Jørgens dotter som flydde till Sverige.",
      "notes": "Via modern Inger Present (dotter till Torben Nielsen Present och Ellen Pallesdatter Ulfeldt) går dels huvudlinjen till Valdemar II Sejr via fadern Present → Bille → Skarsholm, dels mödernelinjen in i ätterna Ulfeldt, Godov, Basse och Grubbe.",
      "sources": [
        "Dansk dom 2 nov 1603 (Danske Domme)",
        "Danmarks Adels Aarbog",
        "Tjörns släktforskare (tjsf.se)",
        "Svenska adelns ättartavlor (2008)"
      ],
      "events": []
    },
    {
      "id": "kirsten-joachimsdatter-beck",
      "name": "Kirsten Joachimsdatter Beck",
      "shortName": "Kirsten Beck",
      "initials": "KB",
      "gender": "F",
      "birthYear": 1532,
      "birthDate": "1532",
      "birthPlace": "Danmark",
      "deathYear": 1598,
      "deathDate": "1598",
      "deathPlace": "Danmark",
      "fatherId": "joachim-beck",
      "motherId": "anne-ravensberg",
      "spouses": [
        "jorgen-eriksen-daa"
      ],
      "branch": "fm",
      "summary": "Dotter till den danske rentemestern Joachim Beck och Anne Ravensberg til Beldringe. Gift med amiralen Jørgen Eriksen Daa.",
      "notes": "",
      "sources": [
        "Danmarks Adels Aarbog"
      ],
      "events": []
    },
    {
      "id": "peder-staffensen",
      "name": "Peder Staffensen",
      "shortName": "Peder Staffensen",
      "initials": "PS",
      "gender": "M",
      "birthYear": null,
      "birthDate": "sent 1400-tal",
      "birthPlace": "Halland / Småland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "kristina-bjornsdotter-krumme"
      ],
      "branch": "fm",
      "summary": "Väpnare under 1500-talet, gift med Kristina Björnsdotter av den halländsk-småländska frälsesläkten Krumme (dotter till häradshövdingen och Stockholmsfogden Björn Nilsson Krumme). Far till Anne Pedersdotter, som förde Krumme-arvet vidare in i släkten Green på Sundsby.",
      "notes": "",
      "sources": [
        "Äldre svenska frälsesläkter"
      ],
      "events": []
    },
    {
      "id": "kristina-bjornsdotter-krumme",
      "name": "Kristina Björnsdotter (Krumme)",
      "shortName": "Kristina Krumme",
      "initials": "KK",
      "gender": "F",
      "birthYear": null,
      "birthDate": "sent 1400-tal",
      "birthPlace": "Vi, Östergötland / Småland",
      "deathYear": null,
      "deathDate": "tidigt 1500-tal",
      "fatherId": "bjorn-nilsson-krumme",
      "motherId": null,
      "spouses": [
        "peder-staffensen"
      ],
      "branch": "fm",
      "summary": "Peder Knutsson Måneskölds mormor. Det var hennes efternamn Krumme som dottersonen Peder Knutsson bar i sin ungdom innan han antog namnet Månesköld.",
      "notes": "Viktigt falskt spår undviket: Ingrid Jakobsdotter var Kristinas STYVMOR (visas av brev 1515), inte hennes mor — därför ingen koppling till Tiby, Bååt, Snakenborg eller kung Håkan Magnusson den vägen.",
      "sources": [
        "Äldre svenska frälsesläkter"
      ],
      "events": []
    },
    {
      "id": "erik-sorensen-daa",
      "name": "Erik Sørensen Daa",
      "shortName": "Erik Daa",
      "initials": "ED",
      "gender": "M",
      "birthYear": null,
      "birthDate": "ca 1490",
      "birthPlace": "Själland, Danmark",
      "deathYear": 1539,
      "deathDate": "1539",
      "fatherId": "soren-daa",
      "motherId": "karen-nielsdatter-grubbe",
      "spouses": [
        "inger-torbensdatter-present"
      ],
      "branch": "fm",
      "summary": "Dansk adelsman av ätten Daa, son till Søren Daa och länsherren Karen Nielsdatter Grubbe. Gift med Inger Torbensdatter Present (sista av sin ätt) och far till Jørgen Eriksen Daa.",
      "notes": "Äktenskapet med Inger Torbensdatter Present är dokumenterat i en dansk dom från den 18 augusti 1537.",
      "sources": [
        "Dansk dom 18 aug 1537",
        "Danmarks Adels Aarbog"
      ],
      "events": []
    },
    {
      "id": "inger-torbensdatter-present",
      "name": "Inger Torbensdatter Present",
      "shortName": "Inger Present",
      "initials": "IP",
      "gender": "F",
      "birthYear": null,
      "birthDate": "ca 1500",
      "birthPlace": "Vollerup, Själland, Danmark",
      "deathYear": 1546,
      "deathDate": "efter 1546",
      "fatherId": "torben-nielsen-present",
      "motherId": "ellen-pallesdatter-ulfeldt",
      "spouses": [
        "erik-sorensen-daa"
      ],
      "branch": "fm",
      "summary": "Herre till Vollerup och den allra sista medlemmen av den medeltida danska adelsätten Present. Gift med Erik Sørensen Daa och mor till Jørgen Eriksen Daa. Hennes make, far och farfar är direkt belagda i en dansk dom från den 18 augusti 1537.",
      "notes": "Nyckelperson i det medeltida danska nätverket: via hennes far Torben Nielsen Present går huvudvägen till Valdemar II Sejr (~97 %), och via modern Ellen Pallesdatter Ulfeldt fortsätter linjen till ätterna Ulfeldt, Godov, Basse och Grubbe.",
      "sources": [
        "Dansk dom 18 aug 1537",
        "Danmarks Adels Aarbog",
        "Tjörns släktforskare (tjsf.se)"
      ],
      "events": [
        {
          "date": "18 aug 1537",
          "year": 1537,
          "type": "Domstol",
          "title": "Belagd i dansk tingsdom",
          "placeId": "ravnstrup-sj",
          "place": "Själland, Danmark",
          "description": "En bevarad dom från 18 augusti 1537 bekräftar Ingers make Erik Daa, hennes far Torben Present och hennes farfar."
        }
      ]
    },
    {
      "id": "karen-nielsdatter-grubbe",
      "name": "Karen Nielsdatter Grubbe",
      "shortName": "Karen Grubbe",
      "initials": "KG",
      "photoUrl": "assets/images/grubbe-vapen.jpg",
      "photoFit": "contain",
      "gender": "F",
      "birthYear": null,
      "birthDate": "sent 1400-tal",
      "birthPlace": "Snedinge, Själland, Danmark",
      "deathYear": null,
      "deathDate": "efter 1511",
      "fatherId": "niels-grubbe",
      "motherId": "kirsten-bosendal",
      "spouses": [
        "soren-daa"
      ],
      "branch": "fm",
      "summary": "Gift med Søren Daa och mor till Erik Sørensen Daa. En av Danmarks få kvinnliga länsherrar — omtalad som bispelensman på Snedinge år 1511.",
      "notes": "",
      "sources": [
        "Danmarks Adels Aarbog"
      ],
      "events": [
        {
          "date": "1511",
          "year": 1511,
          "type": "Ämbete",
          "title": "Kvinnlig länsherre på Snedinge",
          "placeId": "snedinge",
          "place": "Snedinge, Själland, Danmark",
          "description": "Verkade som bispelensman på Snedinge — en ovanlig maktposition för en kvinna i 1500-talets Danmark."
        }
      ]
    },
    {
      "id": "joachim-beck",
      "name": "Joachim Beck (stamfar till Beck-Friis)",
      "shortName": "Joachim Beck",
      "initials": "JB",
      "photoUrl": "assets/images/beck-friis-vapen.jpg",
      "photoFit": "contain",
      "gender": "M",
      "birthYear": 1500,
      "birthDate": "ca 1500",
      "birthPlace": "Førslevgaard, Själland, Danmark",
      "deathYear": 1572,
      "deathDate": "25 januari 1572",
      "deathPlace": "Førslevgaard, Själland",
      "fatherId": "lasse-beck",
      "motherId": "margrethe-ravensberg",
      "spouses": [
        "anne-ravensberg"
      ],
      "branch": "fm",
      "summary": "Inskriven vid Köpenhamns universitet 1518, kanik i Roskilde och mångårig dansk kunglig rentemester (rikets finansminister) under Kristian III och Fredrik II (1539–1569). Stamfar för den berömda svenska grevliga ätten Beck-Friis (Börringekloster och Bosjökloster i Skåne)! Gift 1522 med Anne Jacobsdatter Ravensberg; deras stora gravsten (ligsten) finns kvar än idag i Førslev Kirke.",
      "notes": "",
      "sources": [
        "Dansk Biografisk Leksikon (lex.dk)",
        "Danmarks Adels Aarbog"
      ],
      "artifacts": [
        "art-beck-friis-vapen"
      ],
      "events": [
        {
          "date": "1539–1569",
          "year": 1539,
          "type": "Ämbete",
          "title": "Kunglig rentemester i Danmark",
          "placeId": "ravnstrup-sj",
          "place": "Köpenhamn / Førslevgaard",
          "description": "Ledde Danmarks statsfinanser i tre decennier under kungarna Kristian III och Fredrik II."
        },
        {
          "date": "25 jan 1572",
          "year": 1572,
          "type": "Död",
          "title": "Begravd i Førslev Kirke",
          "placeId": "ravnstrup-sj",
          "place": "Førslev Kirke, Själland",
          "description": "Avled på Førslevgaard; hans och hustrun Annes gravsten ligger kvar i kyrkan än idag."
        }
      ]
    },
    {
      "id": "anne-ravensberg",
      "name": "Anne Jacobsdatter Ravensberg til Beldringe",
      "shortName": "Anne Ravensberg",
      "initials": "AR",
      "gender": "F",
      "birthYear": 1500,
      "birthDate": "ca 1500",
      "birthPlace": "Beldringe, Själland, Danmark",
      "deathYear": 1573,
      "deathDate": "23 juni 1573",
      "deathPlace": "Førslev Kirke, Själland",
      "fatherId": "jacob-ravensberg",
      "motherId": "dorte-christoffersdatter-basse",
      "spouses": [
        "joachim-beck"
      ],
      "branch": "fm",
      "summary": "Dotter till Jacob Ravensberg (d. 1512) och Dorte Christoffersdatter (af de nye Basser) til Beldringe. Gift 1522 med rentemestern Joachim Beck och begravd bredvid honom under parets gemensamma gravsten i Førslev Kirke.",
      "notes": "",
      "sources": [
        "Dansk Biografisk Leksikon (lex.dk)",
        "Danmarks Adels Aarbog"
      ],
      "events": []
    },
    {
      "id": "jacob-ravensberg",
      "name": "Jacob Ravensberg",
      "shortName": "Jacob Ravensberg",
      "initials": "JR",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1400-tal",
      "birthPlace": "Själland, Danmark",
      "deathYear": 1512,
      "deathDate": "1512",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "dorte-christoffersdatter-basse"
      ],
      "branch": "fm",
      "summary": "Dansk adelsman av den själländska frälsesläkten Ravensberg under 1500-talet. Far till Anne Jacobsdatter Ravensberg (d. 1573), som gifte sig med den danske räntemästaren Joachim Beck och blev mor till Kirsten Beck (Jørgen Daas hustru).",
      "notes": "",
      "sources": [
        "Dansk Biografisk Leksikon",
        "Danmarks Adels Aarbog"
      ],
      "events": []
    },
    {
      "id": "dorte-christoffersdatter-basse",
      "name": "Dorte Christoffersdatter (af de nye Basser)",
      "shortName": "Dorte Basse",
      "initials": "DB",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1400-tal",
      "birthPlace": "Beldringe, Själland, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "jacob-ravensberg"
      ],
      "branch": "fm",
      "summary": "Till Beldringe på Själland, av ätten de nye Basser. Mor till Anne Jacobsdatter Ravensberg.",
      "notes": "",
      "sources": [
        "Danmarks Adels Aarbog"
      ],
      "events": []
    },
    {
      "id": "bjorn-nilsson-krumme",
      "name": "Björn Nilsson (Krumme)",
      "shortName": "Björn Krumme",
      "initials": "BK",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1400-tal",
      "birthPlace": "Vi, Östergötland",
      "deathYear": 1498,
      "deathDate": "1497/1498",
      "deathPlace": "Vi, Östergötland",
      "fatherId": "nils-svensson-krumme",
      "motherId": "marta-abjornsdotter",
      "spouses": [],
      "branch": "fm",
      "summary": "Häradshövding i Björkekind och Bråbo i Östergötland samt fogde i Stockholm 1491–1493 under Sten Sture den äldres tid.",
      "notes": "",
      "sources": [
        "Äldre svenska frälsesläkter"
      ],
      "events": [
        {
          "date": "1491–1493",
          "year": 1491,
          "type": "Ämbete",
          "title": "Fogde i Stockholm",
          "placeId": "stockholm",
          "place": "Stockholm",
          "description": "Tjänstgjorde som fogde i rikets huvudstad Stockholm, utöver sin tjänst som häradshövding i Östergötland."
        }
      ]
    },
    {
      "id": "soren-daa",
      "name": "Søren Daa",
      "shortName": "Søren Daa",
      "initials": "SD",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1400-tal",
      "birthPlace": "Ravnstrup, Själland, Danmark",
      "deathYear": 1511,
      "deathDate": "före 1511",
      "fatherId": "claus-daa",
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Dansk adelsman av den sönderjyska uradelsätten Daa, son till riddaren och riksrådet Claus Daa till Ravnstrup. Far till Erik Sørensen Daa (gift med Inger Torbensdatter Present), vars son Jørgen Daa knyter den danska adelsgrenen till Dufva i Västergötland.",
      "notes": "",
      "sources": [
        "Danmarks Adels Aarbog"
      ],
      "events": []
    },
    {
      "id": "niels-grubbe",
      "name": "Niels Grubbe",
      "shortName": "Niels Grubbe",
      "initials": "NG",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1400-tal",
      "birthPlace": "Själland, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "oluf-grubbe",
      "motherId": null,
      "spouses": [
        "kirsten-bosendal"
      ],
      "branch": "fm",
      "summary": "Dansk adelsman, gift med Kirsten Hennekesdatter Bosendal. Far till Karen Nielsdatter Grubbe.",
      "notes": "",
      "sources": [
        "Danmarks Adels Aarbog"
      ],
      "events": []
    },
    {
      "id": "kirsten-bosendal",
      "name": "Kirsten Hennekesdatter Bosendal",
      "shortName": "Kirsten Bosendal",
      "initials": "KB",
      "gender": "F",
      "birthYear": null,
      "birthDate": "levde 1448",
      "birthPlace": "Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "niels-grubbe"
      ],
      "branch": "fm",
      "summary": "Dansk adelsdam av släkten Bosendal, belagd i danska medeltidskällor år 1448. Gift med Niels Grubbe och mor till medeltida själländska godsägare i ätten Grubbe på Snedinge och Gunderslevholm.",
      "notes": "",
      "sources": [
        "Danmarks Adels Aarbog"
      ],
      "events": [
        {
          "date": "1448",
          "year": 1448,
          "type": "Kyrkbok",
          "title": "Belagd i danska källor 1448",
          "placeId": "snedinge",
          "place": "Själland, Danmark",
          "description": "Nämnd i danska medeltida urkunder år 1448 som gift med Niels Grubbe."
        }
      ]
    },
    {
      "id": "lasse-beck",
      "name": "Lasse Beck",
      "shortName": "Lasse Beck",
      "initials": "LB",
      "gender": "M",
      "birthYear": null,
      "birthDate": "nämnd 1486–1501",
      "birthPlace": "Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "margrethe-ravensberg"
      ],
      "branch": "fm",
      "summary": "Dansk frälseman av ätten Beck, belagd i urkunder mellan 1486 och 1501. Gift med Margrethe Pedersdatter Ravensberg och far till den framstående kunglige räntemästaren Joachim Beck (d. 1572), som förvaltade Danmarks statsfinanser under Kristian III och Fredrik II.",
      "notes": "",
      "sources": [
        "Danmarks Adels Aarbog"
      ],
      "events": [
        {
          "date": "1486–1501",
          "year": 1486,
          "type": "Dokument",
          "title": "Belagd i danska urkunder",
          "placeId": "ravnstrup-sj",
          "place": "Själland, Danmark",
          "description": "Nämnd i danska medeltidsbrev 1486–1501; far till räntemästaren Joachim Beck."
        }
      ]
    },
    {
      "id": "margrethe-ravensberg",
      "name": "Margrethe Pedersdatter Ravensberg",
      "shortName": "Margrethe Ravensberg",
      "initials": "MR",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1400-tal",
      "birthPlace": "Førslevgaard, Själland, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "peder-mogensen-ravensberg",
      "motherId": null,
      "spouses": [
        "lasse-beck"
      ],
      "branch": "fm",
      "summary": "Dansk adelsdam, dotter till godsägaren Peder Mogensen Ravensberg på Førslevgaard på Själland (nämnd 1442). Gift med Lasse Beck och mor till räntemästaren Joachim Beck (d. 1572).",
      "notes": "",
      "sources": [
        "Danmarks Adels Aarbog"
      ],
      "events": []
    },
    {
      "id": "nils-svensson-krumme",
      "name": "Nils Svensson Krumme",
      "shortName": "Nils S. Krumme",
      "initials": "NK",
      "gender": "M",
      "birthYear": null,
      "birthDate": "nämnd 1441–1485",
      "birthPlace": "Hjälmaryd, Småland",
      "deathYear": 1485,
      "deathDate": "efter 1485",
      "fatherId": "sven-bak-nilsson",
      "motherId": "botild-apellegard",
      "spouses": [
        "marta-abjornsdotter"
      ],
      "branch": "fm",
      "summary": "Väpnare i Hjälmaryd i Småland, nämnd i källorna 1441–1485. Gift med Märta Abjörnsdotter av ätten sparre över blad.",
      "notes": "",
      "sources": [
        "Äldre svenska frälsesläkter"
      ],
      "events": [
        {
          "date": "1441–1485",
          "year": 1441,
          "type": "Dokument",
          "title": "Väpnare i Hjälmaryd",
          "placeId": "hjalmaryd",
          "place": "Hjälmaryd, Småland",
          "description": "Belagd i medeltida brev som väpnare i Finnveden i Småland."
        }
      ]
    },
    {
      "id": "marta-abjornsdotter",
      "name": "Märta Abjörnsdotter (sparre över blad)",
      "shortName": "Märta Abjörnsdotter",
      "initials": "MA",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1400-tal",
      "birthPlace": "Småland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "abjorn-jonsson",
      "motherId": "karin-dansdotter",
      "spouses": [
        "nils-svensson-krumme"
      ],
      "branch": "fm",
      "summary": "Tillhörde den medeltida frälseätten sparre över blad. Dotter till väpnaren Abjörn Jönsson (d. ca 1432–33).",
      "notes": "",
      "sources": [
        "Äldre svenska frälsesläkter"
      ],
      "events": []
    },
    {
      "id": "claus-daa",
      "name": "Claus Daa till Ravnstrup",
      "shortName": "Claus Daa",
      "initials": "CD",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1400-tal",
      "birthPlace": "Ravnstrup, Själland, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "henrik-daa",
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Riddare och danskt riksråd till sätesgården Ravnstrup på Själland, av den sönderjyska uradelsätten Daa (som förde en spets i vapnet). Son till riddaren Henrik Daa (nämnd 1388) och far till Søren Daa; central gestalt i den danska högadelns krets under 1400-talet.",
      "notes": "",
      "sources": [
        "Danmarks Adels Aarbog"
      ],
      "events": [
        {
          "date": "1400-tal",
          "year": 1450,
          "type": "Ämbete",
          "title": "Riddare och riksråd till Ravnstrup",
          "placeId": "ravnstrup-sj",
          "place": "Ravnstrup, Själland, Danmark",
          "description": "Satt i det danska riksrådet och förde ätten Daa till toppen av rikets högadel."
        }
      ]
    },
    {
      "id": "oluf-grubbe",
      "name": "Oluf Grubbe",
      "shortName": "Oluf Grubbe",
      "initials": "OG",
      "gender": "M",
      "birthYear": null,
      "birthDate": "nämnd 1418–1440",
      "birthPlace": "Själland, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Dansk medeltida adelsman, nämnd 1418–1440. Äldsta kända ledet i Grubbe-grenen i denna sammanställning.",
      "notes": "Öppet spår: Grubbe-ätten kan spåras vidare ner i 1300- och 1200-talet i Danmarks Adels Aarbog.",
      "sources": [
        "Danmarks Adels Aarbog"
      ],
      "events": []
    },
    {
      "id": "peder-mogensen-ravensberg",
      "name": "Peder Mogensen Ravensberg",
      "shortName": "Peder Ravensberg",
      "initials": "PR",
      "gender": "M",
      "birthYear": null,
      "birthDate": "nämnd 1442",
      "birthPlace": "Førslevgaard, Själland, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Dansk adelsman av ätten Ravensberg som år 1442 ägde godset Førslevgaard på Själland. Far till Margrethe Pedersdatter Ravensberg (gift med Lasse Beck) och morfar till den danske räntemästaren Joachim Beck.",
      "notes": "",
      "sources": [
        "Danmarks Adels Aarbog"
      ],
      "events": [
        {
          "date": "1442",
          "year": 1442,
          "type": "Egendom",
          "title": "Herre till Førslevgaard",
          "placeId": "ravnstrup-sj",
          "place": "Førslevgaard, Själland, Danmark",
          "description": "Belagd som ägare av Førslevgaard."
        }
      ]
    },
    {
      "id": "sven-bak-nilsson",
      "name": "Sven Bäk (Nilsson)",
      "shortName": "Sven Bäk",
      "initials": "SB",
      "gender": "M",
      "birthYear": null,
      "birthDate": "belagd 1410–1427",
      "birthPlace": "Finnveden, Småland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "nils-krumme",
      "motherId": "gunhild-svensdotter",
      "spouses": [
        "botild-apellegard"
      ],
      "branch": "fm",
      "summary": "Uppkallad efter sin morfar Sven Bäk den äldre. Belagd i småländska medeltidsbrev 1410–1427.",
      "notes": "",
      "sources": [
        "Äldre svenska frälsesläkter"
      ],
      "events": []
    },
    {
      "id": "botild-apellegard",
      "name": "Botild Klausdotter (Apellegard)",
      "shortName": "Botild Apellegard",
      "initials": "BA",
      "gender": "F",
      "birthYear": null,
      "birthDate": "tidigt 1400-tal",
      "birthPlace": "Småland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "klaus-apellegard",
      "motherId": null,
      "spouses": [
        "sven-bak-nilsson"
      ],
      "branch": "fm",
      "summary": "Medeltida adelsdam, dotter till Klaus Apellegard och gift med väpnaren Sven Bäk (Nilsson) i Halland/Småland. Ingår i den äldre frälsekedjan bakom ätten Krumme på 1300- och 1400-talen.",
      "notes": "",
      "sources": [
        "Äldre svenska frälsesläkter"
      ],
      "events": []
    },
    {
      "id": "abjorn-jonsson",
      "name": "Abjörn Jönsson (sparre över blad)",
      "shortName": "Abjörn Jönsson",
      "initials": "AJ",
      "gender": "M",
      "birthYear": null,
      "birthDate": "belagd 1399–1432",
      "birthPlace": "Småland",
      "deathYear": 1433,
      "deathDate": "ca 1432–1433",
      "fatherId": "jons-abjornsson",
      "motherId": "kristina-magnusdotter-krumme",
      "spouses": [
        "karin-dansdotter"
      ],
      "branch": "fm",
      "summary": "Väpnare av Abjörnssönernas ätt (senare känd som Bagge av Berga nr 118), som vid slutet av 1300-talet antog vapnet sparre över blad på mödernet. Gift med Karin Dansdotter och far till Märta Abjörnsdotter.",
      "notes": "Väl belagd i Äldre svenska frälsesläkter och Riddarhuset (Bagge av Berga nr 118).",
      "sources": [
        "Äldre svenska frälsesläkter (Abjörnssönernas ätt)",
        "Riddarhuset (Bagge av Berga nr 118)"
      ],
      "events": []
    },
    {
      "id": "henrik-daa",
      "name": "Henrik Daa (riddare)",
      "shortName": "Henrik Daa",
      "initials": "HD",
      "gender": "M",
      "birthYear": null,
      "birthDate": "nämnd 1388 & 1411",
      "birthPlace": "Sönderjylland, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Riddare av den sönderjyska uradelsätten Daa, nämnd 1388 och 1411. Äldsta helt belagda förfadern i den danska högadelsgrenen.",
      "notes": "",
      "sources": [
        "Danmarks Adels Aarbog"
      ],
      "events": [
        {
          "date": "1388",
          "year": 1388,
          "type": "Dokument",
          "title": "Riddaren Henrik Daa nämns i källorna",
          "placeId": "ravnstrup-sj",
          "place": "Danmark",
          "description": "Äldsta dokumenterade årtalet i Daa-grenen (nämnd 1388 och 1411)."
        }
      ]
    },
    {
      "id": "nils-krumme",
      "name": "Nils Krumme",
      "shortName": "Nils Krumme",
      "initials": "NK",
      "photoUrl": "assets/images/krumme-vapen.jpg",
      "photoFit": "contain",
      "gender": "M",
      "birthYear": null,
      "birthDate": "belagd 1362–1414",
      "birthPlace": "Finnveden, Småland",
      "deathYear": 1414,
      "deathDate": "efter 1414",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "gunhild-svensdotter"
      ],
      "branch": "fm",
      "summary": "Den äldsta säkra förfadern på den svenska sidan med exakt årtal (1362) i bevarade medeltidsbrev! Tillhörde den svenska medeltida högfrälsesläkten Krumme från Finnveden i Småland, vars vapensköld bar två tandade gäddkäkar. Ordet \"krumme\" betydde i gammal småländsk dialekt både \"krokig\" och \"högmodig\".",
      "notes": "",
      "sources": [
        "Äldre svenska frälsesläkter",
        "Svenskt Diplomatarium (1362–1414)"
      ],
      "artifacts": [
        "art-krumme-1362"
      ],
      "events": [
        {
          "date": "1362",
          "year": 1362,
          "type": "Dokument",
          "title": "Äldsta säkra exakta årtalet på svenska sidan",
          "placeId": "finnveden",
          "place": "Finnveden, Småland",
          "description": "Nils Krumme uppträder i bevarade medeltidsbrev från 1362 till 1414.",
          "artifactId": "art-krumme-1362"
        }
      ]
    },
    {
      "id": "gunhild-svensdotter",
      "name": "Gunhild Svensdotter",
      "shortName": "Gunhild",
      "initials": "GS",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1300-tal",
      "birthPlace": "Småland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "sven-bak-da",
      "motherId": null,
      "spouses": [
        "nils-krumme"
      ],
      "branch": "fm",
      "summary": "Dotter till Sven Bäk den äldre och gift med Nils Krumme i Småland. Deras son Sven Bäk (Nilsson) uppkallades efter hennes far.",
      "notes": "",
      "sources": [
        "Äldre svenska frälsesläkter"
      ],
      "events": []
    },
    {
      "id": "klaus-apellegard",
      "name": "Klaus Apellegard",
      "shortName": "Klaus Apellegard",
      "initials": "KA",
      "gender": "M",
      "birthYear": null,
      "birthDate": "sent 1300-tal",
      "birthPlace": "Småland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Medeltida frälseman under 1300-talet av släkten Apellegard, far till Botild Klausdotter (gift med Sven Bäk Nilsson) i den tidiga halländsk-smålandska adelskedjan bakom ätten Krumme.",
      "notes": "",
      "sources": [
        "Äldre svenska frälsesläkter"
      ],
      "events": []
    },
    {
      "id": "sven-bak-da",
      "name": "Sven Bäk (d.ä.)",
      "shortName": "Sven Bäk d.ä.",
      "initials": "SB",
      "gender": "M",
      "birthYear": null,
      "birthDate": "tidigt 1300-tal",
      "birthPlace": "Småland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Äldsta kända namnet i den svenska släktgrenen (generation 21). Levde i Småland under tidigt 1300-tal. Känd indirekt genom dottern Gunhild Svensdotters patronymikon och dottersonen Sven Bäk (Nilsson) i Äldre svenska frälsesläkter (utan eget daterat brev; den äldsta med exakt årtal i bevarade brev är svärsonen Nils Krumme 1362).",
      "notes": "",
      "sources": [
        "Äldre svenska frälsesläkter"
      ],
      "artifacts": [
        "art-krumme-1362"
      ],
      "events": [
        {
          "date": "tidigt 1300-tal",
          "year": 1320,
          "type": "Ursprung",
          "title": "Äldsta kända namnet i svenska grenen",
          "placeId": "finnveden",
          "place": "Småland",
          "description": "Sven Bäk d.ä. är känd genom dottern Gunhild Svensdotter (g.m. Nils Krumme, belagd från 1362)."
        }
      ]
    },
    {
      "id": "torben-nielsen-present",
      "name": "Torben Nielsen Present",
      "shortName": "Torben Present",
      "initials": "TP",
      "gender": "M",
      "birthYear": null,
      "birthDate": "sent 1400-tal",
      "birthPlace": "Vollerup, Själland, Danmark",
      "deathYear": 1512,
      "deathDate": "före 1512",
      "deathPlace": "Antvorskov, Själland",
      "fatherId": "niels-jensen-present",
      "motherId": "inger-eriksdatter-bille",
      "spouses": [
        "ellen-pallesdatter-ulfeldt"
      ],
      "branch": "fm",
      "summary": "Dansk adelsman till Vollerup på Själland, begravd i Antvorskovs kloster. Far till Inger Torbensdatter Present (belagd i domen den 18 augusti 1537).",
      "notes": "",
      "sources": [
        "Dansk dom 18 augusti 1537 (refererad hos Tjörns släktforskare)",
        "Danmarks Adels Aarbog 1909, s. 368–371"
      ],
      "events": []
    },
    {
      "id": "ellen-pallesdatter-ulfeldt",
      "name": "Ellen (Eline) Pallesdatter Ulfeldt",
      "shortName": "Ellen Ulfeldt",
      "initials": "EU",
      "photoUrl": "assets/images/ulfeldt-vapen.jpg",
      "photoFit": "contain",
      "gender": "F",
      "birthYear": null,
      "birthDate": "ca 1470",
      "birthPlace": "Mullerup / Lundsgaard, Fyn, Danmark",
      "deathYear": 1515,
      "deathDate": "efter 1515",
      "fatherId": "palle-andersen-ulfeldt",
      "motherId": "regitze-olufsdatter-godov",
      "spouses": [
        "torben-nielsen-present"
      ],
      "branch": "fm",
      "summary": "Dotter till riksrådet Palle Andersen Ulfeldt och Regitze Olufsdatter Godov. Gift tre gånger — i andra giftet med Torben Nielsen Present och mor till Inger Present.",
      "notes": "Dokumenterad i Danmarks Adels Aarbog (Ulfeldt) och Finn Holbeks adelsdatabas.",
      "sources": [
        "Danmarks Adels Aarbog (Ulfeldt)",
        "Finn Holbeks databas"
      ],
      "artifacts": [
        "art-ulfeldt-vapen"
      ],
      "events": []
    },
    {
      "id": "palle-andersen-ulfeldt",
      "name": "Palle Andersen Ulfeldt",
      "shortName": "Palle Ulfeldt",
      "initials": "PU",
      "photoUrl": "assets/images/ulfeldt-vapen.jpg",
      "photoFit": "contain",
      "gender": "M",
      "birthYear": 1436,
      "birthDate": "ca 1436",
      "birthPlace": "Fyn, Danmark",
      "deathYear": 1528,
      "deathDate": "efter 1528",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "regitze-olufsdatter-godov"
      ],
      "branch": "fm",
      "summary": "Danskt riksråd, herre till Mullerup och Lundsgaard. Tillhörde en av Danmarks mest berömda högadelsätter (Ulfeldt). Gift före 1470 med Regitze Olufsdatter Godov.",
      "notes": "",
      "sources": [
        "Danmarks Adels Aarbog (Ulfeldt)"
      ],
      "artifacts": [
        "art-ulfeldt-vapen"
      ],
      "events": []
    },
    {
      "id": "regitze-olufsdatter-godov",
      "name": "Regitze Olufsdatter Godov",
      "shortName": "Regitze Godov",
      "initials": "RG",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1400-tal",
      "birthPlace": "Lystrup / Hverringe, Danmark",
      "deathYear": 1513,
      "deathDate": "efter 1513",
      "fatherId": "oluf-pedersen-godov",
      "motherId": "elsebe-henningsdatter-grubendal",
      "spouses": [
        "palle-andersen-ulfeldt"
      ],
      "branch": "fm",
      "summary": "Arvtagerska till Lystrup och Hverringe. Gift före 1470 med riksrådet Palle Andersen Ulfeldt och mor till Ellen Pallesdatter Ulfeldt.",
      "notes": "I Danmarks Adels Aarbog (1894, s. 148–149) förs hon som dotter till Oluf Pedersen Godov och Elsebe Henningsdatter Grubendal.",
      "sources": [
        "Danmarks Adels Aarbog 1894 (Godov)",
        "Finn Holbeks databas"
      ],
      "events": []
    },
    {
      "id": "oluf-pedersen-godov",
      "name": "Oluf Pedersen Godov",
      "shortName": "Oluf Godov",
      "initials": "OG",
      "gender": "M",
      "birthYear": null,
      "birthDate": "tidigt 1400-tal",
      "birthPlace": "Lystrup / Skjørringe, Danmark",
      "deathYear": 1469,
      "deathDate": "1469",
      "fatherId": "peder-olufsen-godov",
      "motherId": "sophie-tygesdatter-basse",
      "spouses": [
        "elsebe-henningsdatter-grubendal"
      ],
      "branch": "fm",
      "summary": "Herre till Lystrup, Hødvit och Skjørringe. Son till Peder Olufsen Godov och Sophie Tygesdatter Basse. Far till Regitze Olufsdatter Godov.",
      "notes": "",
      "sources": [
        "Danmarks Adels Aarbog 1894 (Godov)"
      ],
      "events": []
    },
    {
      "id": "elsebe-henningsdatter-grubendal",
      "name": "Elsebe Henningsdatter Grubendal",
      "shortName": "Elsebe Grubendal",
      "initials": "EG",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1400-tal",
      "birthPlace": "Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "oluf-pedersen-godov"
      ],
      "branch": "fm",
      "summary": "Dansk adelsdam av den ursprungligen mecklenburgska uradelsätten Grubendal. Gift med Oluf Pedersen Godov och mor till Regitze Olufsdatter Godov i den danska högadelskedjan bakom ätterna Beck och Daa.",
      "notes": "",
      "sources": [
        "Danmarks Adels Aarbog"
      ],
      "events": []
    },
    {
      "id": "peder-olufsen-godov",
      "name": "Peder Olufsen Godov",
      "shortName": "Peder Godov",
      "initials": "PG",
      "gender": "M",
      "birthYear": 1361,
      "birthDate": "ca 1361",
      "birthPlace": "Lystrup, Själland, Danmark",
      "deathYear": 1438,
      "deathDate": "ca 1438",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "sophie-tygesdatter-basse"
      ],
      "branch": "fm",
      "summary": "Dansk adelsman av ätten Godov, herre till de rika sätesgårdarna Lystrup på Själland och Hverringe på Fyn under 1400-talet. Gift med Sophie Tygesdatter Basse (av ätten Gamle Basse) och far till Oluf Pedersen Godov.",
      "notes": "Ätten Godov förde ett vitt varghuvud i blå sköld.",
      "sources": [
        "Danmarks Adels Aarbog 1894 (Godov)"
      ],
      "events": [
        {
          "date": "1400-tal",
          "year": 1430,
          "type": "Egendom",
          "title": "Herre till Lystrup och Hverringe",
          "placeId": "snedinge",
          "place": "Lystrup & Hverringe, Danmark",
          "description": "Sätesgårdsägare på både Själland (Lystrup) och Fyn (Hverringe)."
        }
      ]
    },
    {
      "id": "sophie-tygesdatter-basse",
      "name": "Sophie Tygesdatter Basse",
      "shortName": "Sophie Basse",
      "initials": "SB",
      "gender": "F",
      "birthYear": null,
      "birthDate": "sent 1300-tal",
      "birthPlace": "Tybjerg / Hverringe, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "tyge-steensen-basse",
      "motherId": "cecilie-jensdatter-grubbe",
      "spouses": [
        "peder-olufsen-godov"
      ],
      "branch": "fm",
      "summary": "Dotter till riddaren Tyge Steensen Basse och Cecilie Jensdatter Grubbe. Gift med Peder Olufsen Godov.",
      "notes": "",
      "sources": [
        "Danmarks Adels Aarbog 1886 (Basse)"
      ],
      "events": []
    },
    {
      "id": "tyge-steensen-basse",
      "name": "Tyge Steensen Basse (den gamle)",
      "shortName": "Tyge Basse",
      "initials": "TB",
      "gender": "M",
      "birthYear": null,
      "birthDate": "belagd 1397–1408",
      "birthPlace": "Tybjerg, Själland, Danmark",
      "deathYear": null,
      "deathDate": "efter 1408",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "cecilie-jensdatter-grubbe"
      ],
      "branch": "fm",
      "summary": "Dansk riddare till Tybjerg, Hverringe och Nielstrup. Gift omkring 1403 med Cecilie Jensdatter Grubbe.",
      "notes": "",
      "sources": [
        "Danmarks Adels Aarbog 1886 (Basse)"
      ],
      "events": []
    },
    {
      "id": "cecilie-jensdatter-grubbe",
      "name": "Cecilie Jensdatter Grubbe",
      "shortName": "Cecilie Grubbe",
      "initials": "CG",
      "photoUrl": "assets/images/grubbe-vapen.jpg",
      "photoFit": "contain",
      "gender": "F",
      "birthYear": 1365,
      "birthDate": "ca 1365",
      "birthPlace": "Gunderslevholm, Själland, Danmark",
      "deathYear": 1412,
      "deathDate": "efter 1412",
      "fatherId": "jens-johannesen-grubbe",
      "motherId": null,
      "spouses": [
        "tyge-steensen-basse"
      ],
      "branch": "fm",
      "summary": "Till Gunderslevholm på Själland. Gift 1:a med Henneke Grubendal och 2:a ca 1403 med riddaren Tyge Steensen Basse. Äldre litteratur (bl.a. Danmarks Adels Aarbog) har föreslagit att hennes mor var en dotter till Peder Ludvigsen von Eberstein, men den kopplingen saknar säkra primärbelägg och har därför avförts ur trädet.",
      "notes": "Avfört sidospår: Den äldre hypotesen om att Cecilies mor var en N.N. Pedersdatter von Eberstein (och via Everstein vidare till Henrik IV/Karl den store) har prövats och rensats bort ur trädet eftersom den vilar på obevisade mellanled (~5 %). Din väl underbyggda kungalinje (~97 %) går i stället via Inger Presents far (Present → Bille → Galen → Skarsholm → Valdemar II Sejr).",
      "sources": [
        "Danmarks Adels Aarbog 1895 (Grubbe)",
        "Danmarks Adels Aarbog 1892 (Eberstein)"
      ],
      "artifacts": [
        "art-grubbe-vapen"
      ],
      "events": []
    },
    {
      "id": "jens-johannesen-grubbe",
      "name": "Jens Johannesen Grubbe",
      "shortName": "Jens Grubbe",
      "initials": "JG",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1300-tal",
      "birthPlace": "Gunderslevholm, Själland, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "johannes-mogensen-grubbe",
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Själländsk uradelsman av ätten Grubbe på sätesgården Gunderslevholm under 1300-talet. Son till landsdomaren Johannes Mogensen Grubbe (d. 1345) och far till Cecilie Jensdatter Grubbe.",
      "notes": "",
      "sources": [
        "Danmarks Adels Aarbog 1895 (Grubbe)"
      ],
      "events": []
    },
    {
      "id": "jaroslav-den-vise",
      "name": "Jaroslav den vise (Storfurste av Kiev)",
      "shortName": "Jaroslav den vise",
      "initials": "JV",
      "photoUrl": "assets/images/jaroslav-sigill.jpg",
      "photoFit": "contain",
      "gender": "M",
      "birthYear": 978,
      "birthDate": "ca 978",
      "birthPlace": "Kievriket",
      "deathYear": 1054,
      "deathDate": "20 februari 1054",
      "deathPlace": "Kiev (Sofiakatedralen)",
      "fatherId": "vladimir-den-store",
      "motherId": null,
      "spouses": [
        "ingegerd-olofsdotter"
      ],
      "branch": "fm",
      "summary": "Kievrikets mest berömde härskare (storfurste av Novgorod och Kiev 1019–1054) som lät uppföra Sofiakatedralen i Kiev och gifte sig 1019 med svenska prinsessan Ingegerd Olofsdotter.",
      "notes": "",
      "sources": [
        "Nestorskrönikan",
        "Sofiakatedralen i Kiev"
      ],
      "artifacts": [
        "art-jaroslav-ingegerd-fresk"
      ],
      "events": [
        {
          "date": "1019",
          "year": 1019,
          "type": "Vigsel",
          "title": "Gift med svenska prinsessan Ingegerd",
          "placeId": "kiev",
          "place": "Novgorod / Kiev",
          "description": "Slöt en strategisk allians med kung Olof Skötkonung och gifte sig med hans dotter Ingegerd Olofsdotter.",
          "artifactId": "art-jaroslav-ingegerd-fresk"
        }
      ]
    },
    {
      "id": "ingegerd-olofsdotter",
      "name": "Ingegerd Olofsdotter (S:ta Anna av Novgorod)",
      "shortName": "Ingegerd (S:ta Anna)",
      "initials": "IO",
      "photoUrl": "assets/images/jaroslav-ingegerd-fresk.jpg",
      "photoFit": "cover",
      "gender": "F",
      "birthYear": 1001,
      "birthDate": "1001",
      "birthPlace": "Sigtuna, Sverige",
      "deathYear": 1050,
      "deathDate": "10 februari 1050",
      "deathPlace": "Novgorod",
      "fatherId": "olof-skotkonung",
      "motherId": null,
      "spouses": [
        "jaroslav-den-vise"
      ],
      "branch": "fm",
      "summary": "Svensk kungadotter (dotter till Olof Skötkonung och drottning Estrid). Gifte sig 1019 med Jaroslav den vise, tog namnet Irina (och som nunna Anna) och vördas som helgon i den ortodoxa kyrkan. Mor till bl.a. Izjaslav I och drottning Anna av Frankrike.",
      "notes": "",
      "sources": [
        "Snorre Sturlassons Heimskringla",
        "Nestorskrönikan"
      ],
      "artifacts": [
        "art-jaroslav-ingegerd-fresk",
        "art-olof-skotkonung-mynt"
      ],
      "events": []
    },
    {
      "id": "olof-skotkonung",
      "name": "Olof Skötkonung (Sveriges förste kristne kung)",
      "shortName": "Olof Skötkonung",
      "initials": "OS",
      "photoUrl": "assets/images/olof-skotkonung-mynt.jpg",
      "photoFit": "contain",
      "gender": "M",
      "birthYear": 980,
      "birthDate": "ca 980",
      "birthPlace": "Sverige",
      "deathYear": 1022,
      "deathDate": "ca 1022",
      "deathPlace": "Sverige",
      "fatherId": "erik-segersall",
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Sveriges förste kristne kung (regerade ca 995–1022) och den som lät prägla Sveriges allra första mynt i Sigtuna med texten \"OLFA REX\". Son till Erik Segersäll och far till prinsessan Ingegerd Olofsdotter. Anfader (ca 90 %, egen bedömning) 33 generationer bakåt via Valdemar II Sejr → Valdemar I → Ingeborg av Kiev → Mstislav I → Vladimir Monomach → Vsevolod I → Jaroslav den vise & Ingegerd Olofsdotter!",
      "notes": "Anfader (ca 90 %, egen bedömning) via huvudvägen genom Valdemar II Sejr och Ingeborg av Kiev. Bygger i de medeltida leden på uppslagsverk (ej lästa i original).",
      "sources": [
        "Adam av Bremen",
        "Sigtunas silvermynt (ca 995)",
        "Heimskringla"
      ],
      "artifacts": [
        "art-olof-skotkonung-mynt"
      ],
      "events": [
        {
          "date": "ca 995",
          "year": 995,
          "type": "Myntning",
          "title": "Sveriges första mynt slås i Sigtuna",
          "placeId": "sigtuna",
          "place": "Sigtuna, Uppland",
          "description": "Olof Skötkonung låter engelska myntmästare prägla de första svenska silverpenningarna i Sigtuna.",
          "artifactId": "art-olof-skotkonung-mynt"
        }
      ]
    },
    {
      "id": "erik-segersall",
      "name": "Erik Segersäll (Kung av Sverige)",
      "shortName": "Erik Segersäll",
      "initials": "ES",
      "gender": "M",
      "birthYear": 945,
      "birthDate": "ca 945",
      "birthPlace": "Sverige",
      "deathYear": 995,
      "deathDate": "ca 995",
      "deathPlace": "Gamla Uppsala",
      "fatherId": null,
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Den förste historiskt belagde svenske kungen (regerade ca 970–995), känd för segern vid Fyrisvallarna. Far till Olof Skötkonung.",
      "notes": "Generation 34 — anfader (ca 90 %, egen bedömning) via Valdemar II Sejr, Ingeborg av Kiev, Jaroslav den vise & Ingegerd och Olof Skötkonung.",
      "sources": [
        "Adam av Bremen",
        "Runstenar & isländska källor"
      ],
      "artifacts": [
        "art-olof-skotkonung-mynt"
      ],
      "events": []
    },
    {
      "id": "boleslaw-iii-polen",
      "name": "Bolesław III Snedmynt (Hertig av Polen)",
      "shortName": "Bolesław III",
      "initials": "BIII",
      "gender": "M",
      "birthYear": 1086,
      "birthDate": "20 augusti 1086",
      "birthPlace": "Polen",
      "deathYear": 1138,
      "deathDate": "28 oktober 1138",
      "fatherId": "wladyslaw-i-herman",
      "motherId": "judit-av-bohmen",
      "spouses": [],
      "branch": "fm",
      "summary": "Hertig av Polen 1107–1138. Enade riket, erövrade Pommern och utfärdade 1138 års berömda testamente som delade Polen mellan hans söner (med Władysław II som storhertig).",
      "notes": "",
      "sources": [
        "Piast-dynastins kungalängd"
      ],
      "events": [],
      "photoUrl": "assets/images/boleslaw-iii-bulla.jpg",
      "photoFit": "contain"
    },
    {
      "id": "wladyslaw-i-herman",
      "name": "Władysław I Herman (Hertig av Polen)",
      "shortName": "Władysław I",
      "initials": "WI",
      "gender": "M",
      "birthYear": 1043,
      "birthDate": "ca 1043",
      "birthPlace": "Polen",
      "deathYear": 1102,
      "deathDate": "4 juni 1102",
      "fatherId": "kasimir-i-polen",
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Hertig av Polen 1079–1102 av den polska kungaätten Piast, son till Kasimir I Förnyaren och yngre bror till kung Bolesław II. Gift med Judit av Böhmen (dotter till kung Vratislav II) och far till Bolesław III Snedmynt — länken som förenar den polska linjen med både Böhmen och den troliga karolingiska grenen.",
      "notes": "",
      "sources": [
        "Piast-dynastins kungalängd"
      ],
      "events": [
        {
          "date": "1079–1102",
          "year": 1079,
          "type": "Ämbete",
          "title": "Hertig av Polen (Piast-ätten)",
          "placeId": "krakow",
          "place": "Płock & Kraków, Polen",
          "description": "Styrde Polen som hertig 1079–1102 och flyttade rikets faktiska maktcentrum till Płock i Masovien."
        }
      ],
      "photoUrl": "assets/images/wladyslaw-i-denar.jpg",
      "photoFit": "contain"
    },
    {
      "id": "kasimir-i-polen",
      "name": "Kasimir I Förnyaren (Hertig av Polen)",
      "shortName": "Kasimir I",
      "initials": "KI",
      "gender": "M",
      "birthYear": 1016,
      "birthDate": "25 juli 1016",
      "birthPlace": "Kraków, Polen",
      "deathYear": 1058,
      "deathDate": "28 november 1058",
      "fatherId": "mieszko-ii-polen",
      "motherId": "richeza-av-lothringen",
      "spouses": [],
      "branch": "fm",
      "summary": "Hertig av Polen 1039–1058 som återuppbyggde riket efter 1030-talets kris och gjorde Kraków till huvudstad. Son till kung Mieszko II Lambert.",
      "notes": "",
      "sources": [
        "Piast-dynastins kungalängd"
      ],
      "events": []
    },
    {
      "id": "mieszko-ii-polen",
      "name": "Mieszko II Lambert (Kung av Polen)",
      "shortName": "Kung Mieszko II",
      "initials": "MII",
      "gender": "M",
      "birthYear": 990,
      "birthDate": "990",
      "birthPlace": "Polen",
      "deathYear": 1034,
      "deathDate": "10 maj 1034",
      "fatherId": "boleslaw-i-polen",
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Kung av Polen (krönt juldagen 1025). Son till Polens förste krönte kung Bolesław I den tappre och gift med Richeza av Lothringen (dotterdotter till kejsar Otto II).",
      "notes": "",
      "sources": [
        "Piast-dynastins kungalängd"
      ],
      "events": [],
      "photoUrl": "assets/images/mieszko-ii-1027.jpg",
      "photoFit": "cover"
    },
    {
      "id": "boleslaw-i-polen",
      "name": "Bolesław I den tappre (Polens förste kung)",
      "shortName": "Kung Bolesław I",
      "initials": "BI",
      "photoUrl": "assets/images/boleslaw-i.jpg",
      "photoFit": "cover",
      "gender": "M",
      "birthYear": 967,
      "birthDate": "967",
      "birthPlace": "Poznań, Polen",
      "deathYear": 1025,
      "deathDate": "17 juni 1025",
      "deathPlace": "Polen",
      "fatherId": "mieszko-i-polen",
      "motherId": "dobrawa-av-bohmen",
      "spouses": [],
      "branch": "fm",
      "summary": "Polens allra förste krönte kung (krönt påsken 1025)! Son till riksgrundaren Mieszko I. En av 1000-talets mest kända härskare i Centraleuropa — anfader (ca 90–95 %, egen bedömning) 33 generationer bakåt via Valdemar II Sejr, Sofia av Minsk och drottning Richeza av Polen!",
      "notes": "Anfader (ca 90–95 %, egen bedömning) via huvudvägen Valdemar II Sejr → Sofia av Minsk → Richeza av Polen (drottning av Sverige) → Bolesław III → Władysław I → Kasimir I → Mieszko II.",
      "sources": [
        "Piast-dynastins kungalängd",
        "Hans Dobbertin 1957 (sekundärreferens – ej kontrollerad i original)",
        "Schwennicke: Europäische Stammtafeln XVII (sekundärreferens – ej kontrollerad i original)"
      ],
      "artifacts": [
        "art-boleslaw-i"
      ],
      "events": [
        {
          "date": "1025",
          "year": 1025,
          "type": "Kröning",
          "title": "Kröns till Polens förste kung",
          "placeId": "krakow",
          "place": "Gniezno / Polen",
          "description": "Bolesław I Chrobry (den tappre) kröns till Polens förste kung kort före sin död i juni 1025.",
          "artifactId": "art-boleslaw-i"
        }
      ]
    },
    {
      "id": "mieszko-i-polen",
      "name": "Mieszko I (Polens grundare)",
      "shortName": "Mieszko I",
      "initials": "MI",
      "gender": "M",
      "birthYear": 935,
      "birthDate": "ca 935",
      "birthPlace": "Storpolen",
      "deathYear": 992,
      "deathDate": "25 maj 992",
      "fatherId": null,
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Den förste historiskt kände härskaren över Polen (hertig ca 960–992) som lät döpa sig år 966 och lade grunden till den polska staten. Far till kung Bolesław I den tappre.",
      "notes": "Generation 34 — anfader (ca 90–95 %, egen bedömning) via Valdemar II Sejr → Sofia av Minsk → Richeza av Polen (drottning av Sverige) → Bolesław III → Władysław I → Kasimir I → Mieszko II → Bolesław I.",
      "sources": [
        "Piast-dynastins kungalängd"
      ],
      "artifacts": [
        "art-boleslaw-i"
      ],
      "events": []
    },
    {
      "id": "myth-jens-maneskjold",
      "name": "Jens Henrichsson-Måneskjöld (Släktmyt)",
      "shortName": "Jens (myt)",
      "initials": "JM",
      "gender": "M",
      "birthYear": 1471,
      "birthDate": "ca 1470–1473 (obekräftad)",
      "birthPlace": "Rise, Halland (påstått)",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "myth-henrik-maneskjold",
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "isMyth": true,
      "mythLinkChildId": "knud-jensen-jude",
      "summary": "OBEKÄFTAD SLÄKTMYT (Pärmens led 2): Påstås ha varit landsdomare och härförare på herresätet Rise och gift med Ingeborg Svensdotter Orre från Orreholm i Norge (i sin tur påstådd ättling till Harald Hårfager). Nämns först på 1700-talet och saknar samtida belägg.",
      "notes": "Bygger på Magda Måneskjölds bok Våra vikingaförfäder (1959). Bevaras här som viktig släkttradition men tydligt åtskild från källbelagda led.",
      "sources": [
        "Släktpärmens förord (ej källbelagd)",
        "Magda Måneskjöld: Våra vikingaförfäder (1959)"
      ],
      "events": []
    },
    {
      "id": "myth-henrik-maneskjold",
      "name": "Henrik Måneskjöld (Släktmyt)",
      "shortName": "Henrik (myt)",
      "initials": "HM",
      "gender": "M",
      "birthYear": 1445,
      "birthDate": "mitten av 1400-talet (obekräftad)",
      "birthPlace": "Halland (påstått)",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "isMyth": true,
      "summary": "OBEKÄFTAD SLÄKTMYT (Pärmens led 1): Gift enligt traditionen med Kjerstin Jensdotter-Ribbing. Pärmens inledning kopplar honom felaktigt vidare till Magnus Minnesköld (Birger Jarls far) genom namnförväxlingen Minnesköld / Månesköld.",
      "notes": "Påstådd äldre kedja i pärmen: Folke den tjocke → Bengt Snivels → Magnus Minnesköld (Birger Jarls far) → ... → Knut Månesköld. Modern forskning avfärdar denna koppling helt.",
      "sources": [
        "Släktpärmens förord (ej källbelagd)"
      ],
      "events": []
    },
    {
      "id": "henrik-eriksson-stusnas",
      "name": "Henrik Eriksson",
      "shortName": "Henrik Eriksson",
      "initials": "HE",
      "gender": "M",
      "birthYear": 1792,
      "birthDate": "14 december 1792",
      "birthPlace": "Lill-Finnhova, Dragsfjärd, Finland",
      "deathYear": 1860,
      "deathDate": "15 september 1860",
      "deathPlace": "Stusnäs, Dragsfjärd, Finland",
      "fatherId": "erik-johansson-finnhova",
      "motherId": "anna-johansdotter-genbole",
      "spouses": [
        "lovisa-danielsdotter"
      ],
      "branch": "mm",
      "summary": "Sjöman och före detta landbonde på Stusnäs i Dragsfjärd. Gifte sig som 51-årig änkling på skottdagen den 29 februari 1844 med den 26 år yngre bonddottern Lovisa Danielsdotter — och var hela 61 år gammal när sonen Samuel föddes 1854. Avled i nervfeber 1860.",
      "notes": "Född i Lill-Finnhova (Lill-Sinhofva), döpt 16 dec 1792. Begravd 24 sep 1860 i Dragsfjärd vid 67 år, 9 månader och 1 dags ålder. Barn i hushållet på Stusnäs: Erica Charlotta (1837, från 1:a giftet), Berndt (1845), Magnus (1847), Alexander (1849), Samuel (1854) och Edla Lovisa (1859).",
      "sources": [
        "Dragsfjärd Syntyneet 1783–1819 (SSHY JK626, Kuva 52, s. 103)",
        "Dragsfjärd Vihityt 1820–1855 (SSHY JK626, Kuva 20, s. 35)",
        "Dragsfjärd Kuolleet 1856–1885 (SSHY JK627, Kuva 16, nr 54)"
      ],
      "artifacts": [
        "art-dragsfjard-kyrka"
      ],
      "events": [
        {
          "date": "14 dec 1792",
          "year": 1792,
          "type": "Födelse",
          "title": "Född i Lill-Finnhova, Dragsfjärd",
          "placeId": "dragsfjard",
          "place": "Lill-Finnhova, Dragsfjärd",
          "description": "Son till bonden Erik Johansson och Anna Johansdotter."
        },
        {
          "date": "29 feb 1844",
          "year": 1844,
          "type": "Vigsel",
          "title": "Skottdagsvigsel med Lovisa Danielsdotter",
          "placeId": "dragsfjard",
          "place": "Dragsfjärds kyrka",
          "description": "Bondeänklingen Henrik Eriksson gifte om sig med bonddottern Lovisa Danielsdotter på Stusnäs.",
          "artifactId": "art-dragsfjard-kyrka"
        },
        {
          "date": "15 sep 1860",
          "year": 1860,
          "type": "Död",
          "title": "Avled i nervfeber på Stusnäs",
          "placeId": "dragsfjard",
          "place": "Stusnäs, Dragsfjärd",
          "description": "Noterad i dödboken som 'Sjöman, f. d. Landb. från Stusnäs, Gift', 67 år gammal."
        }
      ]
    },
    {
      "id": "lovisa-danielsdotter",
      "name": "Lovisa Danielsdotter",
      "shortName": "Lovisa",
      "initials": "LD",
      "gender": "F",
      "birthYear": 1818,
      "birthDate": "21 februari 1818",
      "birthPlace": "Björkboda Nybondas, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "daniel-mattsson-bjorkboda",
      "motherId": "lisa-johansdotter-bjorkboda",
      "spouses": [
        "henrik-eriksson-stusnas"
      ],
      "branch": "mm",
      "summary": "Bonddotter från Björkboda Nybondas i Dragsfjärd som på skottdagen den 29 februari 1844 gifte sig med sjömannen Henrik Eriksson på Stusnäs. Mor till Samuel Henriksson (f. 1854) och fyra helsyskon.",
      "notes": "Källnotis: I dopboken 1818 råkade prästen skriva faderns patronymikon som 'Daniel Johansson', men både husförhörslängderna i Björkboda Nybondas och faderns egen födelsenotis 1780 visar att han hette Daniel Mattsson.",
      "sources": [
        "Dragsfjärd Syntyneet 1783–1819 (SSHY JK626, Kuva 174, s. 349)",
        "Dragsfjärd Vihityt 1820–1855 (SSHY JK626, Kuva 20)",
        "Dragsfjärd Rippikirja 1854–1860 (Stusnäs, s. 226)"
      ],
      "artifacts": [
        "art-dragsfjard-kyrka"
      ],
      "events": [
        {
          "date": "21 feb 1818",
          "year": 1818,
          "type": "Födelse",
          "title": "Född i Björkboda Nybondas",
          "placeId": "dragsfjard",
          "place": "Björkboda Nybondas, Dragsfjärd",
          "description": "Född 21 februari och döpt 22 februari; modern Lisa Johansdotter var 44 år gammal."
        },
        {
          "date": "29 feb 1844",
          "year": 1844,
          "type": "Vigsel",
          "title": "Vigsel med Henrik Eriksson",
          "placeId": "dragsfjard",
          "place": "Dragsfjärds kyrka",
          "description": "Vigdes i Dragsfjärd med änklingen Henrik Eriksson på Stusnäs.",
          "artifactId": "art-dragsfjard-kyrka"
        }
      ]
    },
    {
      "id": "johan-johansson-tynglax",
      "name": "Johan Johansson",
      "shortName": "Johan Johansson",
      "initials": "JJ",
      "gender": "M",
      "birthYear": 1837,
      "birthDate": "4 april 1837",
      "birthPlace": "Tynglax Westergård, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "johan-abrahamsson-tynglax",
      "motherId": "anna-andersdotter-hitis",
      "spouses": [
        "edla-gustava-fagerstrom"
      ],
      "branch": "mm",
      "summary": "Landbondeson från Tynglax Westergård i Dragsfjärd, där släkten på mödernet kan följas tillbaka till 1730-talet. Gifte sig vid midsommartid 1858 i Västanfjärds gamla träkyrka med torpardottern Edla Gustava Fagerström från ön Norra Mågsholm.",
      "notes": "Född 4 april 1837 (husförhörslängden skriver 7 april), döpt 6 april 1837 i Dragsfjärd. Far till bl.a. Andrietta Maria Johansdotter (1858–1924).",
      "sources": [
        "Dragsfjärd Syntyneet 1820–1855 (SSHY JK626, Kuva 129, s. 214)",
        "Västanfjärd Vihityt 1820–1864 (SSHY JK633, Kuva 147, s. 291)",
        "Dragsfjärd Rippikirja 1854–1860 (Tynglax Westergård, s. 148)"
      ],
      "artifacts": [
        "art-dragsfjard-kyrka",
        "art-vastanfjard-kyrka"
      ],
      "events": [
        {
          "date": "4 apr 1837",
          "year": 1837,
          "type": "Födelse",
          "title": "Född i Tynglax Westergård",
          "placeId": "dragsfjard",
          "place": "Tynglax Westergård, Dragsfjärd",
          "description": "Son till landbonden Johan Abrahamsson och Anna Andersdotter (28 år)."
        },
        {
          "date": "20 jun 1858",
          "year": 1858,
          "type": "Vigsel",
          "title": "Vigsel i Västanfjärd",
          "placeId": "vastanfjard",
          "place": "Västanfjärds gamla kyrka",
          "description": "Gifte sig med torpardottern Edla Gustava Fagerström från Norra Mågsholm.",
          "artifactId": "art-vastanfjard-kyrka"
        }
      ]
    },
    {
      "id": "edla-gustava-fagerstrom",
      "name": "Edla Gustava Fagerström",
      "shortName": "Edla Gustava",
      "initials": "EF",
      "gender": "F",
      "birthYear": 1832,
      "birthDate": "19 oktober 1832",
      "birthPlace": "Norra Mågsholm, Västanfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "isak-fagerstrom",
      "motherId": "eva-eriksdotter-bolax",
      "spouses": [
        "johan-johansson-tynglax"
      ],
      "branch": "mm",
      "summary": "Torpardotter uppvuxen på skärgårdsön Norra Mågsholm i Västanfjärd — hennes föräldrar hade bara sex år tidigare flyttat in från ytterskärgården i Hitis och Bolax. Gift 1858 med Johan Johansson i Tynglax och mor till Andrietta Maria.",
      "notes": "Född 19 oktober 1832 (husförhörslängden anger även 20/10) på Norra Mågsholm i Västanfjärd.",
      "sources": [
        "Västanfjärd Syntyneet 1820–1864 (SSHY JK633, Kuva 29, nr 25)",
        "Västanfjärd Vihityt 1820–1864 (SSHY JK633, Kuva 147)",
        "Västanfjärd Rippikirja 1851–1857 (Norra Mågsholmen, Kuva 59)"
      ],
      "artifacts": [
        "art-vastanfjard-kyrka"
      ],
      "events": [
        {
          "date": "19 okt 1832",
          "year": 1832,
          "type": "Födelse",
          "title": "Född på Norra Mågsholm",
          "placeId": "vastanfjard",
          "place": "Norra Mågsholm, Västanfjärd",
          "description": "Dotter till torparen Isak Henriksson Fagerström och Eva Eriksdotter."
        },
        {
          "date": "20 jun 1858",
          "year": 1858,
          "type": "Vigsel",
          "title": "Vigsel med Johan Johansson",
          "placeId": "vastanfjard",
          "place": "Västanfjärds gamla kyrka",
          "description": "Flyttade efter vigseln till Tynglax Westergård i Dragsfjärd.",
          "artifactId": "art-vastanfjard-kyrka"
        }
      ]
    },
    {
      "id": "erik-johansson-finnhova",
      "name": "Erik Johansson",
      "shortName": "Erik Johansson",
      "initials": "EJ",
      "gender": "M",
      "birthYear": 1757,
      "birthDate": "25 mars 1757",
      "birthPlace": "Kimito, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "johan-gabrielsson-kimito",
      "motherId": "lisa-andersdotter-kimito",
      "spouses": [
        "anna-johansdotter-genbole"
      ],
      "branch": "mm",
      "summary": "Bonde i Lill-Finnhova, Dragsfjärd. Föddes i moderförsamlingen Kimito 1757 men flyttade som barn med föräldrarna till Lill-Finnhova före 1761. Far till sjömannen Henrik Eriksson.",
      "notes": "Döpt 27 mars 1757 i Kimito. I husförhörslängderna för Lill-Finnhova 1791–1822 bor även hans åldriga mor, änkan Lisa Andersdotter (f. 1730), i hushållet.",
      "sources": [
        "Kemiö Syntyneet 1747–1766 (SSHY JK609, Kuva 81)",
        "Dragsfjärd Rippikirjat 1791–1822 (Lill-Finnhova, JK624)"
      ],
      "events": [
        {
          "date": "25 mar 1757",
          "year": 1757,
          "type": "Födelse",
          "title": "Född i Kimito",
          "placeId": "kimito",
          "place": "Kimito, Finland",
          "description": "Son till bonden Johan Gabrielsson och Lisa Andersdotter."
        }
      ]
    },
    {
      "id": "anna-johansdotter-genbole",
      "name": "Anna Johansdotter (Genböle)",
      "shortName": "Anna Johansdotter",
      "initials": "AJ",
      "gender": "F",
      "birthYear": 1761,
      "birthDate": "18 september 1761",
      "birthPlace": "Genböle, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "johan-ersson-genbole",
      "motherId": "anna-johansdotter-genbole-mor",
      "spouses": [
        "erik-johansson-finnhova"
      ],
      "branch": "mm",
      "summary": "Född i Genböle i Dragsfjärd (anges som Björkboda i senare husförhör) och gift med bonden Erik Johansson i Lill-Finnhova. Mor till Henrik Eriksson (1792–1860).",
      "notes": "Döpt 20 september 1761 i Dragsfjärd.",
      "sources": [
        "Dragsfjärd Syntyneet 1730–1782 (SSHY JK626, Kuva 69)",
        "Dragsfjärd Rippikirjat 1791–1822 (Lill-Finnhova)"
      ],
      "events": [
        {
          "date": "18 sep 1761",
          "year": 1761,
          "type": "Födelse",
          "title": "Född i Genböle, Dragsfjärd",
          "placeId": "dragsfjard",
          "place": "Genböle, Dragsfjärd",
          "description": "Dotter till bondedrängen Johan Ersson och Anna Johansdotter."
        }
      ]
    },
    {
      "id": "daniel-mattsson-bjorkboda",
      "name": "Daniel Mattsson",
      "shortName": "Daniel Mattsson",
      "initials": "DM",
      "gender": "M",
      "birthYear": 1780,
      "birthDate": "6 februari 1780",
      "birthPlace": "Björkboda Nybondas, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "matts-johansson-frisk",
      "motherId": "lisa-johansdotter-nybondas",
      "spouses": [
        "lisa-johansdotter-bjorkboda"
      ],
      "branch": "mm",
      "summary": "Landbonde i Björkboda Nybondas i Dragsfjärd, gift med Lisa Johansdotter från Västanfjärd och far till Lovisa Danielsdotter (f. 1818).",
      "notes": "Född 6 februari (husförhör skriver 5/6 feb) och döpt 7 februari 1780 i Dragsfjärd som son till 'Dräng: Matths Frisk' (Matts Johansson) och Lisa Johansdotter.",
      "sources": [
        "Dragsfjärd Syntyneet 1730–1782 (SSHY JK626, Kuva 124)",
        "Dragsfjärd Rippikirjat 1803–1822 (Björkboda Nybondas, Kuva 18 & 37)"
      ],
      "events": [
        {
          "date": "6 feb 1780",
          "year": 1780,
          "type": "Födelse",
          "title": "Född i Björkboda Nybondas",
          "placeId": "dragsfjard",
          "place": "Björkboda Nybondas, Dragsfjärd",
          "description": "Son till Matts Johansson (Frisk) och Lisa Johansdotter."
        }
      ]
    },
    {
      "id": "lisa-johansdotter-bjorkboda",
      "name": "Lisa Johansdotter (Björkboda)",
      "shortName": "Lisa Johansdotter",
      "initials": "LJ",
      "gender": "F",
      "birthYear": 1779,
      "birthDate": "11 mars 1779 (även skriven 3/5 1779)",
      "birthPlace": "Västanfjärd, Kimitoön, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "daniel-mattsson-bjorkboda"
      ],
      "branch": "mm",
      "summary": "Född i Västanfjärd 1774, gift med landbonden Daniel Mattsson i Björkboda Nybondas i Dragsfjärd. Födde dottern Lovisa vid 44 års ålder 1818.",
      "notes": "Rättelse från originalhusförhörslängderna i Dragsfjärd (Björkboda Nybondas): alla tre böcker (1803–1811 JK624 Kuva 37, 1812–1822 JK624 Kuva 18 och 1832–1845 JK625 Kuva 88) ger konsekvent födelseåret 1779 (inte 1774!), födelseort Västanfjärd, inflyttad till Björkboda Nybondas 1807 (nr 23/25) och avliden mellan 1832 och 1845. Hennes dopnotis har ännu inte hittats i Kemiö/Västanfjärd 1779.",
      "sources": [
        "Dragsfjärd Rippikirjat 1803–1822 (Björkboda Nybondas, Kuva 18 & 37)",
        "SSHY: Dragsfjärd Rippikirja 1803–1811 (JK624, Kuva 37), 1812–1822 (JK624, Kuva 18) & 1832–1845 (JK625, Kuva 88)"
      ],
      "events": [
        {
          "date": "11 mar 1774",
          "year": 1774,
          "type": "Födelse",
          "title": "Född i Västanfjärd",
          "placeId": "vastanfjard",
          "place": "Västanfjärd, Kimitoön",
          "description": "Blev senare hustru på Björkboda Nybondas i grannsocknen Dragsfjärd."
        }
      ]
    },
    {
      "id": "johan-abrahamsson-tynglax",
      "name": "Johan Abrahamsson",
      "shortName": "Johan Abrahamsson",
      "initials": "JA",
      "gender": "M",
      "birthYear": 1807,
      "birthDate": "11 december 1807",
      "birthPlace": "Tynglax Westergård, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "abraham-abrahamsson-nagu",
      "motherId": "lisa-johansdotter-tynglax",
      "spouses": [
        "anna-andersdotter-hitis"
      ],
      "branch": "mm",
      "summary": "Landbonde på Tynglax Westergård i Dragsfjärd. Son till en inflyttad måg från Nagu och en dotter ur den gamla Tynglax-släkten. Far till Johan Johansson (f. 1837).",
      "notes": "Född 11 december 1807 (senare rippikirja skriver 18/12) och döpt 13 december i Dragsfjärd.",
      "sources": [
        "Dragsfjärd Syntyneet 1783–1819 (SSHY JK626, Kuva 104, s. 207)",
        "Dragsfjärd Rippikirja 1854–1860 (Tynglax Westergård, s. 148)"
      ],
      "events": [
        {
          "date": "11 dec 1807",
          "year": 1807,
          "type": "Födelse",
          "title": "Född i Tynglax Westergård",
          "placeId": "dragsfjard",
          "place": "Tynglax Westergård, Dragsfjärd",
          "description": "Son till bondemågen Abraham Abrahamsson (från Nagu) och Lisa Johansdotter."
        }
      ]
    },
    {
      "id": "anna-andersdotter-hitis",
      "name": "Anna Andersdotter (Tynglax)",
      "shortName": "Anna Andersdotter",
      "initials": "AA",
      "gender": "F",
      "birthYear": 1809,
      "birthDate": "12 maj 1809",
      "birthPlace": "Vänoxa Mellangård, Hitis, Åbolands skärgård, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "anders-hindsson-venoxa",
      "motherId": "anna-svensdotter-venoxa",
      "spouses": [
        "johan-abrahamsson-tynglax"
      ],
      "branch": "mm",
      "summary": "Generation 7 på mormor Eiras sida — nu 100 % spårad till skärgårdsön Vänoxa i Hitis! Född 12 maj och döpt 14 maj 1809 på Vänoxa Mellangård som dotter till bonden Anders Hindsson (f. 3 dec 1769) och Anna Svensdotter. Flyttade 1831 från Hitis till Tynglax Westergård i Dragsfjärd och gifte sig med bondsonen Johan Abrahamsson. (Tidigare angivet datum '1 mars 1809' visade sig vara en prästfelskrivning i Dragsfjärds senare husförhörslängd — inflyttningslängden 1831 och Hitis födelsebok bevisar exakt 12 maj 1809!)",
      "notes": "Källnotis: Dragsfjärds rippikirja 1854–1860 anger 1 mars 1809 i Hitis, men någon födelsenotis på exakt detta datum återfanns inte i Hitis dopbok (möjligen född i grannförsamling eller annat datum 1808–1809).",
      "sources": [
        "Dragsfjärd Rippikirja 1854–1860 (Tynglax Westergård, s. 148)",
        "SSHY: Hitis Syntyneet 1788–1833 (JK723), Kuva 111 (1809 nr 3: Wenoxa Mellangård, f. 12 maj, döpt 14 maj 1809)",
        "SSHY: Hitis Rippikirja 1815–1825 (JK722), Kuva 28 & 1826–1840 (Kuva 26: flyttar till Dragsfjärd 1831)",
        "SSHY: Dragsfjärd Muuttaneet 1803–1862 (JK627), Kuva 59 (1831 nr 15: inflyttad från Hitis, f. 12/5 1809)"
      ],
      "events": [
        {
          "date": "1 mar 1809",
          "year": 1809,
          "type": "Födelse",
          "title": "Född (uppgivet Hitis)",
          "placeId": "hitis",
          "place": "Hitis, Åbolands skärgård",
          "description": "Enligt Dragsfjärds husförhörslängd född 1 mars 1809 i Hitis."
        },
        {
          "date": "12 maj 1809",
          "year": 1809,
          "type": "Födelse",
          "title": "Född på Vänoxa Mellangård i Hitis skärgård",
          "placeId": "hitis",
          "place": "Vänoxa Mellangård, Hitis",
          "description": "Född 12 maj och döpt 14 maj 1809 som dotter till bonden Anders Hindsson och Anna Svensdotter på Vänoxa Mellangård.",
          "artifactId": "art-fi-venoxa-1809"
        }
      ],
      "photoUrl": "assets/images/fi-venoxa-1809-anna.jpg",
      "photoFit": "cover"
    },
    {
      "id": "isak-fagerstrom",
      "name": "Isak Henriksson Fagerström",
      "shortName": "Isak Fagerström",
      "initials": "IF",
      "gender": "M",
      "birthYear": 1804,
      "birthDate": "19 december 1804",
      "birthPlace": "Hitis Nybondas, Åbolands skärgård, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "henrik-mattsson-hitis",
      "motherId": "anna-gabrielsdotter-hitis",
      "spouses": [
        "eva-eriksdotter-bolax"
      ],
      "branch": "mm",
      "summary": "Född på gården Nybondas i yttersta skärgården på Hitis och döpt i Hitis träkyrka från 1686. Flyttade 1826 in från Hitis till ön Norra Mågsholmen i Västanfjärd där han blev torpare under släktnamnet Fagerström.",
      "notes": "Född 19 december 1804 (Västanfjärds rippikirja skriver 14/12), döpt 23 december 1804 i Hitis. Mor till dottern Edla Gustava Fagerström var Eva Eriksdotter från grannön Bolax.",
      "sources": [
        "Hitis Syntyneet 1788–1833 (SSHY, Kuva 90)",
        "Hitis Rippikirjat 1803–1825 (JK722, Kuva 30 & 46)",
        "Västanfjärd Rippikirjat 1823–1864 (Norra Mågsholmen)"
      ],
      "artifacts": [
        "art-hitis-kyrka"
      ],
      "events": [
        {
          "date": "19 dec 1804",
          "year": 1804,
          "type": "Födelse",
          "title": "Född i Hitis Nybondas",
          "placeId": "hitis",
          "place": "Hitis, Åbolands skärgård",
          "description": "Son till bonden Henrik Mattsson och Anna (Lisa) Gabrielsdotter; döpt i Hitis kyrka 23 december.",
          "artifactId": "art-hitis-kyrka"
        },
        {
          "date": "1826",
          "year": 1826,
          "type": "Flytt",
          "title": "Flyttade till Norra Mågsholm i Västanfjärd",
          "placeId": "vastanfjard",
          "place": "Norra Mågsholm, Västanfjärd",
          "description": "Kom tillsammans med Eva Eriksdotter från Hitis och slog sig ner som torpare med namnet Fagerström."
        }
      ]
    },
    {
      "id": "eva-eriksdotter-bolax",
      "name": "Eva Eriksdotter (Bolax)",
      "shortName": "Eva Eriksdotter",
      "initials": "EE",
      "gender": "F",
      "birthYear": 1809,
      "birthDate": "20 oktober 1809",
      "birthPlace": "Bolax Wästergård, Hitis, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "erik-svensson-bolax",
      "motherId": "elisabet-hansdotter-bolax",
      "spouses": [
        "isak-fagerstrom"
      ],
      "branch": "mm",
      "summary": "Bonddotter från den gamla skärgårdsön Bolax (Wästergård) i Hitis ytterskärgård. Flyttade 1826 tillsammans med Isak Henriksson Fagerström till Norra Mågsholm i Västanfjärd, där deras dotter Edla Gustava föddes 1832.",
      "notes": "Född 20 oktober och döpt 5 november 1809 i Hitis kyrka.",
      "sources": [
        "Hitis Syntyneet 1788–1833 (SSHY, Kuva 112, nr 10)",
        "Hitis Rippikirja 1815–1825 (Bolax Wästergård, JK722, Kuva 22)",
        "Västanfjärd Rippikirjat 1823–1864 (Norra Mågsholmen)"
      ],
      "artifacts": [
        "art-hitis-kyrka"
      ],
      "events": [
        {
          "date": "20 okt 1809",
          "year": 1809,
          "type": "Födelse",
          "title": "Född på Bolax Wästergård i Hitis",
          "placeId": "hitis",
          "place": "Bolax, Hitis, Åbolands skärgård",
          "description": "Dotter till bonden Erik Svensson och Elisabet Hansdotter; döpt i Hitis kyrka.",
          "artifactId": "art-hitis-kyrka"
        }
      ]
    },
    {
      "id": "johan-gabrielsson-kimito",
      "name": "Johan Gabrielsson",
      "shortName": "Johan Gabrielsson",
      "initials": "JG",
      "gender": "M",
      "birthYear": null,
      "birthDate": "ca 1730",
      "birthPlace": "Öfver Ölmås, Dragsfjärd / Kimito, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "gabriel-pehrsson-olmas",
      "motherId": "brita-johansdotter-olmas",
      "spouses": [
        "lisa-andersdotter-kimito"
      ],
      "branch": "mm",
      "summary": "Son till bonden Gabriel Pehrsson i Öfver Ölmås. Vigdes den 3 mars 1754 i Kimito med bonddottern Lisa Andersdotter från Galtarby Norrgård — exakt den gård i Västanfjärd där hans ättlingar i familjen Henriksson bodde 150 år senare! Bonde i Ölmus Norrgård 1757 och bondemåg i Lill-Finnhova 1761.",
      "notes": "Vigselnotisen 3 mars 1754 i Kimito (SSHY JK609, Kuva 203): 'Drängen Johan Gabrielsson (Öfwer Ölmås) och Bondedottern Pigan Lisa Andersdotter (Galtarby Norrgård)'.",
      "sources": [
        "Kemiö Vihityt 1754 (SSHY JK609, Kuva 203)",
        "Kemiö Syntyneet 1747–1766 (Kuva 81)",
        "Dragsfjärd Rippikirja 1746–1768 (Öfver Ölmås, JK623, Kuva 56)"
      ],
      "artifacts": [
        "art-kimito-kyrka"
      ],
      "events": [
        {
          "date": "3 mar 1754",
          "year": 1754,
          "type": "Vigsel",
          "title": "Vigsel med Lisa Andersdotter från Galtarby Norrgård",
          "placeId": "kimito",
          "place": "Kimito kyrka, Finland",
          "description": "Slöt cirkeln: gifte sig med bonddottern Lisa från Galtarby Norrgård — gården som Samuel Henriksson & familjen återvände till på 1880-talet!",
          "artifactId": "art-kimito-kyrka"
        },
        {
          "date": "1757–1761",
          "year": 1757,
          "type": "Bosättning",
          "title": "Från Ölmus Norrgård till Lill-Finnhova",
          "placeId": "dragsfjard",
          "place": "Ölmus / Lill-Finnhova, Dragsfjärd",
          "description": "Fick sonen Erik på Ölmus Norrgård 1757 och nämns som bondemåg i Lill-Finnhova 1761."
        }
      ],
      "photoUrl": "assets/images/kimito-kyrka.jpg",
      "photoFit": "cover"
    },
    {
      "id": "lisa-andersdotter-kimito",
      "name": "Lisa Andersdotter (Galtarby Norrgård)",
      "shortName": "Lisa Andersdotter",
      "initials": "LA",
      "gender": "F",
      "birthYear": 1730,
      "birthDate": "1 mars 1730",
      "birthPlace": "Galtarby Norrgård / Kimito, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "anders-ersson-galtarby",
      "motherId": "brita-andersdotter-galtarby",
      "spouses": [
        "johan-gabrielsson-kimito"
      ],
      "branch": "mm",
      "summary": "Bondedotter från Galtarby Norrgård som den 3 mars 1754 gifte sig i Kimito med Johan Gabrielsson från Öfver Ölmås — ett fantastiskt cirkelbevis på att mormors släkt hörde hemma på Galtarby Norrgård redan i mitten av 1700-talet! Bodde ännu på 1790-talet som änka hos sonen Erik i Lill-Finnhova.",
      "notes": "Källnotis: Födelsedatumet 1 mars 1730 anges i Dragsfjärds husförhörslängder 1791–1801 (Kimito dopbok för jan–mar 1730 har tyvärr en lucka). På Galtarby Norrgård 1750–1759 satt bonden Anders Ersson & Margareta Andersdotter (möjliga men ej bevisade föräldrar).",
      "sources": [
        "Kemiö Vihityt 1754 (SSHY JK609, Kuva 203)",
        "Dragsfjärd Rippikirja 1791–1801 (Lill-Finnhova, SSHY JK624, Kuva 12 & 116)",
        "SSHY: Västanfjärd Rippikirja 1736–1749 (Kuva 5) & 1755–1764 (Kuva 39, Galtarby Nästgård — anger födelseår 1731)"
      ],
      "artifacts": [
        "art-kimito-kyrka"
      ],
      "events": [
        {
          "date": "1 mar 1730",
          "year": 1730,
          "type": "Födelse",
          "title": "Född 1730 (Galtarby Norrgård / Kimito)",
          "placeId": "vastanfjard",
          "place": "Galtarby Norrgård, Kimitoön",
          "description": "Bondedotter på Galtarby Norrgård — samma gård där mormor Eira Violas släkt levde på 1890–1940-talet."
        },
        {
          "date": "3 mar 1754",
          "year": 1754,
          "type": "Vigsel",
          "title": "Vigsel med Johan Gabrielsson i Kimito",
          "placeId": "kimito",
          "place": "Kimito kyrka",
          "description": "Vigdes med Johan Gabrielsson från Öfver Ölmås.",
          "artifactId": "art-kimito-kyrka"
        }
      ]
    },
    {
      "id": "johan-ersson-genbole",
      "name": "Johan Ersson (Genböle)",
      "shortName": "Johan Ersson",
      "initials": "JE",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1730-tal",
      "birthPlace": "Genböle, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "anna-johansdotter-genbole-mor"
      ],
      "branch": "mm",
      "summary": "Bondedräng i Genböle, Dragsfjärd, gift med Anna Johansdotter och far till dottern Anna Johansdotter (f. 1761).",
      "notes": "Nämnd i dotterns dopnotis 20 sep 1761 i Dragsfjärd.",
      "sources": [
        "Dragsfjärd Syntyneet 1730–1782 (SSHY JK626, Kuva 69)"
      ],
      "events": []
    },
    {
      "id": "anna-johansdotter-genbole-mor",
      "name": "Anna Johansdotter (d.ä., Genböle)",
      "shortName": "Anna Johansdotter d.ä.",
      "initials": "AJ",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1730-tal",
      "birthPlace": "Genböle, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "johan-ersson-genbole"
      ],
      "branch": "mm",
      "summary": "Hustru till bondedrängen Johan Ersson i Genböle, Dragsfjärd och mor till Anna Johansdotter (f. 1761).",
      "notes": "",
      "sources": [
        "Dragsfjärd Syntyneet 1730–1782 (SSHY JK626, Kuva 69)"
      ],
      "events": []
    },
    {
      "id": "matts-johansson-frisk",
      "name": "Matts Johansson (Frisk)",
      "shortName": "Matts Frisk",
      "initials": "MF",
      "gender": "M",
      "birthYear": 1740,
      "birthDate": "19 augusti 1740",
      "birthPlace": "Dragsfjärd, Finland",
      "deathYear": 1809,
      "deathDate": "14 augusti 1809",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "lisa-johansdotter-nybondas"
      ],
      "branch": "mm",
      "summary": "Bonde i Björkboda Nybondas i Dragsfjärd; i sonen Daniels dopnotis 1780 kallas han 'Dräng: Matths Frisk' (ett klassiskt soldat- eller båtsmansnamn i Åboland).",
      "notes": "Exakt dödsnotis i Dragsfjärd Kuolleet 1809 (JK626, Kuva 198, nr 33): 'Björkboda Nybondas gl. B:n Matts Frisk, af Lungsot', död 14 augusti och begravd 18 augusti 1809, ålder '68 år, 11 mån., 25 dag.' — vilket på dagen bekräftar hans födelsedatum 19 augusti 1740! (Ej återfunnen i Dragsfjärds, Kemiös eller Hitis dopböcker för aug 1740, så han kan vara inflyttad från en grannsocken.)",
      "sources": [
        "Dragsfjärd Syntyneet 1730–1782 (SSHY JK626, Kuva 124)",
        "Dragsfjärd Rippikirja 1803–1811 (Björkboda Nybondas, Kuva 37)",
        "SSHY: Dragsfjärd Vigda 15 okt 1768 (Kuva 101) & Rippikirja 1780–1790 (Kuva 165, Björkboda Nybondas)",
        "SSHY: Dragsfjärd Kuolleet 1783–1819 (JK626), Kuva 198 (1809 nr 33: död 14 aug, begr. 18 aug 1809, 68 år 11 mån 25 dag)"
      ],
      "events": [
        {
          "date": "19 aug 1740",
          "year": 1740,
          "type": "Födelse",
          "title": "Född 1740 (senare bonde i Björkboda)",
          "placeId": "dragsfjard",
          "place": "Björkboda Nybondas, Dragsfjärd",
          "description": "Bonde i Björkboda Nybondas och far till Daniel Mattsson (f. 1780)."
        },
        {
          "date": "15 oktober 1768",
          "year": 1768,
          "type": "Vigsel",
          "title": "Vigsel i Dragsfjärd med Lisa Pettersdotter Brygge",
          "placeId": "dragsfjard",
          "place": "Björkboda, Dragsfjärd",
          "description": "Vigd 15 okt 1768 (Dragsfjärd Kuva 101) med tjänstepigan Lisa Pärsdotter Brygg."
        },
        {
          "date": "14 augusti 1809",
          "year": 1809,
          "type": "Död",
          "title": "Avlider i lungsot på Björkboda Nybondas",
          "placeId": "dragsfjard",
          "place": "Björkboda Nybondas, Dragsfjärd",
          "description": "Gamle bonden Matts Frisk avled 14 aug och begravdes 18 aug 1809 av lungsot, 68 år, 11 månader och 25 dagar gammal.",
          "artifactId": "art-fi-frisk-1809"
        }
      ],
      "deathPlace": "Björkboda Nybondas, Dragsfjärd, Finland",
      "photoUrl": "assets/images/fi-frisk-1809-dod.jpg",
      "photoFit": "cover"
    },
    {
      "id": "lisa-johansdotter-nybondas",
      "name": "Elisabet (Lisa) Pettersdotter Brygge (Björkboda Bruk & Nybondas)",
      "shortName": "Lisa Brygge",
      "initials": "LB",
      "gender": "F",
      "birthYear": 1743,
      "birthDate": "23 december 1743",
      "birthPlace": "Björkboda Bruk, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "petter-johansson-brygge",
      "motherId": "stina-olofsdotter-brygge",
      "spouses": [
        "matts-johansson-frisk"
      ],
      "branch": "mm",
      "summary": "Rättat namn efter direkt läsning i Dragsfjärds originalkyrkböcker (tidigare felaktigt kallad 'Lisa Johansdotter')! Född 23 december och döpt 26 december 1743 på Björkboda järnbruk som dotter till hammarsmedsmästaren Petter (Pär) Johansson Brygge och Stina Olofsdotter. Vigd den 15 oktober 1768 i Dragsfjärd med bonden Matts Johansson Frisk på Björkboda Nybondas och mor till bl.a. Daniel Mattsson (f. 6 feb 1780)!",
      "notes": "Fyrdubbelt bevisad i SSHY: dop 23/26 dec 1743 (Dragsfjärd Kuva 29), Kimito Lastenkirja (Kuva 355), vigsel 15 okt 1768 (Kuva 101: 'Lisa Pärsdr Brygg') och Dragsfjärd Rippikirja 1780–1790 (Kuva 165: 'H:u Lisa Pettersdotter Brygg: 23/12 1743').",
      "sources": [
        "Dragsfjärd Rippikirja 1803–1811 (Björkboda Nybondas, Kuva 37)",
        "Dragsfjärd Syntyneet 1730–1782 (Kuva 124)",
        "SSHY: Dragsfjärd Syntyneet 1730–1782 (JK626), Kuva 29 (dop 23/26 dec 1743) & Kuva 101 (vigsel 15 okt 1768)",
        "SSHY: Dragsfjärd Rippikirja 1780–1790 (JK623–624), Kuva 165 (Björkboda Nybondas)"
      ],
      "events": [
        {
          "date": "23 dec 1743",
          "year": 1743,
          "type": "Födelse",
          "title": "Född i december 1743",
          "placeId": "dragsfjard",
          "place": "Björkboda Nybondas, Dragsfjärd",
          "description": "Gift med Matts Johansson (Frisk) på Björkboda Nybondas."
        },
        {
          "date": "23 december 1743",
          "year": 1743,
          "type": "Födelse",
          "title": "Född på Björkboda Bruk · hammarsmedsmästarens dotter",
          "placeId": "dragsfjard",
          "place": "Björkboda Bruk, Dragsfjärd",
          "description": "Född 23 dec och döpt 26 dec 1743 som dotter till hammarsmedsmästaren Petter Johansson Brygge och Stina Olofsdotter.",
          "artifactId": "art-fi-bjorkboda-1743"
        }
      ]
    },
    {
      "id": "abraham-abrahamsson-nagu",
      "name": "Abraham Abrahamsson",
      "shortName": "Abraham (Nagu)",
      "initials": "AA",
      "gender": "M",
      "birthYear": 1779,
      "birthDate": "21 oktober 1779",
      "birthPlace": "Wallmo, Nagu, Åbolands skärgård, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "abraham-martensson-wallmo",
      "motherId": "brita-mattsdotter-wallmo",
      "spouses": [
        "lisa-johansdotter-tynglax"
      ],
      "branch": "mm",
      "summary": "Torparson från Wallmo i Nagu (Nauvo) i Åbolands västra skärgård som gifte in sig som måg på Tynglax Westergård i Dragsfjärd med bonddottern Lisa Johansdotter. Far till Johan Abrahamsson (f. 1807).",
      "notes": "Källrättelse: Senare husförhör i Dragsfjärd (1812–1822) råkade ange 29/9 1779, men både Nagu dopbok 1779 (SSHY JK529, Kuva 297, nr 65) och Nagu husförhörslängder för Wallmo Torp 1778–1789 visar att han föddes 21 oktober och döptes 24 oktober 1779.",
      "sources": [
        "Nauvo Syntyneet 1700–1800 (SSHY JK529, Kuva 297, #65)",
        "Nauvo Rippikirjat 1778–1789 (Wallmo Torp, JK524, Kuva 190 & 207)",
        "Dragsfjärd Rippikirjat 1803–1822"
      ],
      "events": [
        {
          "date": "21 okt 1779",
          "year": 1779,
          "type": "Födelse",
          "title": "Född på Wallmo Torp i Nagu",
          "placeId": "nagu",
          "place": "Wallmo, Nagu, Åboland, Finland",
          "description": "Son till torparen Abraham Mårtensson och Brita Mattsdotter; kom senare över fjärdarna som måg till Tynglax Westergård."
        }
      ]
    },
    {
      "id": "lisa-johansdotter-tynglax",
      "name": "Lisa Johansdotter (Tynglax)",
      "shortName": "Lisa (Tynglax)",
      "initials": "LT",
      "gender": "F",
      "birthYear": 1787,
      "birthDate": "26 januari 1787",
      "birthPlace": "Tynglax Westergård, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "johan-eriksson-tynglax",
      "motherId": "anna-andersdotter-langnas",
      "spouses": [
        "abraham-abrahamsson-nagu"
      ],
      "branch": "mm",
      "summary": "Bonddotter på Tynglax Westergård i Dragsfjärd — hennes släkt brukade gården i minst fyra generationer från 1730-talet in på 1860-talet. Gift med mågen Abraham Abrahamsson från Nagu.",
      "notes": "",
      "sources": [
        "Dragsfjärd Rippikirjat 1803–1822 (Tynglax Vestergård, Kuva 70 & 177)",
        "Dragsfjärd Syntyneet 1783–1819 (Kuva 104)"
      ],
      "events": [
        {
          "date": "26 jan 1787",
          "year": 1787,
          "type": "Födelse",
          "title": "Född på Tynglax Westergård",
          "placeId": "dragsfjard",
          "place": "Tynglax Westergård, Dragsfjärd",
          "description": "Dotter till bonden Johan Eriksson och Anna Andersdotter."
        }
      ]
    },
    {
      "id": "henrik-mattsson-hitis",
      "name": "Henrik Mattsson (Hitis)",
      "shortName": "Henrik Mattsson",
      "initials": "HM",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1770-tal",
      "birthPlace": "Hitis Nybondas, Åbolands skärgård, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "anna-gabrielsdotter-hitis"
      ],
      "branch": "mm",
      "summary": "Bonde på Nybondas i Hitis yttersta skärgård, far till Isak Henriksson Fagerström (f. 1804).",
      "notes": "Nämnd som 'Bonden Hindrich Mattsson' i Hitis dopbok 1804 och i Hitis husförhörslängder 1803–1825.",
      "sources": [
        "Hitis Syntyneet 1788–1833 (SSHY, Kuva 90)",
        "Hitis Rippikirjat 1803–1825 (JK722, Kuva 30 & 46)"
      ],
      "artifacts": [
        "art-hitis-kyrka"
      ],
      "events": []
    },
    {
      "id": "anna-gabrielsdotter-hitis",
      "name": "Anna (Lisa) Gabrielsdotter",
      "shortName": "Anna Gabrielsdotter",
      "initials": "AG",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1770-tal",
      "birthPlace": "Hitis, Åbolands skärgård, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "henrik-mattsson-hitis"
      ],
      "branch": "mm",
      "summary": "Hustru till bonden Henrik Mattsson på Hitis Nybondas och mor till Isak Henriksson Fagerström (f. 1804).",
      "notes": "Kallas Anna / Lisa Gabrielsdotter i Hitis kyrkböcker 1803–1825.",
      "sources": [
        "Hitis Syntyneet 1788–1833 (SSHY, Kuva 90)",
        "Hitis Rippikirjat 1803–1825 (JK722, Kuva 30 & 46)"
      ],
      "events": []
    },
    {
      "id": "erik-svensson-bolax",
      "name": "Erik Svensson (Bolax)",
      "shortName": "Erik Svensson",
      "initials": "ES",
      "gender": "M",
      "birthYear": 1771,
      "birthDate": "2 januari 1771",
      "birthPlace": "Bolax Wästergård, Hitis, Åbolands skärgård, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "sven-eriksson-bolax",
      "motherId": "maria-eriksdotter-bolax",
      "spouses": [
        "elisabet-hansdotter-bolax"
      ],
      "branch": "mm",
      "summary": "Skärgårdsbonde på Bolax Wästergård ute i Hitis ytterskärgård — född 2 januari och döpt 17 januari 1771 som son till bonden Sven Eriksson och Maria Eriksdotter. Far till Eva Eriksdotter (f. 1809).",
      "notes": "Födelsenotisen i Hitis 1771 (SSHY JK723, Kuva 185): 'Bolax Wästergård: Bonde Mågen Sven [Eriksson] och Maria Ericsdotters son Erik, född 2 Jan, döpt 17 Jan'.",
      "sources": [
        "Hiittinen Syntyneet 1698–1787 (SSHY JK723, Kuva 185)",
        "Hiittinen Rippikirjat 1773–1790 (Bolax Wästergård, Kuva 289 & 201)",
        "Hitis Rippikirja 1815–1825 (JK722, Kuva 22)"
      ],
      "artifacts": [
        "art-hitis-kyrka"
      ],
      "events": [
        {
          "date": "2 jan 1771",
          "year": 1771,
          "type": "Födelse",
          "title": "Född på Bolax Wästergård i Hitis",
          "placeId": "hitis",
          "place": "Bolax, Hitis, Åbolands skärgård",
          "description": "Son till bonden Sven Eriksson (f. 1741) och Maria Eriksdotter (f. 1742).",
          "artifactId": "art-hitis-kyrka"
        }
      ]
    },
    {
      "id": "elisabet-hansdotter-bolax",
      "name": "Elisabet (Lisa) Hansdotter",
      "shortName": "Elisabet Hansdotter",
      "initials": "EH",
      "gender": "F",
      "birthYear": 1774,
      "birthDate": "6 oktober 1774",
      "birthPlace": "Mågsholm, Västanfjärd, Kimitoön, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "hans-mattsson-magsholm",
      "motherId": "maria-eriksdotter-magsholm",
      "spouses": [
        "erik-svensson-bolax"
      ],
      "branch": "mm",
      "summary": "Rättat födelsedatum: född 6 oktober och döpt 9 oktober 1774 på Mågsholm i Västanfjärd (inte 6 nov) som dotter till torparen Hans Mattsson (f. 1743) och Maria Eriksdotter (f. 1742). Gift ut till ön Bolax i Hitis ytterskärgård med bonden Erik Svensson — en generation senare flyttade hennes dotter tillbaka till Västanfjärd!",
      "notes": "",
      "sources": [
        "Hitis Rippikirja 1815–1825 (Bolax Wästergård, JK722, Kuva 22)",
        "Hitis Syntyneet 1788–1833 (Kuva 112)",
        "SSHY: Kimito/Västanfjärd Syntyneet 1767–1779 (JK610), Kuva 138 (dop 6/9 okt 1774, Mågsholm)"
      ],
      "events": [
        {
          "date": "6 nov 1774",
          "year": 1774,
          "type": "Födelse",
          "title": "Född i Västanfjärd",
          "placeId": "vastanfjard",
          "place": "Västanfjärd, Kimitoön",
          "description": "Gifte sig till Bolax Wästergård i Hitis skärgård."
        },
        {
          "date": "6 oktober 1774",
          "year": 1774,
          "type": "Födelse",
          "title": "Född på Mågsholm (Västanfjärd dopbok Kuva 138)",
          "placeId": "vastanfjard",
          "place": "Mågsholm, Västanfjärd",
          "description": "Född 6 okt och döpt 9 okt 1774 som dotter till torparen Hans Mattsson och Maria Eriksdotter.",
          "artifactId": "art-fi-magsholm-1774"
        }
      ]
    },
    {
      "id": "johan-eriksson-tynglax",
      "name": "Johan Eriksson (Tynglax)",
      "shortName": "Johan Eriksson",
      "initials": "JE",
      "gender": "M",
      "birthYear": 1755,
      "birthDate": "16 maj 1755",
      "birthPlace": "Tynglax, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "erik-johansson-tynglax",
      "motherId": "lisa-henriksdotter-tynglax",
      "spouses": [
        "anna-andersdotter-langnas"
      ],
      "branch": "mm",
      "summary": "Bonde på Tynglax Westergård i Dragsfjärd. Döptes i maj 1755 — samma år som Dragsfjärds ännu bevarade röda korskyrka i trä stod färdigbyggd!",
      "notes": "Född 16 maj och döpt 19 maj 1755 i Dragsfjärd som son till bondemågen Erik Johansson och Lisa Henriksdotter.",
      "sources": [
        "Dragsfjärd Syntyneet 1730–1782 (SSHY JK626, Kuva 57)",
        "Dragsfjärd Rippikirja 1803–1811 (Tynglax Vestergård, Kuva 177)"
      ],
      "artifacts": [
        "art-dragsfjard-kyrka"
      ],
      "events": [
        {
          "date": "16 maj 1755",
          "year": 1755,
          "type": "Födelse",
          "title": "Född i Tynglax samma år kyrkan byggdes",
          "placeId": "dragsfjard",
          "place": "Tynglax, Dragsfjärd",
          "description": "Född 16 maj och döpt 19 maj 1755 i Dragsfjärd.",
          "artifactId": "art-dragsfjard-kyrka"
        }
      ]
    },
    {
      "id": "anna-andersdotter-langnas",
      "name": "Anna Andersdotter (Långnäs)",
      "shortName": "Anna (Långnäs)",
      "initials": "AL",
      "gender": "F",
      "birthYear": 1766,
      "birthDate": "24 januari 1766",
      "birthPlace": "Långnäs Östergård, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "anders-hindersson-langnas",
      "motherId": "lisa-martensdotter-langnas",
      "spouses": [
        "johan-eriksson-tynglax"
      ],
      "branch": "mm",
      "summary": "Bonddotter född på Långnäs Östergård i Dragsfjärd 1766 och hustru till bonden Johan Eriksson på Tynglax Westergård. Mor till Lisa Johansdotter (f. 1787).",
      "notes": "Döpt 26 januari 1766 i Dragsfjärd (senare husförhör skrev 29/1).",
      "sources": [
        "Dragsfjärd Syntyneet 1730–1782 (SSHY JK626, Kuva 78)",
        "Dragsfjärd Rippikirja 1763–1768 (Långnäs Östergård, JK623, Kuva 114)"
      ],
      "events": [
        {
          "date": "24 jan 1766",
          "year": 1766,
          "type": "Födelse",
          "title": "Född på Långnäs Östergård, Dragsfjärd",
          "placeId": "dragsfjard",
          "place": "Långnäs Östergård, Dragsfjärd",
          "description": "Dotter till bonden Anders Hindersson och Lisa Mårtensdotter."
        }
      ]
    },
    {
      "id": "erik-johansson-tynglax",
      "name": "Erik Johansson (från Nordanå)",
      "shortName": "Erik Johansson",
      "initials": "EJ",
      "gender": "M",
      "birthYear": 1733,
      "birthDate": "15 april 1733",
      "birthPlace": "Nordanå Wästergård, Dragsfjärd, Finland",
      "deathYear": 1757,
      "deathDate": "25 mars 1757",
      "deathPlace": "Tynglax Westergård, Dragsfjärd, Finland",
      "fatherId": "johan-andersson-nordana",
      "motherId": "kirstin-carlsdotter-nordana",
      "spouses": [
        "lisa-henriksdotter-tynglax"
      ],
      "branch": "mm",
      "summary": "Bondeson från Nordanå Wästergård som den 22 december 1753 gifte in sig som bondemåg på Tynglax Westergård med Lisa Henriksdotter. Avled tragiskt ung den 25 mars 1757 — inte ens 24 år gammal, knappt två år efter att sonen Johan fötts!",
      "notes": "Källbelagd i Dragsfjärds dopbok 1733, vigselbok 1753 och husförhörslängd 1753–1759 ('Måg Eric Johansson, Obiit d. 25 Martii 1757').",
      "sources": [
        "Dragsfjärd Syntyneet 1730–1782 (SSHY JK626, Kuva 8, s. 10)",
        "Dragsfjärd Vihityt 1753 (JK626, Kuva 98, s. 190)",
        "Dragsfjärd Rippikirja 1746–1768 (JK623, Kuva 54 & 69)"
      ],
      "artifacts": [
        "art-dragsfjard-kyrka"
      ],
      "events": [
        {
          "date": "15 apr 1733",
          "year": 1733,
          "type": "Födelse",
          "title": "Född på Nordanå Wästergård",
          "placeId": "dragsfjard",
          "place": "Nordanå, Dragsfjärd",
          "description": "Son till bonden Johan Andersson och Kirstin Carlsdotter."
        },
        {
          "date": "22 dec 1753",
          "year": 1753,
          "type": "Vigsel",
          "title": "Vigsel med Lisa Henriksdotter",
          "placeId": "dragsfjard",
          "place": "Dragsfjärd",
          "description": "Blev bondemåg på Tynglax Westergård."
        },
        {
          "date": "25 mar 1757",
          "year": 1757,
          "type": "Död",
          "title": "Avled knappt 24 år gammal",
          "placeId": "dragsfjard",
          "place": "Tynglax Westergård, Dragsfjärd",
          "description": "Efterlämnade hustrun Lisa och lille sonen Johan (2 år)."
        }
      ]
    },
    {
      "id": "lisa-henriksdotter-tynglax",
      "name": "Lisa Henriksdotter (Tynglax)",
      "shortName": "Lisa Henriksdotter",
      "initials": "LH",
      "gender": "F",
      "birthYear": 1734,
      "birthDate": "10 januari 1734",
      "birthPlace": "Tynglax Westergård, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "henrik-larsson-tynglax",
      "motherId": "brita-johansdotter-dalen",
      "spouses": [
        "erik-johansson-tynglax"
      ],
      "branch": "mm",
      "summary": "Bonddotter född på Tynglax Westergård den 10 januari 1734 — fjärde generationen i rakt nedstigande led på släktgården (från farfars far Erik Olofsson, d. 1715)! Blev ung änka 1757 när maken Erik Johansson dog, och gifte om sig 1759 med Johan Ersson från Genböle.",
      "notes": "Källrättelse: Senare rippikirja (1812–1822) råkade skriva 11/4 1734, men både dopboken 1734 (SSHY JK626, Kuva 9, s. 12) och husförhörslängden 1763–1768 (JK623, Kuva 149, s. 75) styrker födelsedatumet 10 januari 1734. (I dopnotisen råkade prästen skriva moderns förnamn 'Kirstin' istället för Brita Johansdotter.)",
      "sources": [
        "Dragsfjärd Syntyneet 1730–1782 (SSHY JK626, Kuva 9, s. 12)",
        "Dragsfjärd Vihityt 1753 & 1759 (Kuva 98–99)",
        "Dragsfjärd Rippikirja 1746–1768 (JK623, Kuva 69 & 149)"
      ],
      "artifacts": [
        "art-dragsfjard-kyrka"
      ],
      "events": [
        {
          "date": "10 jan 1734",
          "year": 1734,
          "type": "Födelse",
          "title": "Född på Tynglax Westergård",
          "placeId": "dragsfjard",
          "place": "Tynglax Westergård, Dragsfjärd",
          "description": "Dotter till bonden Henrik Larsson (1704–1775) och Brita Johansdotter från Dalen."
        },
        {
          "date": "22 dec 1753",
          "year": 1753,
          "type": "Vigsel",
          "title": "Vigsel med Erik Johansson från Nordanå",
          "placeId": "dragsfjard",
          "place": "Dragsfjärd",
          "description": "Fick sonen Johan 1755; blev änka 1757 och gifte om sig 1759."
        }
      ]
    },
    {
      "id": "gabriel-pehrsson-olmas",
      "name": "Gabriel Pehrsson (Öfver Ölmås)",
      "shortName": "Gabriel Pehrsson",
      "initials": "GP",
      "gender": "M",
      "birthYear": null,
      "birthDate": "ca 1700",
      "birthPlace": "Öfver Ölmås, Dragsfjärd / Kimito, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "pehr-olmas",
      "motherId": "lisa-joransdotter-olmas",
      "spouses": [
        "brita-johansdotter-olmas"
      ],
      "branch": "mm",
      "summary": "Bonde i Öfver Ölmås i Dragsfjärd/Kimito (belagd både som barn hos föräldrarna 1699–1716 och som husbonde 1753–1759). Far till Johan Gabrielsson.",
      "notes": "",
      "sources": [
        "Dragsfjärd Rippikirja 1746–1768 (Öfver Ölmås, SSHY JK623, Kuva 56, s. 22)",
        "Kemiö Rippikirja 1699–1716 (Öfver Ölmås, JK598, Kuva 9)"
      ],
      "artifacts": [
        "art-kimito-kyrka"
      ],
      "events": []
    },
    {
      "id": "brita-johansdotter-olmas",
      "name": "Brita Johansdotter (Öfver Ölmås)",
      "shortName": "Brita (Ölmås)",
      "initials": "BJ",
      "gender": "F",
      "birthYear": null,
      "birthDate": "ca 1700",
      "birthPlace": "Kimito / Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "gabriel-pehrsson-olmas"
      ],
      "branch": "mm",
      "summary": "Bosatt på gården Öfver Ölmås på Kimitoön i Åbolands skärgård tillsammans med maken, bonden Gabriel Pehrsson. Mor till Johan Gabrielsson (vigd 1754 i Kimito medeltida stenkyrka med Lisa Andersdotter från Galtarby Norrgård).",
      "notes": "",
      "sources": [
        "Dragsfjärd Rippikirja 1746–1768 (Öfver Ölmås, SSHY JK623, Kuva 56, s. 22)"
      ],
      "events": []
    },
    {
      "id": "pehr-olmas",
      "name": "Pehr Reiniksson / Eriksson (Öfver Ölmås)",
      "shortName": "Pehr (Ölmås)",
      "initials": "PO",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1660–1670-tal",
      "birthPlace": "Kimito / Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "lisa-joransdotter-olmas"
      ],
      "branch": "mm",
      "summary": "Bondemåg i Öfver Ölmås under Stora nordiska kriget (Kimito husförhörslängd 1699–1716) och far till Gabriel Pehrsson.",
      "notes": "Fadersnamnet är svårläst i 1699 års handskrift ('Reiniksson' eller 'Ericksson').",
      "sources": [
        "Kemiö Rippikirja 1699–1716 (Öfver Ölmås, SSHY JK598, Kuva 9)"
      ],
      "artifacts": [
        "art-kimito-kyrka"
      ],
      "events": []
    },
    {
      "id": "lisa-joransdotter-olmas",
      "name": "Lisa Jöransdotter (Öfver Ölmås)",
      "shortName": "Lisa (Ölmås)",
      "initials": "LJ",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1660–1670-tal",
      "birthPlace": "Öfver Ölmås, Kimito, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "pehr-olmas"
      ],
      "branch": "mm",
      "summary": "Hustru till bondemågen Pehr i Öfver Ölmås (Kimito husförhörslängd 1699–1716) och mor till Gabriel Pehrsson.",
      "notes": "",
      "sources": [
        "Kemiö Rippikirja 1699–1716 (Öfver Ölmås, SSHY JK598, Kuva 9)"
      ],
      "events": []
    },
    {
      "id": "abraham-martensson-wallmo",
      "name": "Abraham Mårtensson (Wallmo, Nagu)",
      "shortName": "Abraham Mårtensson",
      "initials": "AM",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1740-tal",
      "birthPlace": "Nagu, Åbolands skärgård, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "brita-mattsdotter-wallmo"
      ],
      "branch": "mm",
      "summary": "Torpare på Wallmo Torp i skärgårdssocknen Nagu (Nauvo) under 1770- och 1780-talen. Far till Maria, Mathias (f. 1775) och Abraham Abrahamsson (f. 21 okt 1779).",
      "notes": "",
      "sources": [
        "Nauvo Rippikirjat 1772–1789 (Wallmo Torp, SSHY JK523–524, Kuva 199, 190 & 207)",
        "Nauvo Syntyneet 1779 (JK529, Kuva 297)"
      ],
      "events": [
        {
          "date": "1772–1789",
          "year": 1779,
          "type": "Bosättning",
          "title": "Torpare på Wallmo Torp i Nagu",
          "placeId": "nagu",
          "place": "Wallmo, Nagu, Åboland",
          "description": "Bodde med hustrun Brita Mattsdotter och barnen på Wallmo i Nagu skärgård."
        }
      ]
    },
    {
      "id": "brita-mattsdotter-wallmo",
      "name": "Brita Mattsdotter (Wallmo, Nagu)",
      "shortName": "Brita (Wallmo)",
      "initials": "BM",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1740-tal",
      "birthPlace": "Nagu, Åbolands skärgård, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "abraham-martensson-wallmo"
      ],
      "branch": "mm",
      "summary": "Torparhustru på Wallmo Torp i Nagu skärgård och mor till Abraham Abrahamsson (f. 21 okt 1779).",
      "notes": "",
      "sources": [
        "Nauvo Rippikirjat 1772–1789 (Wallmo Torp)",
        "Nauvo Syntyneet 1779 (Kuva 297)"
      ],
      "events": []
    },
    {
      "id": "anders-hindersson-langnas",
      "name": "Anders Hindersson (Långnäs Östergård)",
      "shortName": "Anders Hindersson",
      "initials": "AH",
      "gender": "M",
      "birthYear": 1731,
      "birthDate": "4 oktober 1731",
      "birthPlace": "Dragsfjärd, Finland",
      "deathYear": 1789,
      "deathDate": "begr. 8 april 1789",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "lisa-martensdotter-langnas"
      ],
      "branch": "mm",
      "summary": "Bonde på Långnäs Östergård i Dragsfjärd, gift med Lisa Mårtensdotter och far till Anna Andersdotter (f. 24 jan 1766).",
      "notes": "",
      "sources": [
        "Dragsfjärd Rippikirja 1746–1768 (Långnäs Östergård, SSHY JK623, Kuva 52 & 114)",
        "Dragsfjärd Syntyneet 1766 (JK626, Kuva 78)",
        "SSHY: Dragsfjärd Kuolleet 1783–1819 (JK626), Kuva 184 (begr. 8 apr 1789: Långnäs Östergårds Bonden Anders Henricsson, rötfeber, 58 år)"
      ],
      "events": [
        {
          "date": "4 okt 1731",
          "year": 1731,
          "type": "Födelse",
          "title": "Född 1731 (bonde i Långnäs)",
          "placeId": "dragsfjard",
          "place": "Långnäs Östergård, Dragsfjärd",
          "description": "Bonde på Långnäs Östergård i Dragsfjärd."
        },
        {
          "date": "8 april 1789",
          "year": 1789,
          "type": "Död",
          "title": "Begravs i Dragsfjärd (död i rötfeber, 58 år)",
          "placeId": "dragsfjard",
          "place": "Långnäs Östergård, Dragsfjärd",
          "description": "Östergårds bonden Anders Henricsson begravdes 8 april 1789 i rötfeber, 58 år gammal (matchar födelseåret 1731)."
        }
      ],
      "deathPlace": "Långnäs Östergård, Dragsfjärd, Finland"
    },
    {
      "id": "lisa-martensdotter-langnas",
      "name": "Lisa Mårtensdotter (Långnäs Östergård)",
      "shortName": "Lisa Mårtensdotter",
      "initials": "LM",
      "gender": "F",
      "birthYear": 1731,
      "birthDate": "25 augusti 1731",
      "birthPlace": "Långnäs Östergård, Dragsfjärd, Finland",
      "deathYear": 1777,
      "deathDate": "9 oktober 1777",
      "deathPlace": "Långnäs Östergård, Dragsfjärd, Finland",
      "fatherId": "marten-carlsson-langnas",
      "motherId": "chirstin-henriksdotter-langnas",
      "spouses": [
        "anders-hindersson-langnas"
      ],
      "branch": "mm",
      "summary": "Född 25 augusti och döpt 28 augusti 1731 i Långnäs som dotter till bonden Mårten Carlsson och hans första hustru Chirstin Henriksdotter! Hustru till bonden Anders Hindersson på Långnäs Östergård och mor till Anna Andersdotter (f. 1766).",
      "notes": "Källkritik: I senare husförhör (1753–1768) står Caisa Andersdotter (f. 1703) som Mårten Carlssons hustru, men originaldopboken 1731 (Dragsfjärd JK626, Kuva 7) bevisar att Lisas biologiska mor var Mårtens tidigare hustru Chirstin Henriksdotter!",
      "sources": [
        "Dragsfjärd Syntyneet 1730–1782 (SSHY JK626, Kuva 7, 25 aug 1731)",
        "Dragsfjärd Rippikirja 1746–1768 (Långnäs Östergård, JK623, Kuva 52 & 114)"
      ],
      "events": [
        {
          "date": "25 aug 1731",
          "year": 1731,
          "type": "Födelse",
          "title": "Född på Långnäs Östergård",
          "placeId": "dragsfjard",
          "place": "Långnäs Östergård, Dragsfjärd",
          "description": "Döpt 28 augusti 1731 som Elisabeta, dotter till Mårten Carlsson och Chirstin Henriksdotter."
        }
      ]
    },
    {
      "id": "henrik-larsson-tynglax",
      "name": "Henrik Larsson (Tynglax Wästergård)",
      "shortName": "Henrik Larsson",
      "initials": "HL",
      "gender": "M",
      "birthYear": 1704,
      "birthDate": "24 januari 1704",
      "birthPlace": "Tynglax Wästergård, Kimito / Dragsfjärd, Finland",
      "deathYear": 1775,
      "deathDate": "18 februari 1775",
      "deathPlace": "Tynglax Wästergård, Dragsfjärd, Finland",
      "fatherId": "lars-eriksson-tynglax",
      "motherId": "margeta-eriksdotter-tynglax",
      "spouses": [
        "brita-johansdotter-dalen"
      ],
      "branch": "mm",
      "summary": "Bonde på Tynglax Wästergård — född mitt under Karl XII:s stora nordiska krig den 24 januari 1704! Överlevde Stora ofreden som barn, gifte sig den 1 november 1731 med rättardottern Brita Johansdotter från Dalen och brukade fädernegården till sin död 1775 (71 år gammal).",
      "notes": "Exakta födelse- och dödsdatum ('Natus 24/1 1704, Obiit 18/2 1775') bekräftade både i Kimito dopbok 1704 (SSHY JK609, Kuva 7) och Dragsfjärds husförhörslängd 1763–1768 (JK623, Kuva 149).",
      "sources": [
        "Kemiö Syntyneet 1695–1753 (SSHY JK609, Kuva 7, s. 8)",
        "Dragsfjärd Vihityt 1731 (JK626, Kuva 92)",
        "Dragsfjärd Rippikirja 1746–1768 (JK623, Kuva 149, s. 75)"
      ],
      "artifacts": [
        "art-kimito-kyrka",
        "art-dragsfjard-kyrka"
      ],
      "events": [
        {
          "date": "24 jan 1704",
          "year": 1704,
          "type": "Födelse",
          "title": "Född i Tynglax under Stora nordiska kriget",
          "placeId": "dragsfjard",
          "place": "Tynglax Wästergård, Kimito / Dragsfjärd",
          "description": "Son till Lars Eriksson och Margeta Eriksdotter (döpt i moderförsamlingen Kimito).",
          "artifactId": "art-kimito-kyrka"
        },
        {
          "date": "1 nov 1731",
          "year": 1731,
          "type": "Vigsel",
          "title": "Vigsel med Brita Johansdotter från Dalen",
          "placeId": "dragsfjard",
          "place": "Dragsfjärd / Kimito",
          "description": "Gifte sig med rättardottern Brita Johansdotter."
        },
        {
          "date": "18 feb 1775",
          "year": 1775,
          "type": "Död",
          "title": "Avled på Tynglax Wästergård",
          "placeId": "dragsfjard",
          "place": "Tynglax Wästergård, Dragsfjärd",
          "description": "Avled 71 år gammal på släktgården."
        }
      ]
    },
    {
      "id": "brita-johansdotter-dalen",
      "name": "Brita Johansdotter (från Dalen)",
      "shortName": "Brita (Dalen)",
      "initials": "BD",
      "gender": "F",
      "birthYear": 1712,
      "birthDate": "28 september 1712",
      "birthPlace": "Dalen, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "johan-mattsson-dalen",
      "motherId": "barbro-dalen",
      "spouses": [
        "henrik-larsson-tynglax"
      ],
      "branch": "mm",
      "summary": "Dotter till rättaren Johan Mattsson och Barbro i Dalen — född i september 1712, bara året innan ryska trupper ockuperade Finland under Stora ofreden! Gift 1731 med bonden Henrik Larsson på Tynglax Wästergård och mor till Lisa Henriksdotter (f. 1734).",
      "notes": "Födelsenotisen i Dragsfjärd 1712 (SSHY JK626, Kuva 84): 'Dahlen: Rättaren Johan Mattssons och Barbro barn Brijta'.",
      "sources": [
        "Dragsfjärd Syntyneet 1705–1729 (SSHY JK626, Kuva 84)",
        "Dragsfjärd Vihityt 1731 (Kuva 92)",
        "Dragsfjärd Rippikirja 1746–1768 (JK623, Kuva 149)"
      ],
      "events": [
        {
          "date": "28 sep 1712",
          "year": 1712,
          "type": "Födelse",
          "title": "Född i Dalen, Dragsfjärd",
          "placeId": "dragsfjard",
          "place": "Dalen, Dragsfjärd",
          "description": "Dotter till rättaren Johan Mattsson och Barbro."
        }
      ]
    },
    {
      "id": "johan-andersson-nordana",
      "name": "Johan Andersson (Nordanå Wästergård)",
      "shortName": "Johan Andersson",
      "initials": "JA",
      "gender": "M",
      "birthYear": null,
      "birthDate": "ca 1700",
      "birthPlace": "Nordanå, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "kirstin-carlsdotter-nordana"
      ],
      "branch": "mm",
      "summary": "Bonde på Nordanå Wästergård i Dragsfjärd, gift med Kirstin Carlsdotter och far till Erik Johansson (1733–1757).",
      "notes": "På Nordanå 1699–1716 bodde även ett äldre par Johan Andersson & Anna Eriksdotter (möjliga men ännu ej bevisade föräldrar).",
      "sources": [
        "Dragsfjärd Rippikirja 1746–1768 (Nordanå Wästergård, SSHY JK623, Kuva 54, s. 20)",
        "Dragsfjärd Syntyneet 1733 (JK626, Kuva 8)"
      ],
      "events": []
    },
    {
      "id": "kirstin-carlsdotter-nordana",
      "name": "Kirstin Carlsdotter (Nordanå)",
      "shortName": "Kirstin (Nordanå)",
      "initials": "KC",
      "gender": "F",
      "birthYear": null,
      "birthDate": "ca 1700",
      "birthPlace": "Dragsfjärd, Finland",
      "deathYear": 1755,
      "deathDate": "1 september 1755",
      "deathPlace": "Nordanå Wästergård, Dragsfjärd, Finland",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "johan-andersson-nordana"
      ],
      "branch": "mm",
      "summary": "Hustru till bonden Johan Andersson på Nordanå Wästergård och mor till Erik Johansson (f. 1733). Avled den 1 september 1755.",
      "notes": "",
      "sources": [
        "Dragsfjärd Rippikirja 1746–1768 (Nordanå Wästergård, SSHY JK623, Kuva 54, s. 20)"
      ],
      "events": []
    },
    {
      "id": "lars-eriksson-tynglax",
      "name": "Lars Eriksson (Tynglax Wästergård)",
      "shortName": "Lars Eriksson",
      "initials": "LE",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1670-tal",
      "birthPlace": "Tynglax Wästergård, Kimito, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "erik-olofsson-tynglax",
      "motherId": null,
      "spouses": [
        "margeta-eriksdotter-tynglax"
      ],
      "branch": "mm",
      "summary": "Son till Erik Olofsson på Tynglax Wästergård (generation 12 på mormors sida!). Brukade släktgården genom 1690-talets nödår och Stora nordiska kriget. Gift 1:a med Margeta Olofsdotter (d. 1699) och 2:a med Margeta Eriksdotter; far till Henrik Larsson (f. 1704).",
      "notes": "Följd direkt i Kimitos äldsta bevarade husförhörslängd 1699–1716 (SSHY JK598, Kuva 99, s. 101).",
      "sources": [
        "Kemiö Rippikirja 1699–1716 (Tynglax Wästergård, SSHY JK598, Kuva 99, s. 101)",
        "Kemiö Syntyneet 1695–1753 (JK609, Kuva 6 & 7)"
      ],
      "artifacts": [
        "art-kimito-kyrka"
      ],
      "events": [
        {
          "date": "1699–1716",
          "year": 1699,
          "type": "Kyrkbok",
          "title": "Bonde på Tynglax Wästergård under krigsåren",
          "placeId": "dragsfjard",
          "place": "Tynglax Wästergård, Kimito",
          "description": "Införd i Kimitos äldsta husförhörslängd som son till husbonden Erik Olofsson.",
          "artifactId": "art-kimito-kyrka"
        }
      ]
    },
    {
      "id": "margeta-eriksdotter-tynglax",
      "name": "Margeta Eriksdotter (Tynglax)",
      "shortName": "Margeta Eriksdotter",
      "initials": "ME",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1670-tal",
      "birthPlace": "Kimito / Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "lars-eriksson-tynglax"
      ],
      "branch": "mm",
      "summary": "Andra hustru till bonden Lars Eriksson på Tynglax Wästergård (efter 1:a hustrun Margeta Olofsdotters död 1699). Mor till Erik (f. 1701) och Henrik Larsson (f. 1704).",
      "notes": "",
      "sources": [
        "Kemiö Rippikirja 1699–1716 (SSHY JK598, Kuva 99, s. 101)",
        "Kemiö Syntyneet 1704 (JK609, Kuva 7)"
      ],
      "events": []
    },
    {
      "id": "johan-mattsson-dalen",
      "name": "Rättaren Johan Mattsson (Dalen)",
      "shortName": "Rättaren Johan",
      "initials": "JM",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1680-tal",
      "birthPlace": "Dalen, Kimito / Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "matts-mattsson-dalen",
      "motherId": "elin-eriksdotter-dalen",
      "spouses": [
        "barbro-dalen"
      ],
      "branch": "mm",
      "summary": "Rättare (arbetsledare/fogde på herrgård eller större gods) i Dalen i Dragsfjärd i början av 1700-talet! Son till Matts Mattsson och Elin Eriksdotter i Dalen, och far till Brita Johansdotter (f. 28 sep 1712).",
      "notes": "",
      "sources": [
        "Dragsfjärd Syntyneet 1705–1729 (SSHY JK626, Kuva 84)",
        "Kemiö Rippikirja 1699–1716 (Dalen, JK598, Kuva 23, s. 22)"
      ],
      "artifacts": [
        "art-kimito-kyrka"
      ],
      "events": [
        {
          "date": "1712",
          "year": 1712,
          "type": "Yrke",
          "title": "Rättare i Dalen, Dragsfjärd",
          "placeId": "dragsfjard",
          "place": "Dalen, Dragsfjärd",
          "description": "Nämns som 'Rättaren Johan Mattsson' i dottern Britas dopnotis 1712."
        }
      ]
    },
    {
      "id": "barbro-dalen",
      "name": "Barbro (Dalen)",
      "shortName": "Barbro (Dalen)",
      "initials": "BD",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1680-tal",
      "birthPlace": "Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "johan-mattsson-dalen"
      ],
      "branch": "mm",
      "summary": "Hustru till rättaren Johan Mattsson i Dalen, Dragsfjärd och mor till Brita Johansdotter (f. 1712).",
      "notes": "",
      "sources": [
        "Dragsfjärd Syntyneet 1705–1729 (SSHY JK626, Kuva 84)"
      ],
      "events": []
    },
    {
      "id": "erik-olofsson-tynglax",
      "name": "Erik Olofsson (Tynglax Wästergård)",
      "shortName": "Erik Olofsson",
      "initials": "EO",
      "gender": "M",
      "birthYear": 1650,
      "birthDate": "ca 1640–1655",
      "birthPlace": "Tynglax, Kimito, Finland",
      "deathYear": 1715,
      "deathDate": "1715",
      "deathPlace": "Tynglax Wästergård, Kimito / Dragsfjärd, Finland",
      "fatherId": "olof-larsson-tynglax",
      "motherId": null,
      "spouses": [],
      "branch": "mm",
      "summary": "Husbonde på Tynglax Wästergård i Kimito/Dragsfjärd 1681–1700 — bevisligen son till Olof Larsson genom 1686 års dombok (Db 1686 s. 448, citerad i SAY 239 s. 76)! Släkten brukade samma gård i rakt nedstigande led från 1540 ända in på 1860-talet. Avled 1715 under Stora ofreden.",
      "notes": "Står överst i Kimitos äldsta husförhörslängd 1699–1716 (SSHY JK598, Kuva 99) och knyts via SAY 239 s. 76 (Db 1686 s. 448: 'S. Fader Olof Larsson') och SAY 238 s. 68 ('Oluf Larsson med son Erich') rakt ner till 1500-talets Tynglax!",
      "sources": [
        "Kemiö Rippikirja 1699–1716 (SSHY JK598, Kuva 99)",
        "SAY Kemiö 239 (1674–1693, s. 76, cit. Db 1686 s. 448)",
        "SAY Kemiö 238 (s. 68) & 240 (s. 66)"
      ],
      "artifacts": [
        "art-kimito-kyrka"
      ],
      "events": [
        {
          "date": "1681–1700",
          "year": 1681,
          "type": "Gård",
          "title": "Husbonde på Tynglax Wästergård",
          "placeId": "kimito",
          "place": "Tynglax Wästergård, Kimito",
          "description": "Övertog släktgården efter fadern Olof Larsson (bevisat via domboken 1686 s. 448 i SAY).",
          "artifactId": "art-kimito-kyrka"
        },
        {
          "date": "1715",
          "year": 1715,
          "type": "Död",
          "title": "Avled under Stora ofreden",
          "placeId": "dragsfjard",
          "place": "Tynglax Wästergård, Dragsfjärd",
          "description": "Noterad i husförhörslängden som 'Obijt 1715' under den ryska ockupationen av Finland."
        }
      ]
    },
    {
      "id": "matts-mattsson-dalen",
      "name": "Matts Mattsson (Dalen)",
      "shortName": "Matts Mattsson",
      "initials": "MM",
      "gender": "M",
      "birthYear": 1655,
      "birthDate": "ca 1650–1660",
      "birthPlace": "Dalen, Kimito / Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "elin-eriksdotter-dalen"
      ],
      "branch": "mm",
      "summary": "Bonde i Dalen i Kimito/Dragsfjärd (generation 13 på mormors sida!), belagd med hustrun Elin Eriksdotter och sonen Johan Mattsson i Kimitos äldsta husförhörslängd 1699–1716.",
      "notes": "",
      "sources": [
        "Kemiö Rippikirja 1699–1716 (Dalen, SSHY JK598, Kuva 23, s. 22)"
      ],
      "artifacts": [
        "art-kimito-kyrka"
      ],
      "events": [
        {
          "date": "1699",
          "year": 1699,
          "type": "Kyrkbok",
          "title": "Husbonde i Dalen (Kimito 1699)",
          "placeId": "kimito",
          "place": "Dalen, Kimito / Dragsfjärd",
          "description": "Belagd med hustrun Elin Eriksdotter och sonen Johan i 1699 års husförhörslängd.",
          "artifactId": "art-kimito-kyrka"
        }
      ]
    },
    {
      "id": "elin-eriksdotter-dalen",
      "name": "Elin Eriksdotter (Dalen)",
      "shortName": "Elin Eriksdotter",
      "initials": "EE",
      "gender": "F",
      "birthYear": 1655,
      "birthDate": "ca 1650–1660",
      "birthPlace": "Kimito / Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "matts-mattsson-dalen"
      ],
      "branch": "mm",
      "summary": "Hustru till Matts Mattsson i Dalen (generation 13 på mormors sida!) och mor till rättaren Johan Mattsson (belagd i Kimitos husförhörslängd 1699–1716).",
      "notes": "",
      "sources": [
        "Kemiö Rippikirja 1699–1716 (Dalen, SSHY JK598, Kuva 23, s. 22)"
      ],
      "events": []
    },
    {
      "id": "jeppe-larsen-nielsen",
      "name": "Jeppe Larsen Nielsen",
      "shortName": "Jeppe Nielsen",
      "initials": "JN",
      "gender": "M",
      "birthYear": 1847,
      "birthDate": "10 maj 1847",
      "birthPlace": "Fjerritslev, Kollerup sogn, Thisted amt, Danmark",
      "deathYear": 1912,
      "deathDate": "15 mars 1912",
      "deathPlace": "Dronninglund Sygehus (begravd i Melholt), Danmark",
      "fatherId": "niels-christian-larsen",
      "motherId": "ane-jensdatter-kollerup",
      "spouses": [
        "nikoline-jensen"
      ],
      "branch": "mf",
      "summary": "Gårdsägare i Fjerritslev i Vester Han Herred, senare bosatt i Skjellerup och Dronninglund. Gifte sig 1885 med den 17 år yngre Nikoline Jensen från Lild och blev far till Martin Andersen Nielsen (1899). Avled 1912 på Dronninglund Sygehus.",
      "notes": "Född 10 maj 1847 (skrivs 9 maj i FT 1901 och dödboken 1912), döpt 18 maj i Kollerup Kirke. Begravd 22 mars 1912 på Melholt Kirkegård (Aså-Melholt sogn).",
      "sources": [
        "Kollerup Kirkebog 1840–1882 (Link-Lives pa/12-12104804)",
        "Kollerup Ægteviede 1885 (pa/13-4054318)",
        "Aså-Melholt Døde 1912 (pa/11-1120690)",
        "FT 1850, 1860, 1901 & 1911"
      ],
      "artifacts": [
        "art-kollerup-kirke"
      ],
      "events": [
        {
          "date": "10 maj 1847",
          "year": 1847,
          "type": "Födelse",
          "title": "Född i Fjerritslev, Kollerup sogn",
          "placeId": "fjerritslev",
          "place": "Fjerritslev, Kollerup, Danmark",
          "description": "Son till Niels Christian Larsen (Kjeldgaard) och Ane Jensdatter.",
          "artifactId": "art-kollerup-kirke"
        },
        {
          "date": "18 dec 1885",
          "year": 1885,
          "type": "Vigsel",
          "title": "Vigsel med Nikoline Jensen",
          "placeId": "fjerritslev",
          "place": "Kollerup Kirke, Danmark",
          "description": "Gifte sig i Kollerup med Nikoline Jensen från Lild sogn."
        },
        {
          "date": "15 mar 1912",
          "year": 1912,
          "type": "Död",
          "title": "Avled på Dronninglund Sygehus",
          "placeId": "hellevad",
          "place": "Dronninglund / Melholt, Danmark",
          "description": "Avled 64 år gammal och begravdes den 22 mars på Melholt Kirkegård."
        }
      ],
      "photoUrl": "assets/images/kollerup-kirke.jpg",
      "photoFit": "cover"
    },
    {
      "id": "nikoline-jensen",
      "name": "Nikoline Jensen",
      "shortName": "Nikoline",
      "initials": "NJ",
      "gender": "F",
      "birthYear": 1864,
      "birthDate": "28 januari 1864",
      "birthPlace": "Kæret, Lild sogn, Thisted amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "jens-christian-sorensen",
      "motherId": "elisabeth-madsdatter",
      "spouses": [
        "jeppe-larsen-nielsen"
      ],
      "branch": "mf",
      "summary": "Född i Kæret i kustsocknen Lild vid Jammerbugten på norra Jylland. Konfirmerades 1878, gifte sig 1885 i Kollerup Kirke med gårdsägaren Jeppe Larsen Nielsen och blev mor till Martin Andersen Nielsen (f. 1899).",
      "notes": "Följd i folkräkningarna FT 1880 (Lild), FT 1890 (Kollerup) och FT 1911 (Dronninglund).",
      "sources": [
        "Lild Konfirmerede 1878 (Link-Lives pa/14-7407892)",
        "Kollerup Ægteviede 1885 (pa/13-4054319)",
        "FT 1880, 1890 & 1911"
      ],
      "events": [
        {
          "date": "28 jan 1864",
          "year": 1864,
          "type": "Födelse",
          "title": "Född i Kæret, Lild sogn",
          "placeId": "lild",
          "place": "Kæret, Lild, Jammerbugten",
          "description": "Dotter till Jens Christian Sørensen och Elisabeth Madsdatter."
        },
        {
          "date": "18 dec 1885",
          "year": 1885,
          "type": "Vigsel",
          "title": "Vigsel med Jeppe Larsen Nielsen",
          "placeId": "fjerritslev",
          "place": "Kollerup Kirke, Danmark",
          "description": "Gifte sig i Kollerup och bosatte sig i Fjerritslev."
        }
      ]
    },
    {
      "id": "jakob-jorgensen",
      "name": "Jakob Jørgensen",
      "shortName": "Jakob Jørgensen",
      "initials": "JJ",
      "gender": "M",
      "birthYear": 1870,
      "birthDate": "31 mars 1870",
      "birthPlace": "Allerup, Hellevad sogn, Hjørring amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "lars-peter-jorgensen",
      "motherId": "marie-jensdatter-bronderslev",
      "spouses": [
        "johanne-margrethe-larsen"
      ],
      "branch": "mf",
      "summary": "Gårdsägare i Allerup (Hellevad sogn) och därefter i Ny Ravnstrup i Ørum sogn. Gifte sig 1892 med Johanne Margrethe Larsen från Hals och blev far till Sine Jørgensen (f. 1899) samt hennes bröder Lars Peter och Jørgen Peter.",
      "notes": "Döpt 19 juni 1870 i Hellevad Kirke. Vid dottern Sines vigsel 1923 anges han som 'Gaardejer Jakob Jørgensen af Ny Ravnstrup, Ørum Sogn'.",
      "sources": [
        "Hellevad Fødte 1870 (Link-Lives pa/12-11613559)",
        "Hellevad Ægteviede 1892 (pa/13-1037883)",
        "FT 1901 Allerup (pa/9-167618)",
        "Ørum Ægteviede 1923 (bsid=173909)"
      ],
      "events": [
        {
          "date": "31 mar 1870",
          "year": 1870,
          "type": "Födelse",
          "title": "Född i Allerup, Hellevad sogn",
          "placeId": "hellevad",
          "place": "Allerup, Hellevad, Nordjylland",
          "description": "Son till Lars Peter Jørgensen och Marie Jensdatter."
        },
        {
          "date": "1 apr 1892",
          "year": 1892,
          "type": "Vigsel",
          "title": "Vigsel med Johanne Margrethe Larsen",
          "placeId": "hellevad",
          "place": "Hellevad Kirke, Danmark",
          "description": "Gifte sig i Hellevad Kirke och övertog senare gård i Ny Ravnstrup, Ørum sogn."
        }
      ],
      "photoUrl": "assets/images/hellevad-kirke.jpg",
      "photoFit": "cover"
    },
    {
      "id": "johanne-margrethe-larsen",
      "name": "Johanne Margrethe Larsen",
      "shortName": "Johanne Margrethe",
      "initials": "JL",
      "gender": "F",
      "birthYear": 1868,
      "birthDate": "13 maj 1868",
      "birthPlace": "Hals sogn, Kær herred, Ålborg amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "lars-espen-andersen",
      "motherId": "hansine-hansdatter",
      "spouses": [
        "jakob-jorgensen"
      ],
      "branch": "mf",
      "summary": "Född i hamn- och kustsocknen Hals vid Limfjordens mynning i Kattegatt, där hennes farfars far varit skogvaktare och hennes mormor kom från ön Læsø! Gifte sig 1892 i Hellevad med gårdsägaren Jakob Jørgensen och blev mor till Sine Jørgensen (f. 1899).",
      "notes": "Döpt 18 oktober 1868 i Hals Kirke.",
      "sources": [
        "Hals Fødte 1868 (Link-Lives pa/12-71087)",
        "FT 1880 Hals (pa/7-1906979)",
        "Hellevad Ægteviede 1892 (pa/13-1037886)",
        "FT 1901 Allerup"
      ],
      "artifacts": [
        "art-hals-kirke"
      ],
      "events": [
        {
          "date": "13 maj 1868",
          "year": 1868,
          "type": "Födelse",
          "title": "Född i Hals vid Limfjorden",
          "placeId": "hals",
          "place": "Hals, Ålborg amt, Danmark",
          "description": "Dotter till Lars Espen Andersen och Hansine Hansdatter; döpt i Hals Kirke.",
          "artifactId": "art-hals-kirke"
        },
        {
          "date": "1 apr 1892",
          "year": 1892,
          "type": "Vigsel",
          "title": "Vigsel med Jakob Jørgensen",
          "placeId": "hellevad",
          "place": "Hellevad Kirke, Danmark",
          "description": "Gifte sig i Hellevad och blev gårdsägarehustru i Allerup och Ny Ravnstrup."
        }
      ],
      "photoUrl": "assets/images/hals-kirke.jpg",
      "photoFit": "cover"
    },
    {
      "id": "niels-christian-larsen",
      "name": "Niels Christian Larsen (Kjeldgaard)",
      "shortName": "Niels Christian",
      "initials": "NL",
      "gender": "M",
      "birthYear": 1813,
      "birthDate": "25 december 1813",
      "birthPlace": "Kettrup sogn, Vester Han herred, Thisted amt, Danmark",
      "deathYear": 1902,
      "deathDate": "24 oktober 1902",
      "deathPlace": "Thisted Sygehus (begravd i Tved), Danmark",
      "fatherId": "lars-christensen-kettrup",
      "motherId": "maren-jeppesdatter-kettrup",
      "spouses": [
        "ane-jensdatter-kollerup"
      ],
      "branch": "mf",
      "summary": "Född 25 december 1813 i Kettrup sogn (konfirmerad 1828) som son till fästebonden Lars Christensen och Maren Jeppesdatter. Bonde i Fjerritslev i Kollerup sogn (med gårdsnamnet Kjeldgaard), gift 1843 i Kollerup Kirke med Ane Jensdatter — paret tog över svärföräldrarnas gård i Fjerritslev och fick minst sex barn: Marie Kirstine (1844), Jeppe Larsen (1847), Christen (1849), Lars Christian (1851), Jensine Kirstine (1854) och Anne (1856). Avled 24 oktober 1902 vid nästan 89 års ålder.",
      "notes": "Följd genom folkräkningarna FT 1845, 1850, 1860 och 1880 samt dödboken i Tved 1902.",
      "sources": [
        "Kollerup Ægteviede 1843 (Link-Lives pa/13-4095951)",
        "Tved Døde 1902 (pa/11-983840)",
        "FT 1845, 1850, 1860 & 1880",
        "Kettrup konfirmation 1828 (https://link-lives.dk/en/#/pa/14-7127171/related-people)",
        "Rigsarkivet: FT 1845, 1850 & 1860 Fjerritslev, Kollerup (https://link-lives.dk/en/#/life-course/3.0-681029)"
      ],
      "artifacts": [
        "art-kollerup-kirke"
      ],
      "events": [
        {
          "date": "2 jul 1843",
          "year": 1843,
          "type": "Vigsel",
          "title": "Vigsel med Ane Jensdatter",
          "placeId": "fjerritslev",
          "place": "Kollerup Kirke, Danmark",
          "description": "Vigdes i Kollerup Kirke; son till Lars Christensen.",
          "artifactId": "art-kollerup-kirke"
        },
        {
          "date": "1845–1860",
          "year": 1850,
          "type": "Folkräkning",
          "title": "Gårdman Kjeldgaard i Fjerritslev (FT 1845–1860)",
          "placeId": "fjerritslev",
          "place": "Fjerritslev, Kollerup sogn",
          "description": "Bodde i Fjerritslev (husstand 36) med hustrun Ane, sex barn samt svärföräldrarna på undantag 1845.",
          "artifactId": "art-dk-ft1850-fjerritslev"
        },
        {
          "date": "24 okt 1902",
          "year": 1902,
          "type": "Död",
          "title": "Avled nära 90 år gammal",
          "placeId": "fjerritslev",
          "place": "Thisted / Tved, Nordjylland",
          "description": "Begravd på Tved Kirkegård den 31 oktober 1902."
        }
      ],
      "photoUrl": "assets/images/dk-ft1850-fjerritslev-kjeldgaard.jpg",
      "photoFit": "cover"
    },
    {
      "id": "ane-jensdatter-kollerup",
      "name": "Ane Jensdatter (Kollerup)",
      "shortName": "Ane Jensdatter",
      "initials": "AJ",
      "gender": "F",
      "birthYear": 1814,
      "birthDate": "ca 1813–1814",
      "birthPlace": "Kollerup sogn, Thisted amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "jens-christensen-kollerup",
      "motherId": "kirsten-nielsdatter-kollerup",
      "spouses": [
        "niels-christian-larsen"
      ],
      "branch": "mf",
      "summary": "Född ca 1813–1814 i Fjerritslev i Kollerup sogn som dotter till gårdmannen Jens Christensen och Kirsten Nielsdatter. Gift 1843 i Kollerup Kirke med Niels Christian Larsen Kjeldgaard från grannsocknen Kettrup; paret brukade hennes föräldrars gård i Fjerritslev och fick minst sex barn, bl.a. Jeppe Larsen Nielsen (1847).",
      "notes": "",
      "sources": [
        "Kollerup Ægteviede 1843 (Link-Lives pa/13-4095951)",
        "FT 1850 (pa/5-1154405) & FT 1860 (pa/6-1375591)",
        "Rigsarkivet / Link-Lives: FT 1834 & FT 1845 Fjerritslev, Kollerup (https://link-lives.dk/en/#/pa/4-1163765/related-people)"
      ],
      "events": []
    },
    {
      "id": "jens-christian-sorensen",
      "name": "Jens Christian Sørensen",
      "shortName": "Jens Christian",
      "initials": "JS",
      "gender": "M",
      "birthYear": 1814,
      "birthDate": "30 september 1814",
      "birthPlace": "Hillerslev sogn, Thisted amt, Danmark",
      "deathYear": 1893,
      "deathDate": "27 mars 1893",
      "deathPlace": "Kjæret, Lild sogn, Thisted amt, Danmark",
      "fatherId": "soren-christian-jensen-soe",
      "motherId": "kirsten-marie-larsdatter-hillerslev",
      "spouses": [
        "elisabeth-madsdatter"
      ],
      "branch": "mf",
      "summary": "Smed och husman på Kjæret i Lild sogn — nu 100 % kyrkboksbelagd ända tillbaka till sin födelse i Hillerslev! Född och hemdöpt 30 september 1814 (kyrkdöpt 1 januari 1815) i Hillerslev sogn, Thisted amt, som son till husmannen Søren Christian Jensen Søe och Kirsten Marie Larsdatter. Var först gift med Mette Kathrine Pedersdatter (död 6 dec 1849 på Kjæret, 46½ år), och gifte 2 juni 1850 om sig i Lild kirke ('35½ Aar, Huusmand og Smed paa Kjeret') med Elisabeth Madsdatter från Tømmerby. Avled 27 mars 1893 på Kjæret.",
      "notes": "Tidigare gift 1836 i Lild med Mette Katrine Pedersdatter. Begravd 4 april 1893 i Lild.",
      "sources": [
        "Lild Døde 1893 (Link-Lives pa/11-1772481)",
        "FT 1860 & FT 1880 Lild (pa/7-1586180)",
        "Rigsarkivet / Link-Lives: FT 1850, 1855 & 1860 Lild samt dödsnotis 1893 (https://link-lives.dk/en/#/life-course/3.0-1648520)",
        "Rigsarkivet Arkivalieronline: Hillerslev Sogn Fødte Mænd 1814–1832, opslag 6/52, nr 8 (f. 30 sep 1814, bild 75975243)",
        "Rigsarkivet Arkivalieronline: Lild Sogn Viede 1844–1862, opslag 5/20, nr 6 (vigsel 2 jun 1850, bild 75970203)"
      ],
      "events": [
        {
          "date": "30 september 1814",
          "year": 1814,
          "type": "Födelse",
          "title": "Född i Hillerslev sogn, Thisted amt",
          "placeId": "lild",
          "place": "Hillerslev sogn, Thisted amt",
          "description": "Hemdöpt 30 sep 1814 och kyrkdöpt 1 jan 1815 som son till Huusmand Søren Jensen Söe och Kirsten Marie Larsdatter i Hillerslev.",
          "artifactId": "art-dk-hillerslev-1814"
        },
        {
          "date": "1850–1860",
          "year": 1850,
          "type": "Yrke",
          "title": "Smed i Kjæret & Vesten Bjerget, Lild (FT 1850–1860)",
          "placeId": "lild",
          "place": "Kjæret, Lild sogn, Thisted amt",
          "description": "Antecknad som 'husfader, smed' i Kjæret (änkling 1850, omgift före 1855 med Elisabeth Madsdatter)."
        },
        {
          "date": "2 juni 1850",
          "year": 1850,
          "type": "Vigsel",
          "title": "Andra vigseln i Lild kirke med Elisabeth Madsdatter",
          "placeId": "lild",
          "place": "Lild sogn, Thisted amt",
          "description": "Enkemand Jens Christian Sørensen (35½ år, Huusmand og Smed paa Kjeret) vigdes 2 juni 1850 med Elisabeth Madsdatter (25½ år, dotter till avlidne gårdmannen Mads Pedersen i Tømmerby)."
        },
        {
          "date": "27 mar 1893",
          "year": 1893,
          "type": "Död",
          "title": "Avled i Kjæret, Lild sogn",
          "placeId": "lild",
          "place": "Kjæret, Lild, Jammerbugten",
          "description": "Avled 78 år gammal drygt ett år efter hustrun Elisabeth."
        }
      ],
      "photoUrl": "assets/images/dk-hillerslev-1814-jens.jpg",
      "photoFit": "cover"
    },
    {
      "id": "elisabeth-madsdatter",
      "name": "Elisabeth Madsdatter",
      "shortName": "Elisabeth",
      "initials": "EM",
      "gender": "F",
      "birthYear": 1824,
      "birthDate": "27 oktober 1824",
      "birthPlace": "Tømmerby sogn, Vester Han herred, Thisted amt, Danmark",
      "deathYear": 1892,
      "deathDate": "18 januari 1892",
      "deathPlace": "Kjæret, Lild sogn, Thisted amt, Danmark",
      "fatherId": "mads-pedersen-frandsen",
      "motherId": "anne-kirstine-madsdatter",
      "spouses": [
        "jens-christian-sorensen"
      ],
      "branch": "mf",
      "summary": "Född i Tømmerby i Vester Han Herred som dotter till Mads Pedersen Frandsen och Anne Kirstine Madsdatter. Flyttade 1840 från Tømmerby, blev hustru i Kjæret i grannsocknen Lild och mor till Nikoline Jensen (f. 1864).",
      "notes": "Konfirmerad 1839 i Tømmerby; utflyttad 2 maj 1840. Begravd 26 januari 1892 i Lild.",
      "sources": [
        "Tømmerby Konfirmerede 1839 (Link-Lives pa/14-6972712)",
        "Lild Døde 1892 (pa/11-1772977)",
        "FT 1880 Lild"
      ],
      "events": [
        {
          "date": "27 okt 1824",
          "year": 1824,
          "type": "Födelse",
          "title": "Född i Tømmerby, Nordjylland",
          "placeId": "lild",
          "place": "Tømmerby, Vester Han herred",
          "description": "Dotter till Mads Pedersen Frandsen och Anne Kirstine Madsdatter."
        },
        {
          "date": "18 jan 1892",
          "year": 1892,
          "type": "Död",
          "title": "Avled i Kjæret, Lild sogn",
          "placeId": "lild",
          "place": "Kjæret, Lild, Jammerbugten",
          "description": "Begravd i Lild 26 januari 1892."
        }
      ]
    },
    {
      "id": "lars-peter-jorgensen",
      "name": "Lars Peter Jørgensen",
      "shortName": "Lars Peter",
      "initials": "LJ",
      "gender": "M",
      "birthYear": 1836,
      "birthDate": "20 februari 1836",
      "birthPlace": "Horsens sogn, Kær herred, Ålborg amt, Danmark",
      "deathYear": 1911,
      "deathDate": "12 mars 1911",
      "fatherId": "jorgen-sorensen-horsens",
      "motherId": "maren-jensdatter-horsens",
      "spouses": [
        "marie-jensdatter-bronderslev"
      ],
      "branch": "mf",
      "summary": "Född 20 februari 1836 i Horsens sogn norr om Ålborg och bosatt i Allerup i Hellevad sogn, där han med hustrun Marie Jensdatter (f. 1826 i Øster Brønderslev) fick sönerna Jens Peter (1864), Jørgen Peter (1868) och gårdsägaren Jakob Jørgensen (1870). I FT 1901 bodde båda makarna på undantag hos sonen Jakob i Allerup; Lars Peter avled där som änkling den 12 mars 1911 vid 75 års ålder.",
      "notes": "Döpt 4 april 1836 i Horsens Kirke (Kær herred, Ålborg amt).",
      "sources": [
        "Horsens Fødte 1836 (Link-Lives pa/12-45509)",
        "FT 1840 Horsens (pa/3-1170614)",
        "FT 1901 Allerup (pa/9-167624)",
        "Rigsarkivet: Dödsnotis 12 mar 1911 Allerup (https://cs.rigsarkivet.dk/picture/view-values/1842759?highlight_post_id=0)",
        "Rigsarkivet / Link-Lives: FT 1880, 1890 & 1901 Hellevad (https://link-lives.dk/en/#/pa/9-167625/related-people)"
      ],
      "events": [
        {
          "date": "20 feb 1836",
          "year": 1836,
          "type": "Födelse",
          "title": "Född i Horsens sogn, Ålborg amt",
          "placeId": "hals",
          "place": "Horsens sogn, Kær herred",
          "description": "Son till Jørgen Sørensen och Maren Jensdatter."
        },
        {
          "date": "12 mars 1911",
          "year": 1911,
          "type": "Död",
          "title": "Avled i Allerup vid 75 års ålder",
          "placeId": "hellevad",
          "place": "Allerup, Hellevad sogn",
          "description": "Avled den 12 mars 1911 i Allerup som änkling och undantagsman ('Enkemand, Aftægtsmand')."
        }
      ],
      "deathPlace": "Allerup, Hellevad sogn, Hjørring amt, Danmark"
    },
    {
      "id": "marie-jensdatter-bronderslev",
      "name": "Marie Jensdatter",
      "shortName": "Marie Jensdatter",
      "initials": "MJ",
      "gender": "F",
      "birthYear": 1826,
      "birthDate": "16 juni 1826",
      "birthPlace": "Øster Brønderslev sogn, Hjørring amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "jens-jacobsen-bronderslev",
      "motherId": "zidsel-marianne-hansdatter",
      "spouses": [
        "lars-peter-jorgensen"
      ],
      "branch": "mf",
      "summary": "Född exakt den 16 juni 1826 i Øster Brønderslev sogn (Hjørring amt) som dotter till husmannen Jens Jacobsen (f. ca 1774) och Zidsel Marianne Hansdatter (f. ca 1787). Vigd 1863 med Lars Peter Jørgensen (senaste bostad före flytten: Hvilshøjgaard), bosatt i Allerup i Hellevad sogn och mor till Jens Peter (1864), Jørgen Peter (1868) och Jakob Jørgensen (1870). Levde ännu i FT 1901 hos sonen Jakob.",
      "notes": "Bekräftad på exakt dag: Hellevad FT 1901 (9-167626) anger födelsedatum 16 juni 1826 i Øster Brønderslev, vilket exakt motsvarar dopnotisen 16 juni 1826 i Øster Brønderslev (12-11259984) för dottern till Jens Jacobsen & Zidsel Marianne Hansdatter (den andra 1826/27-kandidaten var född 4 feb 1827 och är avförd).",
      "sources": [
        "FT 1901 Allerup, Hellevad (Link-Lives pa/9-167624)",
        "Hellevad Ægteviede 1892 (pa/13-1037885)",
        "Rigsarkivet / Link-Lives: FT 1901 Hellevad & Jakobs konfirmation 1884 (https://link-lives.dk/en/#/pa/9-167625/related-people)",
        "Rigsarkivet / Link-Lives: Øster Brønderslev födelsebok 16 jun 1826 (12-11259984) & FT 1901 Hellevad (9-167626)"
      ],
      "events": []
    },
    {
      "id": "lars-espen-andersen",
      "name": "Lars Espen Andersen",
      "shortName": "Lars Espen",
      "initials": "LA",
      "gender": "M",
      "birthYear": 1827,
      "birthDate": "4 januari 1827",
      "birthPlace": "Hals sogn, Kær herred, Ålborg amt, Danmark",
      "deathYear": 1912,
      "deathDate": "30 juli 1912",
      "deathPlace": "Hals, Ålborg amt, Danmark",
      "fatherId": "anders-espensen-hals",
      "motherId": "ingeborg-madsdatter-hals",
      "spouses": [
        "hansine-hansdatter"
      ],
      "branch": "mf",
      "summary": "Levde hela sitt 85-åriga liv i kustsocknen Hals vid Limfjordens inlopp. Uppkallad efter sin farfar, skogvaktaren Espen Pedersen. Gifte sig i Hals Kirke 1850 med Hansine Hansdatter och blev far till Johanne Margrethe Larsen (f. 1868).",
      "notes": "",
      "sources": [
        "Hals Ægteviede 1850 (Rigsarkivet bsid=163298, opslag 101, nr 2)",
        "Hals Døde 1912 (Link-Lives pa/11-3846772)",
        "FT 1860 & FT 1880 Hals"
      ],
      "artifacts": [
        "art-hals-kirke"
      ],
      "events": [
        {
          "date": "4 jan 1827",
          "year": 1827,
          "type": "Födelse",
          "title": "Född i Hals vid Limfjorden",
          "placeId": "hals",
          "place": "Hals sogn, Ålborg amt",
          "description": "Son till Anders Espensen och Ingeborg Madsdatter."
        },
        {
          "date": "27 feb 1850",
          "year": 1850,
          "type": "Vigsel",
          "title": "Vigsel med Hansine Hansdatter i Hals Kirke",
          "placeId": "hals",
          "place": "Hals Kirke, Danmark",
          "description": "Vigd i Hals Kirke med Hansine Hansdatter från Dronninglund.",
          "artifactId": "art-hals-kirke"
        },
        {
          "date": "30 jul 1912",
          "year": 1912,
          "type": "Död",
          "title": "Avled 85 år gammal i Hals",
          "placeId": "hals",
          "place": "Hals, Ålborg amt, Danmark",
          "description": "Avled i sin hemförsamling vid Limfjordens mynning."
        }
      ],
      "photoUrl": "assets/images/hals-kirke.jpg",
      "photoFit": "cover"
    },
    {
      "id": "hansine-hansdatter",
      "name": "Hansine Hansdatter",
      "shortName": "Hansine",
      "initials": "HH",
      "gender": "F",
      "birthYear": 1824,
      "birthDate": "23 juni 1824",
      "birthPlace": "Dronninglund sogn, Hjørring amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "hans-hansen-dronninglund",
      "motherId": "barbara-larsdatter-laeso",
      "spouses": [
        "lars-espen-andersen"
      ],
      "branch": "mf",
      "summary": "Född och döpt den 23 juni 1824 i Dronninglund sogn (Hjørring amt) som dotter till Hans Hansen och Læsø-födda Barbara Larsdatter (f. ca 1781–1783, som bodde i Hørmen i Bolle Skov). Flyttade 1846 till Hals, vigdes den 27 februari 1850 i Hals kyrka med daglejaren Lars Espen Andersen (1827–1912) i Aalbækhusene och födde nio barn (sju levde ännu 1901!), bl.a. Johanne Margrethe Larsen (1868).",
      "notes": "Dronninglunds dopbok 23 juni 1824 (12-11572840) anger fadern som Hans Hansen (vid konfirmationerna 1828/1832 står patronymikonet Hans Jensen). FT 1901 anger födelsedatum 24 jun 1825, men dopboken 1824 och FT 1834–1860 bekräftar 1824.",
      "sources": [
        "Dronninglund Fødte 1824 (Link-Lives pa/12-11572840)",
        "Hals Ægteviede 1850 (bsid=163298, opslag 101)",
        "FT 1834, 1845, 1860 & 1880",
        "Rigsarkivet / Link-Lives: Dronninglund födelsebok 23 jun 1824 (12-11572840) & vigsel 27 feb 1850 Hals (13-39583)"
      ],
      "artifacts": [
        "art-hals-kirke"
      ],
      "events": [
        {
          "date": "23 jun 1824",
          "year": 1824,
          "type": "Födelse",
          "title": "Född i Dronninglund på midsommarafton",
          "placeId": "hellevad",
          "place": "Dronninglund sogn, Nordjylland",
          "description": "Dotter till Hans Hansen och Barbara Larsdatter (från ön Læsø)."
        },
        {
          "date": "27 feb 1850",
          "year": 1850,
          "type": "Vigsel",
          "title": "Vigsel med Lars Espen Andersen",
          "placeId": "hals",
          "place": "Hals Kirke, Danmark",
          "description": "Bosatte sig med familjen i Hals.",
          "artifactId": "art-hals-kirke"
        },
        {
          "date": "27 februari 1850",
          "year": 1850,
          "type": "Vigsel",
          "title": "Vigsel i Hals kyrka med Lars Espen Andersen",
          "placeId": "hals",
          "place": "Hals sogn, Ålborg amt",
          "description": "Vigd 27 februari 1850 med Lars Espen Andersen; paret bosatte sig i Aalbækhusene i Hals och fick nio barn."
        }
      ]
    },
    {
      "id": "lars-christensen-kettrup",
      "name": "Lars Christensen (Kettrup)",
      "shortName": "Lars Christensen",
      "initials": "LC",
      "gender": "M",
      "birthYear": 1773,
      "birthDate": "ca 1773",
      "birthPlace": "Vester Han herred, Nordjylland, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "maren-jeppesdatter-kettrup"
      ],
      "branch": "mf",
      "summary": "Fästebonde ('Fæstegaardmand') i Kettrup sogn i Vester Han Herred, född ca 1773 (troligen den 27-årige ogifte drängen Laurs Christensen i Kiættrup Bye i FT 1801). Gift med Maren Jeppesdatter (f. ca 1781) och far till Niels Christian Larsen Kjeldgaard (f. 25 dec 1813), morfars raka fädernelinje!",
      "notes": "",
      "sources": [
        "Kollerup Ægteviede 1843 (Link-Lives pa/13-4095952)",
        "Rigsarkivet / Link-Lives: FT 1834 Kettrup sogn (https://link-lives.dk/en/#/pa/2-904958/related-people)"
      ],
      "events": [
        {
          "date": "1834",
          "year": 1834,
          "type": "Folkräkning",
          "title": "Fästebonde i Kettrup (FT 1834)",
          "placeId": "fjerritslev",
          "place": "Kettrup sogn, Thisted amt",
          "description": "Fæstegaardmand i Kettrup med hustrun Maren Jeppesdatter (f. ca 1781) och sonen Niels Christian (f. 1813)."
        }
      ]
    },
    {
      "id": "jens-christensen-kollerup",
      "name": "Jens Christensen (Kollerup)",
      "shortName": "Jens Christensen",
      "initials": "JC",
      "gender": "M",
      "birthYear": 1765,
      "birthDate": "ca 1765–1773",
      "birthPlace": "Kollerup sogn, Nordjylland, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "kirsten-nielsdatter-kollerup"
      ],
      "branch": "mf",
      "summary": "Gårdman i Fjerritslev i Kollerup sogn (Vester Han herred, Thisted amt), gift med Kirsten Nielsdatter (f. ca 1775–1780). Far till Ane Jensdatter (f. ca 1813–1814), som tillsammans med maken Niels Christian Larsen Kjeldgaard tog över gården medan Jens och Kirsten bodde kvar på undantag ('aftægtsfolk') i FT 1845.",
      "notes": "",
      "sources": [
        "Kollerup Ægteviede 1843 (Link-Lives pa/13-4095954)",
        "Rigsarkivet / Link-Lives: FT 1834 & FT 1845 Fjerritslev, Kollerup (https://link-lives.dk/en/#/pa/2-905353/related-people)"
      ],
      "events": [
        {
          "date": "1834–1845",
          "year": 1834,
          "type": "Folkräkning",
          "title": "Gårdman & undantagsman i Fjerritslev",
          "placeId": "fjerritslev",
          "place": "Fjerritslev, Kollerup sogn",
          "description": "Gårdman i Fjerritslev (FT 1834) och undantagsman hos dottern Ane och mågen Niels Christian 1845."
        }
      ]
    },
    {
      "id": "mads-pedersen-frandsen",
      "name": "Mads Pedersen Frandsen",
      "shortName": "Mads Frandsen",
      "initials": "MF",
      "gender": "M",
      "birthYear": 1791,
      "birthDate": "döpt 13 juni 1791",
      "birthPlace": "Langvad, Tømmerby sogn, Thisted amt, Danmark",
      "deathYear": 1846,
      "deathDate": "1846",
      "fatherId": "peder-madsen-langvad",
      "motherId": "elisabeth-madsdatter-langvad",
      "spouses": [
        "anne-kirstine-madsdatter"
      ],
      "branch": "mf",
      "summary": "Gårdman i Tømmerby ('Mads Pedersen Langvad / Frandsen') — nu 100 % belagd med föräldrar i Tømmerby originalkyrkbok! Döpt 13 juni 1791 i Langvad, Tømmerby sogn, som son till Peder Madsen och Elisabeth Madsdatter (med mostern Maren Madsdatter i Tømmerby som fadder — samma moster han bodde hos i FT 1801). Vigdes 28 mars 1817 i Tømmerby (25 år, 'Gaardmand i Tømmerbye') med Anne Kirstine Madsdatter (30 år, piga i Kjerup). Avled 1846.",
      "notes": "",
      "sources": [
        "Tømmerby Konfirmerede 1839 (Link-Lives pa/14-6972712)",
        "Lild Døde 1892 (pa/11-1772977)",
        "Rigsarkivet / Link-Lives: FT 1801, FT 1834 & FT 1840 Tømmerby sogn (https://link-lives.dk/en/#/pa/2-906014/related-people)",
        "Rigsarkivet / Link-Lives: Vigsel 28 mar 1817 (13-3966322) & dödsnotis 1846 Tømmerby (11-5625783)",
        "Rigsarkivet Arkivalieronline: Tømmerby–Lild Enesteministerialbog 1728–1810, opslag 115/322 (dop 13 jun 1791, bild 91413850)",
        "Rigsarkivet Arkivalieronline: Tømmerby Sogn Viede 1815–1844, opslag 1/26, nr 1 (vigsel 28 mar 1817, bild 75969258)"
      ],
      "events": [
        {
          "date": "13 juni 1791",
          "year": 1791,
          "type": "Dop",
          "title": "Döpt i Tømmerby kyrka (Langvad)",
          "placeId": "lild",
          "place": "Langvad, Tømmerby sogn",
          "description": "'Peder Mads. og H: Elisabeth Madsd. i Langvad 1 Søn: Mads' (13 juni 1791).",
          "artifactId": "art-dk-tommerby-1791"
        },
        {
          "date": "28 mars 1817",
          "year": 1817,
          "type": "Vigsel",
          "title": "Vigsel i Tømmerby med Anne Kirstine Madsdatter",
          "placeId": "lild",
          "place": "Tømmerby sogn, Thisted amt",
          "description": "Vigd 28 mars 1817 under namnet Mads Pedersen Langvad."
        },
        {
          "date": "1834–1840",
          "year": 1834,
          "type": "Folkräkning",
          "title": "Gårdman i Tømmerby Bye (FT 1834 & 1840)",
          "placeId": "lild",
          "place": "Tømmerby sogn, Thisted amt",
          "description": "Antecknad som gårdman med sex barn, däribland Elisabeth Madsdatter (f. 1824), i Tømmerby Bye."
        }
      ],
      "deathPlace": "Tømmerby sogn, Thisted amt, Danmark",
      "photoUrl": "assets/images/dk-tommerby-1791-mads.jpg",
      "photoFit": "cover"
    },
    {
      "id": "anne-kirstine-madsdatter",
      "name": "Anne Kirstine Madsdatter",
      "shortName": "Anne Kirstine",
      "initials": "AM",
      "gender": "F",
      "birthYear": 1786,
      "birthDate": "döpt 26 februari 1786",
      "birthPlace": "Kierup, Tømmerby sogn, Thisted amt, Danmark",
      "deathYear": 1827,
      "deathDate": "9 april 1827",
      "fatherId": "mads-nielsen-kierup",
      "motherId": "karen-jensdatter-kierup",
      "spouses": [
        "mads-pedersen-frandsen"
      ],
      "branch": "mf",
      "summary": "Döpt 26 februari 1786 (fastlagssöndagen Estomihi) i Kierup, Tømmerby sogn, som dotter till Mads Nielsen och Karen Jensdatter — en dopnotis som 100 % bevisar föräldraledet (som tidigare bara var troligt via folkräkningar!). Vigdes 28 mars 1817 i Tømmerby med gårdmannen Mads Pedersen Langvad/Frandsen och avled 9 april 1827.",
      "notes": "",
      "sources": [
        "Tømmerby Konfirmerede 1839 (Link-Lives pa/14-6972712)",
        "Lild Døde 1892 (pa/11-1772977)",
        "Link-Lives: Tømmerby sogn dödsregister 1827 & FT 1834 (https://link-lives.dk/en/#/pa/2-906014/related-people)",
        "Rigsarkivet / Link-Lives: Vigsel 28 mar 1817 (13-3966322) & dödsnotis 9 apr 1827 Tømmerby (11-5423375)",
        "Rigsarkivet Arkivalieronline: Tømmerby–Lild Enesteministerialbog 1728–1810, opslag 110/322 (dop 26 feb 1786, bild 91413845)",
        "Rigsarkivet Arkivalieronline: Tømmerby Sogn Viede 1815–1844, opslag 1/26, nr 1 (vigsel 28 mar 1817, bild 75969258)"
      ],
      "events": [
        {
          "date": "26 februari 1786",
          "year": 1786,
          "type": "Dop",
          "title": "Döpt i Tømmerby kyrka (Kierup)",
          "placeId": "lild",
          "place": "Kierup, Tømmerby sogn",
          "description": "'d: 26 Febr: 1786: Mads Nielsen og H: Karen Jensd. i Kierup 1 Datter: Anne Kirstine'.",
          "artifactId": "art-dk-tommerby-1786"
        }
      ],
      "deathPlace": "Tømmerby sogn, Thisted amt, Danmark",
      "photoUrl": "assets/images/dk-tommerby-1786-annekirstine.jpg",
      "photoFit": "cover"
    },
    {
      "id": "jorgen-sorensen-horsens",
      "name": "Jørgen Sørensen",
      "shortName": "Jørgen Sørensen",
      "initials": "JS",
      "gender": "M",
      "birthYear": 1790,
      "birthDate": "ca 1789–1790",
      "birthPlace": "Kinderup, Horsens sogn, Ålborg amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "soren-jorgensen-kinderup",
      "motherId": "anne-christensdatter-kinderup",
      "spouses": [
        "maren-jensdatter-horsens"
      ],
      "branch": "mf",
      "summary": "Uppvuxen i byn Kinderup i Horsens sogn (Kær herred) som son till husmannen Søren Jørgensen. Gifte sig i december 1821 med Maren Jensdatter och blev far till Lars Peter Jørgensen (f. 1836).",
      "notes": "Följd genom fyra folkräkningar i Horsens sogn: FT 1801, 1834, 1840 och 1845.",
      "sources": [
        "Horsens Ægteviede 1821 (Link-Lives pa/13-6746)",
        "FT 1801 Kinderup (pa/1-897226)",
        "FT 1834, 1840 & 1845 Horsens"
      ],
      "events": [
        {
          "date": "21 dec 1821",
          "year": 1821,
          "type": "Vigsel",
          "title": "Vigsel med Maren Jensdatter",
          "placeId": "hals",
          "place": "Horsens sogn, Ålborg amt",
          "description": "Gifte sig mitt i vintern 1821 i Horsens Kirke."
        }
      ]
    },
    {
      "id": "maren-jensdatter-horsens",
      "name": "Maren (Anne) Jensdatter",
      "shortName": "Maren Jensdatter",
      "initials": "MJ",
      "gender": "F",
      "birthYear": 1794,
      "birthDate": "22 september 1794",
      "birthPlace": "Horsens sogn, Ålborg amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "jens-jensen-blok",
      "motherId": "marie-jensdatter-horsens",
      "spouses": [
        "jorgen-sorensen-horsens"
      ],
      "branch": "mf",
      "summary": "Född 22 september och döpt 28 september 1794 i Horsens sogn (Kær herred, Ålborg amt — direkt verifierad i Horsens originalkyrkbok!) som dotter till Jens Jensen Bloch och Marie/Maren Jensdatter i Horsens. Vigd 21 december 1821 i Horsens kyrka med Jørgen Sørensen; mor till bl.a. Lars Peter Jørgensen (1836). Som änka 1850 ägde hon gården i Hallund ('Eier af Gaarden').",
      "notes": "",
      "sources": [
        "Horsens Ægteviede 1821 (Link-Lives pa/13-6747)",
        "FT 1845 Horsens (pa/4-1407573)",
        "Rigsarkivet / Link-Lives: Vigsel 21 dec 1821 Horsens (13-6747), FT 1834–1845 Horsens & FT 1850/1860 Hallund",
        "Rigsarkivet Arkivalieronline: Horsens Enesteministerialbog 1770–1815, opslag 29/111 (född 22 sep, döpt 28 sep 1794, bild 97151504)"
      ],
      "events": [
        {
          "date": "22 september 1794",
          "year": 1794,
          "type": "Födelse",
          "title": "Född & döpt i Horsens (originalkyrkbok nr 5)",
          "placeId": "hals",
          "place": "Horsens sogn, Ålborg amt",
          "description": "Född 22 sep och döpt 28 sep 1794 som dotter till Jens Jensen Bloch och Maren/Marie Jensdatter.",
          "artifactId": "art-dk-horsens-1794"
        },
        {
          "date": "21 december 1821",
          "year": 1821,
          "type": "Vigsel",
          "title": "Vigsel i Horsens kyrka med Jørgen Sørensen",
          "placeId": "hals",
          "place": "Horsens sogn, Ålborg amt",
          "description": "Vigd 21 december 1821 vid 27 års ålder med Jørgen Sørensen."
        }
      ]
    },
    {
      "id": "anders-espensen-hals",
      "name": "Anders Espensen",
      "shortName": "Anders Espensen",
      "initials": "AE",
      "gender": "M",
      "birthYear": 1798,
      "birthDate": "ca 1798",
      "birthPlace": "Syndre Skovhuus, Hals sogn, Ålborg amt, Danmark",
      "deathYear": 1834,
      "deathDate": "före 1834",
      "fatherId": "espen-pedersen-hals",
      "motherId": "kiersten-jensdatter-hals",
      "spouses": [
        "ingeborg-madsdatter-hals"
      ],
      "branch": "mf",
      "summary": "Son till skogvaktaren Espen Pedersen i Syndre Skovhuus i Hals sogn. Gifte sig 1824 i Hals med Ingeborg Madsdatter och blev far till Lars Espen Andersen (1827–1912).",
      "notes": "",
      "sources": [
        "FT 1801 Syndre Skovhuus, Hals (Link-Lives pa/1-879365)",
        "Hals Ægteviede 1824 (pa/13-39066)",
        "Hals Døde 1912 (pa/11-3846772)",
        "Rigsarkivet / Link-Lives: FT 1801 & FT 1834 Hals sogn (https://link-lives.dk/en/#/pa/2-1069522/related-people)"
      ],
      "artifacts": [
        "art-hals-kirke"
      ],
      "events": [
        {
          "date": "1824",
          "year": 1824,
          "type": "Vigsel",
          "title": "Vigsel med Ingeborg Madsdatter i Hals",
          "placeId": "hals",
          "place": "Hals Kirke, Danmark",
          "description": "Gifte sig i Hals och fick sonen Lars Espen 1827.",
          "artifactId": "art-hals-kirke"
        }
      ],
      "deathPlace": "Hals sogn, Ålborg amt, Danmark"
    },
    {
      "id": "ingeborg-madsdatter-hals",
      "name": "Ingeborg (Ingeborre) Madsdatter",
      "shortName": "Ingeborg",
      "initials": "IM",
      "gender": "F",
      "birthYear": 1798,
      "birthDate": "ca 1798",
      "birthPlace": "Hals-trakten, Nordjylland, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": "karen-larsdatter-hals",
      "spouses": [
        "anders-espensen-hals"
      ],
      "branch": "mf",
      "summary": "Född ca 1798 i Hals Bye som dotter till den jordlösa huskvinnan Karen Larsdatter (f. ca 1757). Gift med skogvaktarsonen Anders Espensen — som gick bort tidigt redan före 1834! Som ung änka med fem barn (Peder 1825, Lars Espen 1827, Ane Magrethe 1829, Madsine Cathrine 1832 och Anders 1834) kämpade hon ensam i Hals: 1834 och 1845–1850 försörjde hon familjen genom handarbete ('lever af hænders gerninger') och ägde sitt eget lilla hus, med tillfälligt fattigunderstöd 1840.",
      "notes": "",
      "sources": [
        "Hals Ægteviede 1824 (Link-Lives pa/13-39066)",
        "Hals Døde 1912 (pa/11-3846772)",
        "Rigsarkivet / Link-Lives: FT 1801, 1834, 1840, 1845 & 1850 Hals sogn (https://link-lives.dk/en/#/pa/2-1069522/related-people)"
      ],
      "events": [
        {
          "date": "1834–1850",
          "year": 1834,
          "type": "Folkräkning",
          "title": "Ung änka med fem barn i Hals (FT 1834–1850)",
          "placeId": "hals",
          "place": "Hals Bye, Ålborg amt",
          "description": "Redan änka 1834; försörjde barnen genom handarbete i sitt eget hus i Hals Bye."
        }
      ]
    },
    {
      "id": "hans-hansen-dronninglund",
      "name": "Hans Hansen (Dronninglund)",
      "shortName": "Hans Hansen",
      "initials": "HH",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1780–1790-tal",
      "birthPlace": "Dronninglund, Nordjylland, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "barbara-larsdatter-laeso"
      ],
      "branch": "mf",
      "summary": "Gift med Læsø-födda Barbara Larsdatter i Dronninglund (Bolle Skov) och far till Hansine Hansdatter (f. 1824).",
      "notes": "",
      "sources": [
        "Dronninglund Fødte 1824 (Link-Lives pa/12-11572840)",
        "FT 1834 Bolle Skov, Dronninglund (pa/2-117705)"
      ],
      "events": []
    },
    {
      "id": "barbara-larsdatter-laeso",
      "name": "Barbara Larsdatter (från Læsø)",
      "shortName": "Barbara (Læsø)",
      "initials": "BL",
      "gender": "F",
      "birthYear": 1778,
      "birthDate": "döpt 15 november 1778",
      "birthPlace": "Vesterø sogn, ön Læsø, Danmark",
      "deathYear": 1845,
      "deathDate": "13 juli 1845",
      "deathPlace": "Dronninglund sogn, Hjørring amt, Danmark",
      "fatherId": "lars-larsen-dam",
      "motherId": "giertrud-hansdatter-laeso",
      "spouses": [
        "hans-hansen-dronninglund"
      ],
      "branch": "mf",
      "summary": "Född ca 1779–1783 på ön Læsø i Kattegatt (dotter till fiskaren och husmannen Lars Larsen Dam & Gjertrud Margrete Hansdatter i Vesterø, FT 1787 Læsø). Flyttade över till fastlandet i Dronninglund, där hon som änka i FT 1834 bodde i huset Hørmen i Bolle Skov med 10-åriga dottern Hansine och försörjde sig genom att spinna ('ernærer sig ved spinde'). I FT 1845 bodde hon hos sonen Lars Hansen (med explicit födelseort Læsø!) och avled i Dronninglund den 13 juli 1845 (begravd 20 juli).",
      "notes": "Döpt Dom. 22 p. Trinitatis 1778 (15 nov) i Vesterø (Rigsarkivet bsid=172035, opslag 117 col 2 #10; not: prästen råkade där skriva moderns patronymikon 'Nielsdatter', medan FT 1787 tydligt visar 8-åriga Barbera hos Lars Larsen Dam & Giertrud Margrete Hansdatter). Begravd 20 juli 1845 i Dronninglund.",
      "sources": [
        "Vesterø Enesteministerialbog 1646–1813 (Rigsarkivet bsid=172035, opslag 117)",
        "Folketælling 1787 Vesterø, Læsø (Link-Lives pa/0-77895)",
        "Dronninglund Døde 1845 (pa/11-5514831)",
        "Rigsarkivet / Link-Lives: FT 1787 Læsø (0-77895), FT 1834 & FT 1845 Dronninglund samt dödsnotis 13 jul 1845 (11-5514831)"
      ],
      "artifacts": [
        "art-vestero-laeso-kirke"
      ],
      "events": [
        {
          "date": "15 nov 1778",
          "year": 1778,
          "type": "Dop",
          "title": "Döpt i Vesterø Kirke på ön Læsø",
          "placeId": "laeso",
          "place": "Vesterø sogn, Læsø, Danmark",
          "description": "Döpt 22:a söndagen efter trefaldighet 1778 (bsid=172035, opslag 117).",
          "artifactId": "art-vestero-laeso-kirke"
        },
        {
          "date": "13 jul 1845",
          "year": 1845,
          "type": "Död",
          "title": "Avled i Dronninglund",
          "placeId": "hellevad",
          "place": "Dronninglund, Nordjylland",
          "description": "Begravd den 20 juli 1845 i Dronninglund."
        },
        {
          "date": "13 juli 1845",
          "year": 1845,
          "type": "Död",
          "title": "Avled i Dronninglund (begravd 20 juli 1845)",
          "placeId": "hellevad",
          "place": "Dronninglund sogn, Hjørring amt",
          "description": "Avled 13 juli 1845 i Dronninglund efter ett strävsamt liv från ön Læsø till Bolle Skov."
        }
      ],
      "photoUrl": "assets/images/vestero-laeso-kirke.jpg",
      "photoFit": "cover"
    },
    {
      "id": "soren-jorgensen-kinderup",
      "name": "Søren Jørgensen",
      "shortName": "Søren Jørgensen",
      "initials": "SJ",
      "gender": "M",
      "birthYear": 1743,
      "birthDate": "ca 1743",
      "birthPlace": "Horsens sogn, Ålborg amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "anne-christensdatter-kinderup"
      ],
      "branch": "mf",
      "summary": "Bonde i Kinderup i Horsens sogn (Kær herred, Ålborg amt), född ca 1743–1747. Fick den 29 maj 1782 fäste på en gård i Vester Kinderup under Langholt Gods och stod i FT 1787 som 40-årig 'Bonde og gaardmand' med hustrun Anne Christensdatter och tre tjänstefolk. År 1801 hade levnadsvillkoren hårdnat — då stod han i Kinderup som 58-årig 'jordløs huusmand og gaar i dagleje' med hustrun och den 11-årige sonen Jørgen Sørensen.",
      "notes": "Källkritik: Äldre sökutdrag förväxlade ibland grannhushållets änka Else Jørgensdatter ('Konens moder') med Søren Jørgensens familj — Rigsarkivets originalavskrifter FT 1787 & FT 1801 visar tydligt att Else Jørgensdatter var svärmor till grannen Peder Pedersen (gift med Kirsten Nielsdatter), inte till Søren Jørgensen.",
      "sources": [
        "Folketælling 1801 Kinderup Bye, Horsens sogn (Link-Lives pa/1-897226, s. 118, fam. 84)",
        "Rigsarkivet / Link-Lives: FT 1787 & FT 1801 Kinderup, Horsens sogn (https://link-lives.dk/en/#/pa/0-795991/related-people)",
        "Langholt Godsarkiv: Fästebrev 29 maj 1782 (Vester Kinderup)"
      ],
      "events": [
        {
          "date": "1787–1801",
          "year": 1787,
          "type": "Folkräkning",
          "title": "Från gårdman (1787) till jordlös husman (1801) i Kinderup",
          "placeId": "hals",
          "place": "Kinderup, Horsens sogn, Ålborg amt",
          "description": "Gårdman med tre tjänstefolk 1787; 1801 jordlös daglönare med hustrun Anne Christensdatter och sonen Jørgen (11).",
          "artifactId": "art-dk-ft1787-kinderup"
        },
        {
          "date": "1801",
          "year": 1801,
          "type": "Folkräkning",
          "title": "Husman & daglönare i Kinderup",
          "placeId": "hals",
          "place": "Kinderup, Horsens sogn, Danmark",
          "description": "58 år gammal husman med hustrun Anne och sonen Jørgen i FT 1801."
        }
      ],
      "photoUrl": "assets/images/dk-ft1787-kinderup-soren.jpg",
      "photoFit": "cover"
    },
    {
      "id": "anne-christensdatter-kinderup",
      "name": "Anne Christensdatter (Kinderup)",
      "shortName": "Anne Christensdatter",
      "initials": "AC",
      "gender": "F",
      "birthYear": 1758,
      "birthDate": "ca 1758",
      "birthPlace": "Horsens sogn, Ålborg amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "soren-jorgensen-kinderup"
      ],
      "branch": "mf",
      "summary": "Hustru till husmannen Søren Jørgensen i Kinderup by i Horsens sogn (FT 1801) och mor till Jørgen Sørensen.",
      "notes": "",
      "sources": [
        "Folketælling 1801 Kinderup Bye, Horsens sogn (Link-Lives pa/1-897226, fam. 84)"
      ],
      "events": []
    },
    {
      "id": "espen-pedersen-hals",
      "name": "Espen Pedersen (Skovfoged)",
      "shortName": "Skovfoged Espen",
      "initials": "EP",
      "gender": "M",
      "birthYear": 1758,
      "birthDate": "ca 1758–1759",
      "birthPlace": "Nordjylland, Danmark",
      "deathYear": 1826,
      "deathDate": "1826",
      "deathPlace": "Hals sogn, Kær herred, Ålborg amt, Danmark",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "kiersten-jensdatter-hals"
      ],
      "branch": "mf",
      "summary": "Skogvaktare ('Skovfoged') bosatt på 'Syndre Skovhuus' (Södra Skogshuset) i Hals sogn vid Limfjordens mynning på Nordjylland, född ca 1758–1759 och avliden i Hals år 1826. I FT 1801 bodde han i Syndre Skovhuus med hustrun Kiersten Jensdatter (f. ca 1760) och fem söner: Peder (1785), Niels (1789), Laurs (1795), din anfar Anders Espensen (1798) och Christen (1800).",
      "notes": "Begravd den 30 december 1826 på Hals kyrkogård.",
      "sources": [
        "Folketælling 1801 Syndre Skovhuus, Hals (Link-Lives pa/1-879365, s. 78, fam. 166)",
        "Hals Døde 1826 (pa/11-90984)",
        "Rigsarkivet / Link-Lives: FT 1801 Syndre Skovhuus, Hals sogn & dödsregister 1826 (https://link-lives.dk/en/#/pa/1-871458/related-people)"
      ],
      "artifacts": [
        "art-hals-kirke"
      ],
      "events": [
        {
          "date": "1801",
          "year": 1801,
          "type": "Yrke",
          "title": "Skovfoged i Syndre Skovhuus, Hals",
          "placeId": "hals",
          "place": "Syndre Skovhuus, Hals, Danmark",
          "description": "Noterad som skogvaktare med hustrun Kiersten och lille sonen Anders i FT 1801.",
          "artifactId": "art-hals-kirke"
        },
        {
          "date": "24 dec 1826",
          "year": 1826,
          "type": "Död",
          "title": "Avled på julafton 1826 i Hals",
          "placeId": "hals",
          "place": "Hals, Ålborg amt, Danmark",
          "description": "Avled 68 år gammal och begravdes den 30 december i Hals."
        }
      ],
      "photoUrl": "assets/images/dk-ft1801-hals-skovfoged.jpg",
      "photoFit": "cover"
    },
    {
      "id": "kiersten-jensdatter-hals",
      "name": "Kiersten Jensdatter (Hals)",
      "shortName": "Kiersten",
      "initials": "KJ",
      "gender": "F",
      "birthYear": 1760,
      "birthDate": "ca 1760",
      "birthPlace": "Nordjylland, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "espen-pedersen-hals"
      ],
      "branch": "mf",
      "summary": "Skogvaktarhustru i Syndre Skovhuus i Hals sogn (FT 1801), gift med skovfoged Espen Pedersen och mor till Anders Espensen.",
      "notes": "",
      "sources": [
        "Folketælling 1801 Syndre Skovhuus, Hals (Link-Lives pa/1-879365)"
      ],
      "events": []
    },
    {
      "id": "lars-larsen-dam",
      "name": "Lars (Laurits) Larsen Dam",
      "shortName": "Lars Dam (Læsø)",
      "initials": "LD",
      "gender": "M",
      "birthYear": 1728,
      "birthDate": "döpt 20 juni 1728",
      "birthPlace": "Vesterø sogn, ön Læsø, Danmark",
      "deathYear": 1789,
      "deathDate": "begravd 25 mars 1789",
      "deathPlace": "Vesterø sogn, ön Læsø, Danmark",
      "fatherId": "laurits-madsen-dam",
      "motherId": "karen-jespersdatter-laeso",
      "spouses": [
        "giertrud-hansdatter-laeso"
      ],
      "branch": "mf",
      "summary": "Husman och fiskare i Vesterø sogn på ön Læsø mitt i Kattegatt, bara sex mil rakt över havet från pappas Tjörn-förfäder! Döpt 20 juni 1728 i Vesterø Kirke som son till Laurits Madsen Dam och Karen Jespersdatter. Gift 1:a ca 1754 med Else Andersdatter Gaj och 2:a på Dom. Oculi 1781 med Giertrud Margrete Hansdatter. Begravdes 25 mars 1789.",
      "notes": "Verifierat i Vesterø Enesteministerialbog 1646–1813 (Rigsarkivet bsid=172035): dop Dom. 4ta Trinit. 1728 = 20 jun 1728 (opslag 235 col 2: 'Laurits Madsens og Karen Jespersdatters Søn Laurits'), trolovning 1779 (opslag 119), vigsel Dom. Oculi 1781 (opslag 121), begravning 25 mar 1789 (opslag 135 #4) samt FT 1787 (pa/0-77891).",
      "sources": [
        "Vesterø Enesteministerialbog 1646–1813 (Rigsarkivet bsid=172035, opslag 235, 119, 121 & 135)",
        "Folketælling 1787 Vesterø, Læsø (Link-Lives pa/0-77891)"
      ],
      "artifacts": [
        "art-vestero-laeso-kirke"
      ],
      "events": [
        {
          "date": "20 jun 1728",
          "year": 1728,
          "type": "Dop",
          "title": "Döpt i Vesterø Kirke på ön Læsø",
          "placeId": "laeso",
          "place": "Vesterø Kirke, ön Læsø, Kattegatt",
          "description": "Son till Laurits Madsen Dam (1695–1762) och Karen Jespersdatter (bsid=172035, opslag 235).",
          "artifactId": "art-vestero-laeso-kirke"
        },
        {
          "date": "1781",
          "year": 1781,
          "type": "Vigsel",
          "title": "Vigsel med Giertrud Margrete Hansdatter",
          "placeId": "laeso",
          "place": "Vesterø Kirke, Læsø",
          "description": "Änklingen Lars Larsen Dam vigdes Dom. Oculi 1781 med pigan Giertrud Margrete Hansdatter (opslag 121)."
        },
        {
          "date": "1 juli 1787",
          "year": 1787,
          "type": "Folkräkning",
          "title": "Fiskare & husman i Vesterø på Læsø (FT 1787, s. 357)",
          "placeId": "laeso",
          "place": "Vesterø sogn, ön Læsø",
          "description": "60-årig husman och fiskare med hustrun Giertrud (35), matrossonen Lars (21) och 8-åriga dottern Barbara.",
          "artifactId": "art-dk-ft1787-laeso"
        },
        {
          "date": "25 mar 1789",
          "year": 1789,
          "type": "Begravning",
          "title": "Begravd i Vesterø på Læsø",
          "placeId": "laeso",
          "place": "Vesterø Kirke, Læsø",
          "description": "Begravdes i Vesterø på Læsø den 25 mars 1789 (bsid=172035, opslag 135 #4)."
        }
      ],
      "photoUrl": "assets/images/dk-ft1787-laeso-dam.jpg",
      "photoFit": "cover"
    },
    {
      "id": "giertrud-hansdatter-laeso",
      "name": "Giertrud Margrete Hansdatter (Læsø)",
      "shortName": "Giertrud (Læsø)",
      "initials": "GH",
      "gender": "F",
      "birthYear": 1753,
      "birthDate": "döpt 2 september 1753",
      "birthPlace": "Vesterø sogn, ön Læsø, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "hans-svensson-laeso",
      "motherId": "anne-pedersdatter-laeso",
      "spouses": [
        "lars-larsen-dam"
      ],
      "branch": "mf",
      "summary": "Döpt den 2 september 1753 (Dom. 11 p. Trinitatis) i Vesterø Kirke på ön Læsø som dotter till Hans Svenssøn och Anne Pedersdatter! Fiskarhustru gift med Lars Larsen Dam och mor till Barbara Larsdatter (döpt 1778).",
      "notes": "Dopnotisen i Vesterø Enesteministerialbog (Rigsarkivet bsid=172035, opslag 273 col 2–3): 'Dom 11ma post Trinitatis [2 sep 1753] døbt Hans Svenssøns og Anne Peitersdatters Barn, Geertrud Margrethe'.",
      "sources": [
        "Vesterø Enesteministerialbog 1646–1813 (Rigsarkivet bsid=172035, opslag 121 & 273)",
        "Folketælling 1787 Vesterø, Læsø (Link-Lives pa/0-77892)"
      ],
      "artifacts": [
        "art-vestero-laeso-kirke"
      ],
      "events": [
        {
          "date": "2 sep 1753",
          "year": 1753,
          "type": "Dop",
          "title": "Döpt i Vesterø Kirke på Læsø",
          "placeId": "laeso",
          "place": "Vesterø Kirke, ön Læsø",
          "description": "Dotter till Hans Svenssøn och Anne Pedersdatter (vigda 1751).",
          "artifactId": "art-vestero-laeso-kirke"
        }
      ]
    },
    {
      "id": "hans-svensson-laeso",
      "name": "Hans Svendsen (Drage · Vesterø, Læsø)",
      "shortName": "Hans Svendsen",
      "initials": "HS",
      "gender": "M",
      "birthYear": 1727,
      "birthDate": "döpt 23 mars 1727",
      "birthPlace": "Vesterø sogn, ön Læsø, Danmark",
      "deathYear": 1767,
      "deathDate": "december 1767",
      "deathPlace": "Vesterø sogn, ön Læsø, Danmark",
      "fatherId": "svend-hansen-drage",
      "motherId": "gjertrud-pedersdatter-buch",
      "spouses": [
        "anne-pedersdatter-laeso"
      ],
      "branch": "mf",
      "summary": "Döpt den 23 mars 1727 (Dom. Laetare) i Vesterø Kirke på ön Læsø som son till Svend Hansen och Gjertrud Pedersdatter! Trolovades 1750 och vigdes den 3 januari 1751 i Vesterø Kirke med Anne Peitersdatter; far till Giertrud Margrete Hansdatter (döpt 2 sep 1753).",
      "notes": "Verifierat i Vesterø Enesteministerialbog 1646–1813 (Rigsarkivet bsid=172035): dop Dom. Laetare 1727 = 23 mar 1727 (opslag 232 col 2 #4: 'Sven Hansens og Gjertrud Pedersd. Søn Hans'), trolovning 1750 (opslag 265), vigsel 3 jan 1751 (opslag 267), dotterns dop 2 sep 1753 (opslag 273). (Släktnamnet Drage återkommer i Læsøs skifteprotokoll/släktböcker men skrivs ej ut i själva vigselnotisen 1751.)",
      "sources": [
        "Vesterø Enesteministerialbog 1646–1813 (Rigsarkivet bsid=172035, opslag 232, 265, 267 & 273)",
        "Rigsarkivet Arkivalieronline: Vesterø (Læsø) Enesteministerialbog 1646–1813, opslag 273/372 (vigsel 3 jan 1751, bild 90435163)",
        "Rigsarkivet Arkivalieronline: Vesterø Sogn (Læsø) Enesteministerialbog 1646–1813, opslag 238/372 (dop 23 mar 1727, bild 90435128)"
      ],
      "artifacts": [
        "art-vestero-laeso-kirke"
      ],
      "events": [
        {
          "date": "23 mar 1727",
          "year": 1727,
          "type": "Dop",
          "title": "Döpt i Vesterø Kirke på Læsø",
          "placeId": "laeso",
          "place": "Vesterø Kirke, ön Læsø",
          "description": "Son till Svend Hansen och Gjertrud Pedersdatter (bsid=172035, opslag 232).",
          "artifactId": "art-vestero-laeso-kirke"
        },
        {
          "date": "23 mars 1727",
          "year": 1727,
          "type": "Dop",
          "title": "Döpt i Vesterø på Læsø (Dom. Lætare 1727)",
          "placeId": "laeso",
          "place": "Vesterø sogn, ön Læsø",
          "description": "'Dom. Lætare 1727 [23 mars]: Sven Hansen og Giertrud Pedersd. Søn Hans' (fadder bl.a. Povel Lauridsen Turen)."
        },
        {
          "date": "3 jan 1751",
          "year": 1751,
          "type": "Vigsel",
          "title": "Vigsel med Anne Peitersdatter på Læsø",
          "placeId": "laeso",
          "place": "Vesterø Kirke, ön Læsø",
          "description": "Vigdes söndagen efter nyår (3 januari) 1751 i Vesterø Kirke på Læsø (opslag 267).",
          "artifactId": "art-vestero-laeso-kirke"
        },
        {
          "date": "3 januari 1751",
          "year": 1751,
          "type": "Vigsel",
          "title": "Vigsel i Vesterø Kirke på Læsø (originalkyrkbok)",
          "placeId": "laeso",
          "place": "Vesterø Kirke, ön Læsø",
          "description": "Søndag effter Nytaar 1751: 'Copuleret Hans Svensen og Anne Peitersd.'",
          "artifactId": "art-dk-laeso-1751"
        }
      ],
      "photoUrl": "assets/images/vestero-laeso-kirke.jpg",
      "photoFit": "cover"
    },
    {
      "id": "anne-pedersdatter-laeso",
      "name": "Anne Peitersdatter Gaj (Vesterø, Læsø)",
      "shortName": "Anne Peitersdatter Gaj",
      "initials": "AP",
      "gender": "F",
      "birthYear": 1726,
      "birthDate": "döpt 22 september 1726",
      "birthPlace": "Vesterø sogn, ön Læsø, Danmark",
      "deathYear": 1753,
      "deathDate": "ca 1753",
      "deathPlace": "Vesterø sogn, ön Læsø, Danmark",
      "fatherId": "peder-pedersen-gaj",
      "motherId": "karen-larsdatter-gaj",
      "spouses": [
        "hans-svensson-laeso"
      ],
      "branch": "mf",
      "summary": "Generation 9 på ön Læsø — nu 100 % bevisad till släkten Gaj i Vesterø originalkyrkbok! Döpt 22 september 1726 (Dom. 14 p. Trinit.) i Vesterø kyrka som dotter till Peder Pedersen Gaj och Karen Larsdatter. Vigdes 3 januari 1751 i Vesterø med Hans Svendsen (Drage), men dog ung omkring 1753.",
      "notes": "Skriven 'Anne Peitersdatter' i Vesterø kyrkbok 1750–1753 (bsid=172035); ungefärliga levnadsår (ca 1726–1753) samt tillnamnen Høeg/Gaj enligt FamilySearch & Læsø-släktregister.",
      "sources": [
        "Vesterø Enesteministerialbog 1646–1813 (Rigsarkivet bsid=172035, opslag 266, 267 & 273)",
        "Rigsarkivet Arkivalieronline: Vesterø (Læsø) Enesteministerialbog 1646–1813, opslag 273/372 (vigsel 3 jan 1751, bild 90435163)",
        "Rigsarkivet Arkivalieronline: Vesterø Sogn (Læsø) Enesteministerialbog 1646–1813, opslag 237/372 (dop 22 sep 1726, bild 90435127)"
      ],
      "artifacts": [
        "art-vestero-laeso-kirke"
      ],
      "events": [
        {
          "date": "22 september 1726",
          "year": 1726,
          "type": "Dop",
          "title": "Döpt i Vesterø på Læsø (Peder Pedersen Gajs dotter)",
          "placeId": "laeso",
          "place": "Vesterø sogn, ön Læsø",
          "description": "'Dom: 14 post Trinit. [22 sep 1726]: Döbt Peder Pedersen Gaijs og Karen Larsd. Datter Anne.'",
          "artifactId": "art-dk-laeso-1726"
        },
        {
          "date": "3 januari 1751",
          "year": 1751,
          "type": "Vigsel",
          "title": "Vigsel i Vesterø Kirke på Læsø (originalkyrkbok)",
          "placeId": "laeso",
          "place": "Vesterø Kirke, ön Læsø",
          "description": "Søndag effter Nytaar 1751: 'Copuleret Hans Svensen og Anne Peitersd.'",
          "artifactId": "art-dk-laeso-1751"
        }
      ],
      "photoUrl": "assets/images/dk-laeso-1726-anne-gaj.jpg",
      "photoFit": "cover"
    },
    {
      "id": "brita-svensdotter-stalhandske",
      "name": "Brita Svensdotter (Stålhandske i Västergötland)",
      "shortName": "Brita Stålhandske",
      "initials": "BS",
      "gender": "F",
      "birthYear": 1558,
      "birthDate": "ca 1555–1560",
      "birthPlace": "Torpa, Segerstad, Västergötland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "sven-andersson-stalhandske",
      "motherId": "brita-bengtsdotter-svenske",
      "spouses": [
        "hakan-larsson-dufva"
      ],
      "branch": "fm",
      "summary": "Första hustru till Håkan Larsson (adlad Dufva 1594) och mor till Lars Håkansson Dufva (Kerstin Dufvas far). Dotter till ryttmästaren Sven Andersson till Torpa (Stålhandske i Västergötland nr 66) och Brita Bengtsdotter (Svenske).",
      "notes": "Väl belagt i Elgenstiernas Svenska adelns ättartavlor (Dufva i Västergötland nr 183 & Stålhandske i Västergötland nr 66).",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Adelsvapen)"
      ],
      "events": []
    },
    {
      "id": "lars-hakansson-kartorp",
      "name": "Lars Håkansson till Kårtorp",
      "shortName": "Lars till Kårtorp",
      "initials": "LH",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1500-tal",
      "birthPlace": "Kårtorp, Kinne-Vedum, Västergötland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "ingeborg-rasmusdotter-ruuth"
      ],
      "branch": "fm",
      "summary": "Far till Håkan Larsson (adlad Dufva 1594) på Kårtorp i Kinne-Vedums socken, Västergötland.",
      "notes": "",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Dufva i Västergötland nr 183)"
      ],
      "events": []
    },
    {
      "id": "ingeborg-rasmusdotter-ruuth",
      "name": "Ingeborg Rasmusdotter (Ruuth i Västergötland)",
      "shortName": "Ingeborg Ruuth",
      "initials": "IR",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1500-tal",
      "birthPlace": "Västergötland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "lars-hakansson-kartorp"
      ],
      "branch": "fm",
      "summary": "Tillhörde ätten Ruuth i Västergötland; gift med Lars Håkansson till Kårtorp och mor till Håkan Larsson Dufva (adlad 1594).",
      "notes": "",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Dufva i Västergötland nr 183)"
      ],
      "events": []
    },
    {
      "id": "sven-andersson-stalhandske",
      "name": "Sven Andersson till Torpa (Stålhandske)",
      "shortName": "Sven Stålhandske",
      "initials": "SS",
      "gender": "M",
      "birthYear": 1525,
      "birthDate": "ca 1525",
      "birthPlace": "Västergötland",
      "deathYear": 1585,
      "deathDate": "ca 1582–1586",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "brita-bengtsdotter-svenske"
      ],
      "branch": "fm",
      "summary": "Ryttmästare och slottsloven på Älvsborgs och Gullbergs fästningar under Nordiska sjuårskriget! Adlad den 14 juni 1565 (ätten Stålhandske i Västergötland nr 66) och tagen till fånga av danskarna 1567. Skrev sig till Torpa i Segerstads socken.",
      "notes": "OBS: Torpa i Segerstads socken (Stålhandske) är en annan gård än Torpa stenhus i Länghems socken (Bengt Arvidsson 1397).",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Stålhandske i Västergötland nr 66)",
        "Riddarhuset"
      ],
      "events": [
        {
          "date": "14 jun 1565",
          "year": 1565,
          "type": "Adelskap",
          "title": "Adlad Stålhandske under sjuårskriget",
          "placeId": "forstena",
          "place": "Älvsborg / Västergötland",
          "description": "Ryttmästare och slottsloven på Älvsborg och Gullberg; adlad 1565."
        }
      ]
    },
    {
      "id": "brita-bengtsdotter-svenske",
      "name": "Brita Bengtsdotter (Svenske)",
      "shortName": "Brita Svenske",
      "initials": "BS",
      "gender": "F",
      "birthYear": 1535,
      "birthDate": "ca 1535",
      "birthPlace": "Rånnum, Västergötland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "bengt-pedersson-svenske",
      "motherId": "gyrith-torstensdotter-forstena",
      "spouses": [
        "sven-andersson-stalhandske"
      ],
      "branch": "fm",
      "summary": "Gift 1555 med ryttmästaren Sven Andersson (Stålhandske) och mor till Brita Svensdotter. Dotter till häradshövdingen Bengt Pedersson (Svenske) och Gyrith Torstensdotter av uradliga Forstenasläkten.",
      "notes": "",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Svenske nr 258 & Stålhandske nr 66)"
      ],
      "events": []
    },
    {
      "id": "bengt-pedersson-svenske",
      "name": "Bengt Pedersson (Svenske) till Rånnum",
      "shortName": "Bengt Svenske",
      "initials": "BP",
      "gender": "M",
      "birthYear": 1500,
      "birthDate": "ca 1500",
      "birthPlace": "Rånnum, Västergötland",
      "deathYear": 1590,
      "deathDate": "ca 1589–1597",
      "fatherId": "peder-svenske",
      "motherId": "cecilia-bengtsdotter-sparre",
      "spouses": [
        "gyrith-torstensdotter-forstena"
      ],
      "branch": "fm",
      "summary": "Väpnare och häradshövding i Väne härad (från 1540) till Rånnum och Sjöbo av adliga ätten Svenske (nr 258). Knekthövitsman under Erik XIV i Nordiska sjuårskriget — dömdes till döden 1567 för krigsförsummelse, men benådades och satt i rätten ända in på 1580-talet! Gift med Gyrith Torstensdotter av Forstenasläkten.",
      "notes": "Son till häradshövdingen i Ale och Flundre härad Peder Svenske, som stupade vid belägringen av Varbergs fästning 1534. Dramatisk detalj: Bengt Pedersson Svenske dömdes till döden 1567, men benådades och levde i 30 år till (d. 1597).",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Svenske nr 258)",
        "Riddarhuset"
      ],
      "events": [
        {
          "date": "1567",
          "year": 1567,
          "type": "Dramatik",
          "title": "Dödsdömd men benådad under Erik XIV",
          "placeId": "forstena",
          "place": "Västergötland",
          "description": "Knekthövitsman i sjuårskriget; dömdes till döden 1567 men benådades och verkade i Väne härad till slutet av 1580-talet."
        }
      ]
    },
    {
      "id": "gyrith-torstensdotter-forstena",
      "name": "Gyrith Torstensdotter (Forstenasläkten)",
      "shortName": "Gyrith Forstena",
      "initials": "GT",
      "gender": "F",
      "birthYear": 1505,
      "birthDate": "tidigt 1500-tal",
      "birthPlace": "Forstena, Västra Tunhem, Västergötland",
      "deathYear": 1597,
      "deathDate": "före 1597",
      "fatherId": "torsten-brunsson-forstena",
      "motherId": "anna-gudmundsdotter-forstena",
      "spouses": [
        "bengt-pedersson-svenske"
      ],
      "branch": "fm",
      "summary": "Dotter till lagmannen i Värmland Torsten Brunsson och Anna Gudmundsdotter på sätesgården Forstena. Gift med häradshövdingen Bengt Pedersson (Svenske). Tillhörde samma västgötska uradelsätt som den berömde fältmarskalken Lennart Torstensson!",
      "notes": "",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Forstenasläkten nr 2)",
        "Riddarhuset"
      ],
      "events": []
    },
    {
      "id": "torsten-brunsson-forstena",
      "name": "Torsten Brunsson (Forstenasläkten)",
      "shortName": "Torsten Brunsson",
      "initials": "TB",
      "gender": "M",
      "birthYear": 1463,
      "birthDate": "ca 1462–1465",
      "birthPlace": "Västergötland",
      "deathYear": 1545,
      "deathDate": "efter 1545",
      "fatherId": "brun-svensson-forstena",
      "motherId": null,
      "spouses": [
        "anna-gudmundsdotter-forstena"
      ],
      "branch": "fm",
      "summary": "Mäktig västgötsk storman: häradshövding, slottsloven på Älvsborgs fästning och från 1529 lagman i Värmlands lagsaga! Förvärvade sätesgården Forstena i Västra Tunhem genom sitt äktenskap med Anna Gudmundsdotter — vilket gav namn åt adliga ätten Forstenasläkten (nr 2 på Riddarhuset).",
      "notes": "Farfars far (inte farfars farfar) till 30-åriga krigets berömde fältmarskalk Lennart Torstensson — Lennart var Torsten Brunssons sonsons son, och anmodern Brita Svensdotter (Stålhandske) var alltså Lennarts syssling!",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Forstenasläkten nr 2)",
        "Riddarhuset"
      ],
      "events": [
        {
          "date": "1529",
          "year": 1529,
          "type": "Ämbete",
          "title": "Lagman i Värmland & herre till Forstena",
          "placeId": "forstena",
          "place": "Forstena, Västra Tunhem",
          "description": "Slottsloven på Älvsborg och från 1529 lagman i Värmlands lagsaga."
        }
      ]
    },
    {
      "id": "anna-gudmundsdotter-forstena",
      "name": "Anna Gudmundsdotter (äldre Forstenasläkten)",
      "shortName": "Anna Forstena",
      "initials": "AG",
      "gender": "F",
      "birthYear": 1470,
      "birthDate": "sent 1400-tal",
      "birthPlace": "Forstena, Västra Tunhem, Västergötland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "gudmund-torbjornsson-forstena",
      "motherId": null,
      "spouses": [
        "torsten-brunsson-forstena"
      ],
      "branch": "fm",
      "summary": "Arvinge till sätesgården Forstena i Västra Tunhem, dotter till häradshövdingen Gudmund Torbjörnsson. Förde gården Forstena in i äktenskapet med lagmannen Torsten Brunsson.",
      "notes": "",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Forstenasläkten nr 2)"
      ],
      "events": []
    },
    {
      "id": "brun-svensson-forstena",
      "name": "Brun Svensson (Forstenasläkten)",
      "shortName": "Brun Svensson",
      "initials": "BS",
      "gender": "M",
      "birthYear": 1440,
      "birthDate": "1400-tal",
      "birthPlace": "Västergötland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "sven-brynjulfsson-forstena",
      "motherId": "elin-lindormsdotter",
      "spouses": [],
      "branch": "fm",
      "summary": "Son till Sven Brynjulfsson och far till lagmannen Torsten Brunsson (Forstenasläkten nr 2).",
      "notes": "",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Forstenasläkten nr 2)"
      ],
      "events": []
    },
    {
      "id": "gudmund-torbjornsson-forstena",
      "name": "Gudmund Torbjörnsson till Forstena",
      "shortName": "Gudmund Forstena",
      "initials": "GT",
      "gender": "M",
      "birthYear": 1440,
      "birthDate": "1400-tal",
      "birthPlace": "Forstena, Västra Tunhem, Västergötland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Väpnare och häradshövding till Forstena i Västergötland (äldre Forstenasläkten / bagghuvud i vapnet). Far till Anna Gudmundsdotter.",
      "notes": "",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Forstenasläkten nr 2)"
      ],
      "events": []
    },
    {
      "id": "sven-brynjulfsson-forstena",
      "name": "Sven Brynjulfsson (Forstenasläkten nr 2)",
      "shortName": "Sven Brynjulfsson",
      "initials": "SB",
      "gender": "M",
      "birthYear": 1410,
      "birthDate": "levde 1440",
      "birthPlace": "Storeberg / Tådene, Västergötland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Stamfar för den uradliga svenska ätten Forstenasläkten (nr 2 på Riddarhuset), belagd år 1440 i Västergötland! Helt källbelagd i Riddarhusets och Elgenstiernas ättartavlor.",
      "notes": "",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Forstenasläkten nr 2)",
        "Riddarhuset"
      ],
      "events": [
        {
          "date": "1440",
          "year": 1440,
          "type": "Dokument",
          "title": "Belagd som stamfar för Forstenasläkten",
          "placeId": "forstena",
          "place": "Västergötland",
          "description": "Stamfar för en av Sveriges äldsta på Riddarhuset introducerade ätter (nr 2)."
        }
      ]
    },
    {
      "id": "valdemar-i-danmark",
      "name": "Kung Valdemar I den store av Danmark",
      "shortName": "Valdemar den store",
      "initials": "VI",
      "gender": "M",
      "birthYear": 1131,
      "birthDate": "14 januari 1131",
      "birthPlace": "Slesvig, Danmark",
      "deathYear": 1182,
      "deathDate": "12 maj 1182",
      "deathPlace": "Vordingborg (begravd i Ringsteds kyrka)",
      "fatherId": "knud-lavard",
      "motherId": "ingeborg-av-kiev",
      "spouses": [],
      "branch": "fm",
      "summary": "Danmarks berömde kung (1157–1182), som avslutade inbördeskrigen och inledde \"Valdemarstiden\" — Danmarks medeltida storhetstid tillsammans med ärkebiskop Absalon. Född bara en vecka efter mordet på sin far Knud Lavard! Far till Sofia Valdemarsdotter.",
      "notes": "Anfader (ca 97 %, egen bedömning) via Present → Bille → Galen → Skarsholm → hertig Knud → Valdemar II Sejr.",
      "sources": [
        "Saxo Grammaticus: Gesta Danorum",
        "Dansk Biografisk Leksikon"
      ],
      "events": [
        {
          "date": "1157",
          "year": 1157,
          "type": "Kröning",
          "title": "Kung av Danmark — Valdemarstiden börjar",
          "placeId": "jelling",
          "place": "Danmark / Ringsted",
          "description": "Blev ensam kung över Danmark 1157 efter slaget på Grathe Hede."
        }
      ],
      "photoUrl": "assets/images/valdemar-sofia-1157.jpg",
      "photoFit": "contain"
    },
    {
      "id": "knud-lavard",
      "name": "Sankt Knud Lavard (Hertig av Slesvig)",
      "shortName": "S:t Knud Lavard",
      "initials": "KL",
      "gender": "M",
      "birthYear": 1096,
      "birthDate": "12 mars 1096",
      "birthPlace": "Roskilde, Danmark",
      "deathYear": 1131,
      "deathDate": "7 januari 1131",
      "deathPlace": "Haraldsted Skov, Själland",
      "fatherId": "erik-ejegod",
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Hertig av Slesvig och kung av obotriterna, mördad i bakhåll i Haraldsted Skov den 7 januari 1131 (vilket utlöste Danmarks långa tronstrider). Helgonförklarad av påven 1169! Far till Valdemar I den store.",
      "notes": "",
      "sources": [
        "Dansk Biografisk Leksikon",
        "Saxo Grammaticus"
      ],
      "events": [],
      "photoUrl": "assets/images/knud-lavard-vigersted.jpg",
      "photoFit": "cover"
    },
    {
      "id": "erik-ejegod",
      "name": "Kung Erik I Ejegod av Danmark",
      "shortName": "Erik Ejegod",
      "initials": "EE",
      "gender": "M",
      "birthYear": 1060,
      "birthDate": "ca 1060",
      "birthPlace": "Slangerup, Själland, Danmark",
      "deathYear": 1103,
      "deathDate": "10 juli 1103",
      "deathPlace": "Pafos, Cypern",
      "fatherId": "sven-estridsen",
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Kung av Danmark (1095–1103) som grundade Nordens första ärkebiskopssäte i Lund. Avled i feber på Cypern 1103 under en pilgrimsfärd till Jerusalem! Far till Knud Lavard.",
      "notes": "",
      "sources": [
        "Dansk Biografisk Leksikon",
        "Saxo Grammaticus"
      ],
      "events": []
    },
    {
      "id": "sven-estridsen",
      "name": "Kung Sven II Estridsen av Danmark",
      "shortName": "Sven Estridsen",
      "initials": "SE",
      "gender": "M",
      "birthYear": 1019,
      "birthDate": "ca 1019",
      "birthPlace": "England / Danmark",
      "deathYear": 1076,
      "deathDate": "28 april 1076",
      "deathPlace": "Søderup (begravd i Roskilde domkyrka)",
      "fatherId": null,
      "motherId": "estrid-svensdotter",
      "spouses": [],
      "branch": "fm",
      "summary": "Kung av Danmark (1047–1076) och stamfar för hela Danmarks medeltida kungaätt ända till 1375. Mötte krönikören Adam av Bremen som tecknade ner hans berättelser om Norden! Son till Estrid Svensdotter.",
      "notes": "",
      "sources": [
        "Adam av Bremen: Gesta Hammaburgensis",
        "Dansk Biografisk Leksikon"
      ],
      "events": [],
      "photoUrl": "assets/images/sven-estridsen-roskilde.jpg",
      "photoFit": "cover"
    },
    {
      "id": "estrid-svensdotter",
      "name": "Estrid Svensdotter av Danmark",
      "shortName": "Estrid av Danmark",
      "initials": "ES",
      "gender": "F",
      "birthYear": 997,
      "birthDate": "ca 997",
      "birthPlace": "Danmark",
      "deathYear": 1057,
      "deathDate": "efter 1057",
      "fatherId": "sven-tveskagg",
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Dansk kungadotter (dotter till Sven Tveskägg och syster till Knut den store). Mor till kung Sven Estridsen som bar hennes namn vidare genom historien!",
      "notes": "",
      "sources": [
        "Adam av Bremen",
        "Dansk Biografisk Leksikon"
      ],
      "events": []
    },
    {
      "id": "sven-tveskagg",
      "name": "Kung Sven Tveskägg (Danmark, Norge & England)",
      "shortName": "Sven Tveskägg",
      "initials": "ST",
      "gender": "M",
      "birthYear": 960,
      "birthDate": "ca 960",
      "birthPlace": "Danmark",
      "deathYear": 1014,
      "deathDate": "3 februari 1014",
      "deathPlace": "Gainsborough, England",
      "fatherId": "harald-blatand",
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Vikingakung av Danmark (986–1014), Norge och från julen 1013 även erövrare och kung av hela England! Son till Harald Blåtand och far till både Knut den store och Estrid Svensdotter.",
      "notes": "Sven Tveskägg var gift med Sigrid Storråda / Świętosława (syster till Polens kung Bolesław I den tappre, som även dyker upp i din polska linje!).",
      "sources": [
        "Anglosaxiska krönikan",
        "Adam av Bremen"
      ],
      "events": [
        {
          "date": "1013",
          "year": 1013,
          "type": "Erövring",
          "title": "Erövrade Englands tron",
          "placeId": "jelling",
          "place": "England / Danmark",
          "description": "Blev Englands förste danske kung på julen 1013, några veckor före sin död."
        }
      ],
      "photoUrl": "assets/images/sven-tveskagg-mynt.png",
      "photoFit": "contain"
    },
    {
      "id": "harald-blatand",
      "name": "Kung Harald Blåtand av Danmark & Norge",
      "shortName": "Harald Blåtand",
      "initials": "HB",
      "photoUrl": "assets/images/jelling-runesten.jpg",
      "photoFit": "cover",
      "gender": "M",
      "birthYear": 935,
      "birthDate": "ca 935",
      "birthPlace": "Jelling, Jylland, Danmark",
      "deathYear": 986,
      "deathDate": "ca 986",
      "deathPlace": "Jomsborg / Danmark",
      "fatherId": "gorm-den-gamle",
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Vikingakungen som enade Danmark, lät kristna danskarna och reste den berömda stora Jellingstenen ca 965 (\"Danmarks dopattest\"). Tusen år senare fick den trådlösa tekniken Bluetooth både sitt namn och sin logotyp (runorna ᚼ och ᛒ) efter honom!",
      "notes": "Anfader (ca 97 %, egen bedömning) via Present → Bille → Galen → Skarsholm → hertig Knud → Valdemar II Sejr.",
      "sources": [
        "Stora Jellingstenen (ca 965)",
        "Adam av Bremen",
        "Dansk Biografisk Leksikon"
      ],
      "artifacts": [
        "art-jelling-runesten"
      ],
      "events": [
        {
          "date": "ca 965",
          "year": 965,
          "type": "Historia",
          "title": "Reste stora Jellingstenen",
          "placeId": "jelling",
          "place": "Jelling, Danmark",
          "description": "Lät hugga runstenen över sina föräldrar Gorm och Thyra: 'den Harald som vann sig hela Danmark och Norge och gjorde danerna kristna'.",
          "artifactId": "art-jelling-runesten"
        }
      ]
    },
    {
      "id": "gorm-den-gamle",
      "name": "Kung Gorm den gamle av Danmark",
      "shortName": "Gorm den gamle",
      "initials": "GG",
      "photoUrl": "assets/images/jelling-runesten.jpg",
      "photoFit": "cover",
      "gender": "M",
      "birthYear": 900,
      "birthDate": "ca 900",
      "birthPlace": "Jelling, Danmark",
      "deathYear": 958,
      "deathDate": "ca 958",
      "deathPlace": "Jelling, Danmark",
      "fatherId": null,
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Danmarks äldste historiskt säkrade kung (regerade från Jelling på 930–950-talet) och stamfar till Nordens äldsta kungahus! Reste lilla Jellingstenen över sin hustru drottning Thyra (\"Danmarks bot\") — det äldsta belägget för namnet Danmark inom landets egna gränser.",
      "notes": "Generation 34 från utgångspersonen — anfader (ca 97 %, egen bedömning) via Valdemar II Sejr, hertig Knud, Skarsholm, Galen, Bille och Present.",
      "sources": [
        "Lilla & stora Jellingstenen (950–965)",
        "Adam av Bremen"
      ],
      "artifacts": [
        "art-jelling-runesten"
      ],
      "events": [
        {
          "date": "ca 955",
          "year": 955,
          "type": "Historia",
          "title": "Reste lilla Jellingstenen över drottning Thyra",
          "placeId": "jelling",
          "place": "Jelling, Danmark",
          "description": "Runstenen bär den äldsta inhemska inskriften med namnet 'tanmarkar' (Danmark).",
          "artifactId": "art-jelling-runesten"
        }
      ]
    },
    {
      "id": "karl-den-store",
      "name": "Kejsar Karl den store (Charlemagne)",
      "shortName": "Karl den store",
      "initials": "KS",
      "photoUrl": "assets/images/karl-den-store-mynt-812.jpg",
      "photoFit": "contain",
      "gender": "M",
      "birthYear": 748,
      "birthDate": "2 april 747/748",
      "birthPlace": "Frankerriket",
      "deathYear": 814,
      "deathDate": "28 januari 814",
      "deathPlace": "Aachen, Tyskland",
      "fatherId": null,
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Frankerrikets kung och västerlandets förste kejsare, krönt av påven Leo III i Rom på juldagen år 800 (\"Europas fader\"). Nu knuten till ditt träd via en trolig väg genom Bolesław III, Böhmen, Schweinfurt och grevarna av Vermandois (40 generationer)!",
      "notes": "Trolig linje (fem möjliga medeltida vägar finns, men två mellanled kring Gerberga av Gleiberg och Heribert av Kinziggau är omstridda bland historiker). Huvudvägen inlagd led för led via Bolesław III → Judit av Böhmen → Vratislav II → Judit av Schweinfurt → Gerberga → Heribert av Kinziggau → N.N. av Vermandois (Flodoards annaler 946) → Heribert I → Pippin → Bernhard av Italien → Pippin av Italien → Karl den store. Källor: Wikipedia, Medieval Lands (FMG) & Stewart Baldwin (Henry Project).",
      "sources": [
        "Einhard: Vita Karoli Magni",
        "Medieval Lands (Franconia): https://fmg.ac/Projects/MedLands/FRANCONIA.htm",
        "The Henry Project (Heribert I av Vermandois): https://fasg.org/projects/henryproject/data/herib001.htm"
      ],
      "artifacts": [
        "art-karl-den-store"
      ],
      "events": [
        {
          "date": "25 dec 800",
          "year": 800,
          "type": "Kröning",
          "title": "Krönt till kejsare i Rom på juldagen",
          "placeId": "aachen",
          "place": "Rom / Aachen",
          "description": "Kröntes av påven Leo III till romersk kejsare — grundstenen för det medeltida Europa.",
          "artifactId": "art-karl-den-store"
        },
        {
          "date": "28 jan 814",
          "year": 814,
          "type": "Död",
          "title": "Avled i sin kejsarstad Aachen",
          "placeId": "aachen",
          "place": "Aachen, Tyskland",
          "description": "Begravdes i Palatskapellet (Aachens domkyrka) som han själv låtit bygga."
        }
      ]
    },
    {
      "id": "sven-eriksson-bolax",
      "name": "Sven Eriksson (Bolax Wästergård)",
      "shortName": "Sven Eriksson",
      "initials": "SE",
      "gender": "M",
      "birthYear": 1741,
      "birthDate": "döpt 22 november 1741",
      "birthPlace": "Bolax, Hitis, Åbolands skärgård, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "erik-andersson-bolax",
      "motherId": "margareta-pavalsdotter-bolax",
      "spouses": [
        "maria-eriksdotter-bolax"
      ],
      "branch": "mm",
      "summary": "Skärgårdsbonde på Bolax Wästergård ute i Hitis ytterskärgård, döpt 22 november 1741 som son till bonden Erik Andersson och Margareta Påvalsdotter. Gift med Maria Eriksdotter och far till Henrik (1766), Margareta (1768) och Erik Svensson (f. 2 jan 1771).",
      "notes": "",
      "sources": [
        "Hiittinen Syntyneet 1698–1787 (SSHY JK723, Kuva 156)",
        "Hiittinen Rippikirjat 1773–1790 (Bolax Wästergård, Kuva 289 & 201)"
      ],
      "artifacts": [
        "art-hitis-kyrka"
      ],
      "events": [
        {
          "date": "22 nov 1741",
          "year": 1741,
          "type": "Dop",
          "title": "Döpt i Hitis kyrka (Bolax)",
          "placeId": "hitis",
          "place": "Bolax, Hitis, Åbolands skärgård",
          "description": "Son till Erik Andersson (f. 1704) och Margareta Påvalsdotter.",
          "artifactId": "art-hitis-kyrka"
        }
      ]
    },
    {
      "id": "maria-eriksdotter-bolax",
      "name": "Maria Eriksdotter (Bolax Wästergård)",
      "shortName": "Maria (Bolax)",
      "initials": "ME",
      "gender": "F",
      "birthYear": 1742,
      "birthDate": "19 februari 1742",
      "birthPlace": "Hitis skärgård, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "sven-eriksson-bolax"
      ],
      "branch": "mm",
      "summary": "Bondhustru på Bolax Wästergård i Hitis ytterskärgård, gift med Sven Eriksson och mor till Erik Svensson (f. 2 jan 1771).",
      "notes": "Källkritik (SSHY Hitis Rippikirja 1761–1790, Kuva 194 & 98–99): födelsedatumet 19/2 1742 på Bolax Västergård tillhörde i originalboken en annan hustru (Lisa Johansdotter, g.m. drängen Eric Ersson), medan en Maria Eriksdotter på Bolax föddes 29 juni 1750 — födelsedatumet för Sven Erikssons hustru bör därför dubbelkollas i Sven Erikssons egen gårdspost.",
      "sources": [
        "Hiittinen Rippikirjat 1773–1790 (Bolax Wästergård, Kuva 289 & 201)",
        "Hiittinen Syntyneet 1771 (JK723, Kuva 185)"
      ],
      "events": []
    },
    {
      "id": "erik-andersson-bolax",
      "name": "Erik Andersson (Bolax Västergård)",
      "shortName": "Erik Andersson",
      "initials": "EA",
      "gender": "M",
      "birthYear": 1704,
      "birthDate": "döpt 17 april 1704",
      "birthPlace": "Bolax, Hitis, Åbolands skärgård, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "anders-eriksson-bolax",
      "motherId": "anna-bolax",
      "spouses": [
        "margareta-pavalsdotter-bolax"
      ],
      "branch": "mm",
      "summary": "Bonde på Bolax Västergård ute i Hitis ytterskärgård — döpt den 17 april 1704 mitt under Stora nordiska kriget som son till Anders Eriksson och Anna! Gift 1:a med Margareta Påvalsdotter (mor till Sven f. 1741) och senare med Maria Eriksdotter (f. 1724).",
      "notes": "Dopnotisen i Hitis 1704 (SSHY Hiittinen Syntyneet 1698–1787, JK723 Kuva 134): 'd: 17 Aprilis, Bolax Anders Erssons Barn Eric, Mod: Anna'.",
      "sources": [
        "Hiittinen Syntyneet 1698–1787 (SSHY JK723, Kuva 134 & 156)",
        "Hiittinen Rippikirja 1773–1778 (Bolax Wästergård, Kuva 289)"
      ],
      "artifacts": [
        "art-hitis-kyrka"
      ],
      "events": [
        {
          "date": "17 apr 1704",
          "year": 1704,
          "type": "Dop",
          "title": "Döpt i Hitis kyrka (Bolax)",
          "placeId": "hitis",
          "place": "Bolax, Hitis, Åboland",
          "description": "Son till bonden Anders Eriksson och Anna på Bolax Västergård.",
          "artifactId": "art-hitis-kyrka"
        }
      ]
    },
    {
      "id": "margareta-pavalsdotter-bolax",
      "name": "Margareta Påvalsdotter (Bolax)",
      "shortName": "Margareta (Bolax)",
      "initials": "MP",
      "gender": "F",
      "birthYear": null,
      "birthDate": "tidigt 1700-tal",
      "birthPlace": "Hitis skärgård, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "erik-andersson-bolax"
      ],
      "branch": "mm",
      "summary": "Första hustru till bonden Erik Andersson på Bolax Wästergård och mor till Sven Eriksson (döpt 22 nov 1741 i Hitis).",
      "notes": "",
      "sources": [
        "Hiittinen Syntyneet 1741 (SSHY JK723, Kuva 156)"
      ],
      "events": []
    },
    {
      "id": "marten-carlsson-langnas",
      "name": "Mårten Carlsson (Långnäs Östergård)",
      "shortName": "Mårten Carlsson",
      "initials": "MC",
      "gender": "M",
      "birthYear": 1700,
      "birthDate": "19 april 1700",
      "birthPlace": "Långnäs, Kimito / Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "carl-olofsson-langnas",
      "motherId": "carin-henriksdotter-langnas",
      "spouses": [
        "chirstin-henriksdotter-langnas"
      ],
      "branch": "mm",
      "summary": "Bonde på Långnäs Östergård i Dragsfjärd — född våren 1700, samma år som Stora nordiska kriget bröt ut! Gift 1:a med Chirstin Henriksdotter (mor till Lisa Mårtensdotter f. 25 aug 1731) och senare omgift med Caisa Andersdotter (f. 1703).",
      "notes": "Födelsenotisen i Kimito 1700 (SSHY JK609, Kuva 5) visar Mårten född 19 april 1700 i Långnäs till Carl Olofsson & Carin Henriksdotter (senare husförhör råkade skriva 4/12 1700).",
      "sources": [
        "Kemiö Syntyneet 1695–1753 (SSHY JK609, Kuva 5)",
        "Dragsfjärd Syntyneet 1731 (JK626, Kuva 7)",
        "Dragsfjärd Rippikirja 1746–1768 (JK623, Kuva 52 & 113)"
      ],
      "artifacts": [
        "art-kimito-kyrka"
      ],
      "events": [
        {
          "date": "19 apr 1700",
          "year": 1700,
          "type": "Födelse",
          "title": "Född i Långnäs år 1700",
          "placeId": "dragsfjard",
          "place": "Långnäs, Kimito / Dragsfjärd",
          "description": "Son till Carl Olofsson och Carin Henriksdotter.",
          "artifactId": "art-kimito-kyrka"
        }
      ]
    },
    {
      "id": "chirstin-henriksdotter-langnas",
      "name": "Chirstin Henriksdotter (Långnäs)",
      "shortName": "Chirstin (Långnäs)",
      "initials": "CH",
      "gender": "F",
      "birthYear": null,
      "birthDate": "ca 1700",
      "birthPlace": "Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "marten-carlsson-langnas"
      ],
      "branch": "mm",
      "summary": "Första hustru till bonden Mårten Carlsson på Långnäs Östergård och biologisk mor till Lisa Mårtensdotter (f. 25 aug 1731).",
      "notes": "",
      "sources": [
        "Dragsfjärd Syntyneet 1730–1782 (SSHY JK626, Kuva 7, 25 aug 1731)"
      ],
      "events": []
    },
    {
      "id": "carl-olofsson-langnas",
      "name": "Carl Olofsson (Långnäs)",
      "shortName": "Carl Olofsson",
      "initials": "CO",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1670-tal",
      "birthPlace": "Långnäs, Kimito / Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "carin-henriksdotter-langnas"
      ],
      "branch": "mm",
      "summary": "Bonde i Långnäs under 1600-talets slut (generation 12 på mormors sida!), belagd i Kimitos äldsta husförhörslängd 1699–1716 och i sonen Mårtens dopnotis 19 april 1700.",
      "notes": "",
      "sources": [
        "Kemiö Rippikirja 1699–1716 (Långnäs, SSHY JK598, Kuva 16)",
        "Kemiö Syntyneet 1700 (JK609, Kuva 5)"
      ],
      "artifacts": [
        "art-kimito-kyrka"
      ],
      "events": []
    },
    {
      "id": "carin-henriksdotter-langnas",
      "name": "Carin Henriksdotter (Långnäs)",
      "shortName": "Carin (Långnäs)",
      "initials": "CH",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1670-tal",
      "birthPlace": "Kimito / Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "carl-olofsson-langnas"
      ],
      "branch": "mm",
      "summary": "Hustru till bonden Carl Olofsson i Långnäs och mor till Mårten Carlsson (f. 19 april 1700) — generation 12 på mormors sida.",
      "notes": "",
      "sources": [
        "Kemiö Syntyneet 1700 (SSHY JK609, Kuva 5)",
        "Kemiö Rippikirja 1699–1716 (Kuva 16)"
      ],
      "events": []
    },
    {
      "id": "peder-svenske",
      "name": "Peder Svenske (Häradshövding i Ale · d. 1534)",
      "shortName": "Peder Svenske",
      "initials": "PS",
      "gender": "M",
      "birthYear": null,
      "birthDate": "sent 1400-tal",
      "birthPlace": "Västergötland",
      "deathYear": 1534,
      "deathDate": "1534",
      "deathPlace": "Belägringen av Varbergs fästning",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "cecilia-bengtsdotter-sparre"
      ],
      "branch": "fm",
      "summary": "Stamfar för den adliga ätten Svenske (nr 258 på Riddarhuset) och häradshövding i just Ale och Flundre härad — bokstavligen släktens egen hembygd kring Surte! Stupade i december 1534 under Grevefejden vid belägringen av Varbergs fästning. Gift 1:a med Cecilia Bengtsdotter (sparre / Lake) och far till Bengt Pedersson Svenske.",
      "notes": "Väl belagt i Gustaf Elgenstiernas Svenska adelns ättartavlor (Svenske nr 258, Tab. 1 & 3) och Riddarhuset.",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Svenske nr 258)",
        "Riddarhuset"
      ],
      "events": [
        {
          "date": "1534",
          "year": 1534,
          "type": "Krig",
          "title": "Stupade vid belägringen av Varbergs fästning",
          "placeId": "forstena",
          "place": "Varberg / Ale härad",
          "description": "Häradshövding i Ale och Flundre härad; stupade i december 1534 i strid vid Varbergs fästning."
        }
      ]
    },
    {
      "id": "cecilia-bengtsdotter-sparre",
      "name": "Cecilia Bengtsdotter (Sparre / Lake)",
      "shortName": "Cecilia Bengtsdotter",
      "initials": "CB",
      "gender": "F",
      "birthYear": 1475,
      "birthDate": "sent 1400-tal",
      "birthPlace": "Västergötland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "bengt-bjornsson-sparre",
      "motherId": "ingrid-carlsdotter-lake",
      "spouses": [
        "peder-svenske"
      ],
      "branch": "fm",
      "summary": "Peder Svenskes första hustru och mor till häradshövdingen Bengt Pedersson Svenske. Dotter till väpnaren Bengt Björnsson (sparre) och Ingrid Carlsdotter av medeltidsätten Lake (nr 53)!",
      "notes": "Väl belagd i Elgenstiernas Svenska adelns ättartavlor (Svenske nr 258, Tab. 1 & 3; Lake nr 53). Tidigare gift med Johan Rasmundsson Base.",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Svenske nr 258 & Lake nr 53)",
        "Adelsvapen-Wiki"
      ],
      "events": []
    },
    {
      "id": "bengt-bjornsson-sparre",
      "name": "Bengt Björnsson (Sparre · Häradshövding)",
      "shortName": "Bengt Björnsson",
      "initials": "BB",
      "gender": "M",
      "birthYear": 1445,
      "birthDate": "1400-tal",
      "birthPlace": "Västergötland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "ingrid-carlsdotter-lake"
      ],
      "branch": "fm",
      "summary": "Väpnare och häradshövding i Västergötland som förde en sparre i vapnet. Gift med Ingrid Carlsdotter Lake och far till Cecilia Bengtsdotter (gift med Peder Svenske).",
      "notes": "Källbelagd i Elgenstiernas Svenska adelns ättartavlor (Svenske nr 258 & Lake nr 53).",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Svenske nr 258 & Lake nr 53)",
        "Adelsvapen-Wiki"
      ],
      "events": []
    },
    {
      "id": "ingrid-carlsdotter-lake",
      "name": "Ingrid Carlsdotter (Lake nr 53)",
      "shortName": "Ingrid Lake",
      "initials": "IL",
      "gender": "F",
      "birthYear": 1450,
      "birthDate": "1400-tal",
      "birthPlace": "Malma, Västergötland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "karl-haraldsson-lake",
      "motherId": null,
      "spouses": [
        "bengt-bjornsson-sparre"
      ],
      "branch": "fm",
      "summary": "Dotter till väpnaren Karl Haraldsson Lake och sondotter till Harald Lake till Malma (1389–1412). Gift med häradshövdingen Bengt Björnsson (sparre) och mor till Cecilia Bengtsdotter.",
      "notes": "Källbelagd i Elgenstiernas Svenska adelns ättartavlor (Lake nr 53 & Svenske nr 258).",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Lake nr 53 & Svenske nr 258)",
        "Adelsvapen-Wiki"
      ],
      "events": []
    },
    {
      "id": "karl-haraldsson-lake",
      "name": "Karl Haraldsson Lake (Väpnare · 1432)",
      "shortName": "Karl Lake (1432)",
      "initials": "KL",
      "gender": "M",
      "birthYear": 1405,
      "birthDate": "tidigt 1400-tal",
      "birthPlace": "Malma, Skaraborg, Västergötland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "harald-lake-malma",
      "motherId": "marta-bengtsdotter-bjelke",
      "spouses": [],
      "branch": "fm",
      "summary": "Väpnare i Västergötland, son till Harald Lake till Malma och Märta Bengtsdotter (tre stjärnor); belagd vid arvskiftet 1432. Far till Ingrid Carlsdotter Lake.",
      "notes": "Källbelagd i Elgenstiernas Svenska adelns ättartavlor (Lake nr 53, Adelsvapen-Wiki).",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Lake nr 53)",
        "Adelsvapen-Wiki"
      ],
      "events": [
        {
          "date": "1432",
          "year": 1432,
          "type": "Dokument",
          "title": "Nämnd vid arvskiftet efter Harald Lake",
          "placeId": "forstena",
          "place": "Malma, Västergötland",
          "description": "Belagd som väpnare och son till Harald Lake vid arvskiftet 1432."
        }
      ]
    },
    {
      "id": "harald-lake-malma",
      "name": "Harald Lake till Malma (belagd 1389 – d. före 1412)",
      "shortName": "Harald Lake (1389)",
      "initials": "HL",
      "gender": "M",
      "birthYear": 1365,
      "birthDate": "1300-talets mitt",
      "birthPlace": "Västergötland",
      "deathYear": 1412,
      "deathDate": "före 10 februari 1412",
      "deathPlace": "Västergötland",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "marta-bengtsdotter-bjelke"
      ],
      "branch": "fm",
      "summary": "Väl belagd medeltida västgötsk frälseman och äldste stamfar för adelsätten Lake (nr 53)! Omtalas första gången den 8 maj 1389 (urfejdabrev av Erengisle Bonde) och förvärvade sätesgården Malma i Skaraborg genom jordabyte bekräftat 21 jan 1396. Död före 10 februari 1412 efter en blodig fejd med Magnus Bengtssons släkt!",
      "notes": "Väl belagd i Elgenstiernas Svenska adelns ättartavlor (Lake nr 53, Adelsvapen-Wiki): urfejdabrev 8 maj 1389, byte om Malma 21 jan 1396, urfejdabrev 10 feb 1412 från Magnus Bengtsson mot Harald Lakes arvingar.",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Lake nr 53)",
        "Adelsvapen-Wiki"
      ],
      "events": [
        {
          "date": "8 maj 1389",
          "year": 1389,
          "type": "Dokument",
          "title": "Första belägget — urfejdabrev 1389",
          "placeId": "forstena",
          "place": "Västergötland",
          "description": "Mottog urfejdabrev från Erengisle Bonde den 8 maj 1389; förvärvade senare sätesgården Malma (bekräftat 21 jan 1396)."
        },
        {
          "date": "10 feb 1412",
          "year": 1412,
          "type": "Dramatik",
          "title": "Död före 10 feb 1412 i medeltida fejd",
          "placeId": "forstena",
          "place": "Västergötland",
          "description": "Magnus Bengtsson (tre liljor) utfärdade urfejdabrev mot Harald Lakes arvingar 10 feb 1412 efter att Harald dräpt hans far."
        }
      ]
    },
    {
      "id": "marta-bengtsdotter-bjelke",
      "name": "Märta Bengtsdotter (tre stjärnor)",
      "shortName": "Märta Bengtsdotter",
      "initials": "MB",
      "gender": "F",
      "birthYear": 1370,
      "birthDate": "1300-talets senare hälft",
      "birthPlace": "Västergötland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "harald-lake-malma"
      ],
      "branch": "fm",
      "summary": "Gift med Harald Lake till Malma (1389–1412) och mor till väpnaren Karl Haraldsson Lake (belagd 1432).",
      "notes": "Källbelagd i Elgenstiernas Svenska adelns ättartavlor (Lake nr 53).",
      "sources": [
        "Gustaf Elgenstierna: Svenska adelns ättartavlor (Lake nr 53)",
        "Adelsvapen-Wiki"
      ],
      "events": []
    },
    {
      "id": "karin-dansdotter",
      "name": "Karin Dansdotter",
      "shortName": "Karin Dansdotter",
      "initials": "KD",
      "gender": "F",
      "birthYear": null,
      "birthDate": "ca 1400",
      "birthPlace": "Småland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "abjorn-jonsson"
      ],
      "branch": "fm",
      "summary": "Gift med väpnaren Abjörn Jönsson (Abjörnssönernas ätt / Bagge av Berga) och mor till Märta Abjörnsdotter.",
      "notes": "",
      "sources": [
        "Äldre svenska frälsesläkter"
      ],
      "events": []
    },
    {
      "id": "jons-abjornsson",
      "name": "Jöns Abjörnsson (Abjörnssönernas ätt)",
      "shortName": "Jöns Abjörnsson",
      "initials": "JA",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1300-tal",
      "birthPlace": "Småland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "abjorn-nockesson",
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Väpnare i Småland, son till Abjörn Nockesson och far till Abjörn Jönsson (belagd 1399–1432).",
      "notes": "Trolig (från gen 20/22): forskaren Öberg menar att två personer med namnet Jöns Abjörnsson kan ha blandats ihop. Knyter samman Krumme- och Forstenagrenarna.",
      "sources": [
        "Äldre svenska frälsesläkter",
        "Riddarhuset (Bagge av Berga nr 118)"
      ],
      "events": []
    },
    {
      "id": "abjorn-nockesson",
      "name": "Abjörn Nockesson (Stamfar · 1300-tal)",
      "shortName": "Abjörn Nockesson",
      "initials": "AN",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1300-tal",
      "birthPlace": "Småland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 21 (väl belagd i Äldre svenska frälsesläkter!) — stamfar för Abjörnssönernas ätt (senare känd som adliga ätten Bagge av Berga nr 118). Förde en sexuddig stjärna i sitt sigill innan ätten på mödernet övertog vapnet 'sparre över blad'!",
      "notes": "Står vid sidan av Nils Krumme (1362) och Sven Bäk d.ä. som ett av släktträdets äldsta helt källbelagda svenska medeltidsnamn.",
      "sources": [
        "Äldre svenska frälsesläkter",
        "Riddarhuset (Bagge av Berga nr 118)"
      ],
      "events": [
        {
          "date": "1300-tal",
          "year": 1350,
          "type": "Ursprung",
          "title": "Stamfar för Abjörnssönernas ätt",
          "placeId": "finnveden",
          "place": "Småland",
          "description": "Förde en sexuddig stjärna i sitt sigill under 1300-talet."
        }
      ]
    },
    {
      "id": "olof-lauritsson-green",
      "name": "Olof Lauritsson (Hjorthuvud / Green)",
      "shortName": "Olof Green",
      "initials": "OG",
      "gender": "M",
      "birthYear": 1480,
      "birthDate": "ca 1480",
      "birthPlace": "Sundsby, Valla, Tjörn",
      "deathYear": 1556,
      "deathDate": "ca 1556",
      "deathPlace": "Sundsby, Tjörn",
      "fatherId": "laurits-sundsby-1493",
      "motherId": null,
      "spouses": [
        "anna-andersdotter-darre"
      ],
      "branch": "fm",
      "summary": "Herre till Sundsby på Tjörn (förde ursprungligen ett hjorthuvud i vapnet), landsdomare i norra Halland ca 1537 och adlad omkring 1543–1546. Gift med Anna Andersdotter Darre och far till lagmannen Laurits Olsson Green.",
      "notes": "Dokumenterad i Tjörns släktforskares (tjsf.se) och J.A. Nordströms forskning om Bohusläns medeltidsadel.",
      "sources": [
        "Tjörns släktforskare (tjsf.se)",
        "J.A. Nordström: Bohusläns adel"
      ],
      "artifacts": [
        "art-sundsby"
      ],
      "events": [
        {
          "date": "ca 1537",
          "year": 1537,
          "type": "Ämbete",
          "title": "Landsdomare i norra Halland & herre till Sundsby",
          "placeId": "sundsby",
          "place": "Sundsby, Tjörn",
          "description": "Adlad omkring 1543–1546; förde hjorthuvud i sitt vapen.",
          "artifactId": "art-sundsby"
        }
      ]
    },
    {
      "id": "anna-andersdotter-darre",
      "name": "Anna Andersdotter (Darre)",
      "shortName": "Anna Darre",
      "initials": "AD",
      "gender": "F",
      "birthYear": 1490,
      "birthDate": "ca 1490",
      "birthPlace": "Rävlanda, Stenkyrka, Tjörn",
      "deathYear": 1556,
      "deathDate": "1556",
      "deathPlace": "Sundsby, Tjörn",
      "fatherId": "anders-olsson-darre",
      "motherId": "bodil-nilsdotter-krabbe",
      "spouses": [
        "olof-lauritsson-green"
      ],
      "branch": "fm",
      "summary": "Född i Rävlanda i Stenkyrka socken på Tjörn av den norsk-bohuslänska frälsesläkten Darre. Gift med Olof Lauritsson (Green) på Sundsby och mor till lagmannen Laurits Olsson Green.",
      "notes": "",
      "sources": [
        "Tjörns släktforskare (tjsf.se)",
        "J.A. Nordström"
      ],
      "events": []
    },
    {
      "id": "laurits-sundsby-1493",
      "name": "Laurits på Sundsby (Lagrättsman 1493)",
      "shortName": "Laurits (1493)",
      "initials": "LS",
      "gender": "M",
      "birthYear": null,
      "birthDate": "nämnd 1493",
      "birthPlace": "Sundsby, Valla, Tjörn",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "summary": "Äldsta kända mannen på Sundsby säteri på Tjörn — nämnd som lagrättsman 1493! Gift med en dotter till Jon i Skantorp (Tegneby) och far till Olof Lauritsson (Hjorthuvud / Green).",
      "notes": "",
      "sources": [
        "Tjörns släktforskare (tjsf.se)",
        "J.A. Nordström"
      ],
      "artifacts": [
        "art-sundsby"
      ],
      "events": [
        {
          "date": "1493",
          "year": 1493,
          "type": "Dokument",
          "title": "Lagrättsman på Sundsby, Tjörn",
          "placeId": "sundsby",
          "place": "Sundsby, Valla, Tjörn",
          "description": "Äldsta belagda generationen i Sundsby-släkten (Green).",
          "artifactId": "art-sundsby"
        }
      ]
    },
    {
      "id": "anders-olsson-darre",
      "name": "Anders Olsson Darre",
      "shortName": "Anders Darre",
      "initials": "AD",
      "gender": "M",
      "birthYear": null,
      "birthDate": "sent 1400-tal",
      "birthPlace": "Rävlanda, Stenkyrka, Tjörn",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "bodil-nilsdotter-krabbe"
      ],
      "branch": "fm",
      "summary": "Frälseman i Rävlanda, Stenkyrka socken på Tjörn av ätten Darre. Gift med Bodil Nilsdotter Krabbe och far till Anna Andersdotter Darre.",
      "notes": "",
      "sources": [
        "Tjörns släktforskare (tjsf.se)",
        "J.A. Nordström"
      ],
      "events": []
    },
    {
      "id": "bodil-nilsdotter-krabbe",
      "name": "Bodil Nilsdotter Krabbe",
      "shortName": "Bodil Krabbe",
      "initials": "BK",
      "gender": "F",
      "birthYear": null,
      "birthDate": "sent 1400-tal",
      "birthPlace": "Bohuslän / Norge",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "anders-olsson-darre"
      ],
      "branch": "fm",
      "summary": "Gift med Anders Olsson Darre i Rävlanda på Tjörn och mor till Anna Andersdotter Darre på Sundsby.",
      "notes": "",
      "sources": [
        "Tjörns släktforskare (tjsf.se)",
        "J.A. Nordström"
      ],
      "events": []
    },
    {
      "id": "olof-larsson-tynglax",
      "name": "Olof Larsson (Tynglax Västergård)",
      "shortName": "Olof Larsson",
      "initials": "OL",
      "gender": "M",
      "birthYear": 1620,
      "birthDate": "ca 1620",
      "birthPlace": "Tynglax, Kimito, Finland",
      "deathYear": 1680,
      "deathDate": "ca 1680",
      "deathPlace": "Tynglax Västergård, Kimito, Finland",
      "fatherId": "lasse-henriksson-tynglax",
      "motherId": "walborg-thomasdotter-tynglax",
      "spouses": [],
      "branch": "mm",
      "summary": "Husbonde på Tynglax Västergård 1656–1680 (nämnd som son redan 1643). Uttryckligen bevisad som Erik Olofssons far via 1686 års häradsrättsdombok ('S. Fader Olof Larsson', Db 1686 s. 448 i SAY 239 s. 76) och som son till Lasse Henriksson i SAY 237 s. 64!",
      "notes": "Väl belagd i Kansallisarkistos Suomen asutuksen yleisluettelo (SAY Kemiö 237, 238 & 239).",
      "sources": [
        "SAY Kemiö 239 (1674–1693, s. 76, cit. Db 1686 s. 448)",
        "SAY Kemiö 238 (s. 68)",
        "SAY Kemiö 237 (1634–1653, s. 64)"
      ],
      "artifacts": [
        "art-kimito-kyrka"
      ],
      "events": [
        {
          "date": "1656–1680",
          "year": 1656,
          "type": "Gård",
          "title": "Husbonde på Tynglax Västergård",
          "placeId": "kimito",
          "place": "Tynglax Västergård, Kimito",
          "description": "Övertog släktgården efter fadern Lasse Henriksson och förde den vidare till sonen Erik Olofsson.",
          "artifactId": "art-kimito-kyrka"
        }
      ]
    },
    {
      "id": "lasse-henriksson-tynglax",
      "name": "Lasse Henriksson (Tynglax Västergård)",
      "shortName": "Lasse Henriksson",
      "initials": "LH",
      "gender": "M",
      "birthYear": 1590,
      "birthDate": "ca 1590",
      "birthPlace": "Tynglax, Kimito, Finland",
      "deathYear": 1642,
      "deathDate": "ca 1639–1642",
      "fatherId": "henrik-knutsson-tynglax",
      "motherId": null,
      "spouses": [
        "walborg-thomasdotter-tynglax"
      ],
      "branch": "mm",
      "summary": "Husbonde på Tynglax Västergård 1620–1639 (noterad under 'Oluff Duffvas frälsebönder' i SAY 236 s. 55!). Gift med Walborg Thomasdotter och uttryckligen styrkt som far till Olof Larsson i SAY 237 s. 64.",
      "notes": "Övertog exakt samma 13 1/2 öreslands gård i Tynglax år 1620 efter Henrik Knutsson (som 1614–1618 bodde på gården med '1 son, 1 sonhustru' innan hans hustru blev änka 1618).",
      "sources": [
        "SAY Kemiö 237 (1634–1653, s. 64)",
        "SAY Kemiö 236 (1620–1639, s. 55)",
        "SAY Kemiö 235 (1600–1619, s. 71)"
      ],
      "events": [
        {
          "date": "1620–1639",
          "year": 1620,
          "type": "Gård",
          "title": "Husbonde i Tynglax (1620–1639)",
          "placeId": "kimito",
          "place": "Tynglax, Kimito, Finland",
          "description": "Brukade släktgården i Tynglax (13 1/2 öresland) med hustrun Walborg Thomasdotter."
        }
      ]
    },
    {
      "id": "walborg-thomasdotter-tynglax",
      "name": "Walborg Thomasdotter (Tynglax)",
      "shortName": "Walborg (Tynglax)",
      "initials": "WT",
      "gender": "F",
      "birthYear": 1595,
      "birthDate": "ca 1595",
      "birthPlace": "Kimito, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "lasse-henriksson-tynglax"
      ],
      "branch": "mm",
      "summary": "Hustru till Lasse Henriksson på Tynglax Västergård (1620–1639) och mor till Olof Larsson (SAY 237 s. 64).",
      "notes": "",
      "sources": [
        "SAY Kemiö 237 (1634–1653, s. 64)"
      ],
      "events": []
    },
    {
      "id": "henrik-knutsson-tynglax",
      "name": "Henrik Knutsson (Tynglax · 1587–1618)",
      "shortName": "Henrik Knutsson",
      "initials": "HK",
      "gender": "M",
      "birthYear": 1560,
      "birthDate": "ca 1560",
      "birthPlace": "Tynglax, Kimito, Finland",
      "deathYear": 1618,
      "deathDate": "ca 1617–1618",
      "fatherId": "knut-thomasson-tynglax",
      "motherId": null,
      "spouses": [],
      "branch": "mm",
      "summary": "Husbonde i Tynglax 1587–1618 (generation 16 på mormors sida — mitt under Vasatiden!). I 1614–1618 års längder i SAY 235 s. 71 anges hans hushåll uttryckligen med '1 par, 1 son, 1 sonhustru', följt av 'enka' 1618 — varefter sonen Lasse Henriksson övertar exakt samma gård 1620.",
      "notes": "Väl belagd i Kansallisarkistos SAY Kemiö 234 (1580–1599, s. 91) & SAY Kemiö 235 (1600–1619, s. 71).",
      "sources": [
        "SAY Kemiö 235 (1600–1619, s. 71)",
        "SAY Kemiö 234 (1580–1599, s. 91)"
      ],
      "events": [
        {
          "date": "1587–1618",
          "year": 1587,
          "type": "Gård",
          "title": "Husbonde i Tynglax under Vasatiden",
          "placeId": "kimito",
          "place": "Tynglax, Kimito, Finland",
          "description": "Övertog gården 1587; bodde där med '1 son, 1 sonhustru' (Lasse Henriksson) 1614–1618."
        }
      ]
    },
    {
      "id": "knut-thomasson-tynglax",
      "name": "Knut Thomasson (Tynglax · 1568–1582)",
      "shortName": "Knut Thomasson",
      "initials": "KT",
      "gender": "M",
      "birthYear": 1540,
      "birthDate": "ca 1540",
      "birthPlace": "Tynglax, Kimito, Finland",
      "deathYear": 1582,
      "deathDate": "ca 1582",
      "fatherId": "thomas-gudmundsson-tynglax",
      "motherId": null,
      "spouses": [],
      "branch": "mm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Skattebonde i Tynglax 1568–1582 (generation 17 på mormors sida!), belagd som 'Knutt Thomasson' i SAY 233 s. 87 och SAY 234 s. 91. Efterträddes på samma gård av Henrik Knutsson 1587.",
      "notes": "Källnotis: Faderskapsleden 1540–1587 (Gudmund Jönsson → Thomas Gudmundsson → Knut Thomasson → Henrik Knutsson) bygger på gårds- och patronymikonföljd (obs: Thomas Gudmundsson 1553–1574 och Knut Thomasson 1568–1582 överlappar med 6 år i skattelängderna — märkt som trolig linje) i kronans jordeböcker och tiondelängder i Kansallisarkistos SAY 232–234 (kyrkböcker saknas från 1500-talet).",
      "sources": [
        "SAY Kemiö 233 (1560–1579, s. 87)",
        "SAY Kemiö 234 (1580–1599, s. 91)"
      ],
      "events": [
        {
          "date": "1568–1582",
          "year": 1568,
          "type": "Gård",
          "title": "Skattebonde i Tynglax (1568–1582)",
          "placeId": "kimito",
          "place": "Tynglax, Kimito, Finland",
          "description": "Införd i tionde- och jordeböckerna för Tynglax som 'Knutt Thomasson'."
        }
      ]
    },
    {
      "id": "thomas-gudmundsson-tynglax",
      "name": "Thomas Gudmundsson (Tynglax · 1553–1574)",
      "shortName": "Thomas Gudmundsson",
      "initials": "TG",
      "gender": "M",
      "birthYear": 1520,
      "birthDate": "ca 1520",
      "birthPlace": "Tynglax, Kimito, Finland",
      "deathYear": 1574,
      "deathDate": "ca 1574",
      "fatherId": "gudmund-jonsson-tynglax",
      "motherId": null,
      "spouses": [],
      "branch": "mm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Skattebonde i Tynglax 1553–1574 under Gustav Vasa, Erik XIV och Johan III (generation 18 på mormors sida!). Övertog gården i Tynglax direkt efter Gudmund Jönsson 1553 enligt kronans jordeböcker i SAY 232 s. 73 & SAY 233 s. 87.",
      "notes": "Bygger på obruten gårds- och patronymikonföljd i SAY 232–233 (1540–1579).",
      "sources": [
        "SAY Kemiö 232 (1540–1559, s. 73)",
        "SAY Kemiö 233 (1560–1579, s. 87)"
      ],
      "events": [
        {
          "date": "1553–1574",
          "year": 1553,
          "type": "Gård",
          "title": "Skattebonde i Tynglax under Gustav Vasa",
          "placeId": "kimito",
          "place": "Tynglax, Kimito, Finland",
          "description": "Övertog gården efter Gudmund Jönsson 1553 (SAY 232 s. 73)."
        }
      ]
    },
    {
      "id": "gudmund-jonsson-tynglax",
      "name": "Gudmund Jönsson (Tynglax · 1540)",
      "shortName": "Gudmund Jönsson (1540)",
      "initials": "GJ",
      "gender": "M",
      "birthYear": 1495,
      "birthDate": "ca 1495–1505",
      "birthPlace": "Tynglax, Kimito, Finland",
      "deathYear": 1552,
      "deathDate": "ca 1545–1553",
      "fatherId": null,
      "motherId": null,
      "spouses": [],
      "branch": "mm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 19 — äldsta belagda skärgårdsbonden på hela mormors sida! Uppträder år 1540 i Gustav Vasas allra äldsta bevarade jordebok för Kimito socken ('ff. Gudmund Jonss., 9 öresland, 4 skatt' i Tynglax, SAY 232 s. 73) — nästan 500 år före dig!",
      "notes": "Följd av Thomas Gudmundsson på exakt samma gård 1553. Den äldsta helt dokumenterade skattebonden på Tynglax (Kansallisarkisto SAY Kemiö 232, 1540–1559, s. 73).",
      "sources": [
        "SAY Kemiö 232 (1540–1559, s. 73 — Gustav Vasas jordebok 1540)"
      ],
      "artifacts": [
        "art-kimito-kyrka"
      ],
      "events": [
        {
          "date": "1540",
          "year": 1540,
          "type": "Jordebok",
          "title": "Gustav Vasas äldsta jordebok i Tynglax",
          "placeId": "kimito",
          "place": "Tynglax, Kimito, Finland",
          "description": "Införd år 1540 i kronans äldsta bevarade jordebok för Kimito (9 öresland, SAY 232 s. 73)!",
          "artifactId": "art-kimito-kyrka"
        }
      ],
      "photoUrl": "assets/images/dragsfjard-kyrka.jpg",
      "photoFit": "cover"
    },
    {
      "id": "anders-eriksson-bolax",
      "name": "Anders Eriksson (Bolax Västergård)",
      "shortName": "Anders Eriksson",
      "initials": "AE",
      "gender": "M",
      "birthYear": 1668,
      "birthDate": "ca 1668",
      "birthPlace": "Bolax, Hitis, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "erik-mattsson-bolax",
      "motherId": "brita-nilsdotter-bolax",
      "spouses": [
        "anna-bolax"
      ],
      "branch": "mm",
      "summary": "Husbonde på Bolax Västergård 1701–1713 ute i Hitis ytterskärgård, uttryckligen belagd som son till Erik Mattsson i SAY 239 s. 264 & SAY 240 s. 242. Gift med Anna och far till Erik Andersson (döpt 17 april 1704 i Hitis).",
      "notes": "",
      "sources": [
        "SAY Kemiö 240 (1694–1713, s. 242)",
        "SAY Kemiö 239 (s. 264)",
        "Hiittinen Syntyneet 1704 (SSHY JK723, Kuva 134)"
      ],
      "artifacts": [
        "art-hitis-kyrka"
      ],
      "events": [
        {
          "date": "1701–1713",
          "year": 1701,
          "type": "Gård",
          "title": "Husbonde på Bolax Västergård",
          "placeId": "hitis",
          "place": "Bolax, Hitis, Åboland",
          "description": "Övertog gården efter fadern Erik Mattsson; fick sonen Erik 1704."
        }
      ]
    },
    {
      "id": "anna-bolax",
      "name": "Anna (Bolax Västergård)",
      "shortName": "Anna (Bolax)",
      "initials": "AB",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1670-tal",
      "birthPlace": "Hitis skärgård, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "anders-eriksson-bolax"
      ],
      "branch": "mm",
      "summary": "Hustru till Anders Eriksson på Bolax Västergård i Hitis och mor till Erik Andersson (döpt 17 april 1704).",
      "notes": "",
      "sources": [
        "Hiittinen Syntyneet 1704 (SSHY JK723, Kuva 134)"
      ],
      "events": []
    },
    {
      "id": "erik-mattsson-bolax",
      "name": "Erik Mattsson (Bolax Västergård)",
      "shortName": "Erik Mattsson",
      "initials": "EM",
      "gender": "M",
      "birthYear": 1645,
      "birthDate": "ca 1645",
      "birthPlace": "Hitis / Kimito, Finland",
      "deathYear": 1700,
      "deathDate": "ca 1700",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "brita-nilsdotter-bolax"
      ],
      "branch": "mm",
      "summary": "Skärgårdsbonde på Bolax Västergård 1681–1700 (tidigare 'Erich måg' 1669–1679, gift med bonddottern Brita Nilsdotter!). Far till Anders Eriksson (f. ca 1668).",
      "notes": "",
      "sources": [
        "SAY Kemiö 238 (s. 231)",
        "SAY Kemiö 239 (s. 264)",
        "SAY Kemiö 240 (s. 242)"
      ],
      "events": []
    },
    {
      "id": "brita-nilsdotter-bolax",
      "name": "Brita Nilsdotter (Bolax Västergård)",
      "shortName": "Brita (Bolax)",
      "initials": "BN",
      "gender": "F",
      "birthYear": 1645,
      "birthDate": "ca 1645",
      "birthPlace": "Bolax, Hitis, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "nils-henriksson-bolax",
      "motherId": "kirstin-bolax",
      "spouses": [
        "erik-mattsson-bolax"
      ],
      "branch": "mm",
      "summary": "Bonddotter på Bolax Västergård (dotter till Nils Henriksson & Kirstin), gift med mågen Erik Mattsson och mor till Anders Eriksson.",
      "notes": "",
      "sources": [
        "SAY Kemiö 238 (s. 231)"
      ],
      "events": []
    },
    {
      "id": "nils-henriksson-bolax",
      "name": "Nils Henriksson (Bolax Västergård · 1659)",
      "shortName": "Nils Henriksson",
      "initials": "NH",
      "gender": "M",
      "birthYear": 1625,
      "birthDate": "ca 1620–1630",
      "birthPlace": "Bolax, Hitis, Finland",
      "deathYear": 1679,
      "deathDate": "ca 1679",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "kirstin-bolax"
      ],
      "branch": "mm",
      "summary": "Husbonde på Bolax Västergård i Hitis ytterskärgård 1659–1679 (generation 13 på mormors sida!). Gift med Kirstin och svärfar till mågen Erik Mattsson.",
      "notes": "Företräddes på Bolax Västergård av Simon Henriksson (1634–1657, SAY 237 s. 230).",
      "sources": [
        "SAY Kemiö 237 (s. 230)",
        "SAY Kemiö 238 (s. 231)"
      ],
      "events": [],
      "photoUrl": "assets/images/hitis-kyrka.jpg",
      "photoFit": "cover"
    },
    {
      "id": "kirstin-bolax",
      "name": "Kirstin (Bolax Västergård)",
      "shortName": "Kirstin (Bolax)",
      "initials": "KB",
      "gender": "F",
      "birthYear": 1625,
      "birthDate": "ca 1625",
      "birthPlace": "Hitis skärgård, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "nils-henriksson-bolax"
      ],
      "branch": "mm",
      "summary": "Hustru till Nils Henriksson på Bolax Västergård (1659–1679) och mor till Brita Nilsdotter (SAY 238 s. 231).",
      "notes": "",
      "sources": [
        "SAY Kemiö 238 (s. 231)"
      ],
      "events": []
    },
    {
      "id": "laurits-madsen-dam",
      "name": "Laurits (Lars) Madsen Dam",
      "shortName": "Laurits Dam (1695)",
      "initials": "LD",
      "gender": "M",
      "birthYear": 1695,
      "birthDate": "döpt 17 mars 1695",
      "birthPlace": "Vesterø sogn, ön Læsø, Danmark",
      "deathYear": 1762,
      "deathDate": "3 maj 1762",
      "deathPlace": "Vesterø sogn, ön Læsø, Danmark",
      "fatherId": "mads-lauritsen-dam",
      "motherId": "else-lauridsdatter-laeso",
      "spouses": [
        "karen-jespersdatter-laeso"
      ],
      "branch": "mf",
      "summary": "Döpt på palmsöndagen den 17 mars 1695 i Vesterø Kirke på ön Læsø som son till Mads Lauritsen Dam och Else Lauridsdatter (Thuren)! Trolovad 3:e söndagen i advent 1718 och vigd 22 januari 1719 med Karen Jespersdatter; far till bl.a. Else (1721), Karen (1722) och Lars Larsen Dam (döpt 20 jun 1728).",
      "notes": "Väl belagd i Vesterø Enesteministerialbog 1646–1813 (Rigsarkivet bsid=172035): dop Dnica Palmarum 1695 = 17 mar 1695 (opslag 126 col 4, fol. 140), trolovning Dom. 3tia Advent 1718 (opslag 39 col 3), vigsel 22 jan 1719, sonen Laurits dop 20 jun 1728 (opslag 235 col 2). Nämns även i Læsø Landfogedskifteprotokol 18 juni 1725 som son till sal. Else Lauridsdatter och Mads Lauridsen v. Dammen.",
      "sources": [
        "Vesterø Enesteministerialbog 1646–1813 (Rigsarkivet bsid=172035, opslag 126, 39 & 235)",
        "Læsø Landfogedskifteprotokol 1725–1733 (skifte 18 jun 1725, vendsysselshistorie.dk)"
      ],
      "artifacts": [
        "art-vestero-laeso-kirke"
      ],
      "events": [
        {
          "date": "17 mar 1695",
          "year": 1695,
          "type": "Dop",
          "title": "Döpt på palmsöndagen 1695 på Læsø",
          "placeId": "laeso",
          "place": "Vesterø Kirke, ön Læsø",
          "description": "Son till Madtz Larssøn (Dam) och Else Lauritzdaatter (bsid=172035, opslag 126, fol. 140).",
          "artifactId": "art-vestero-laeso-kirke"
        },
        {
          "date": "22 jan 1719",
          "year": 1719,
          "type": "Vigsel",
          "title": "Vigsel med Karen Jespersdatter",
          "placeId": "laeso",
          "place": "Vesterø Kirke, Læsø",
          "description": "Trolovad Dom. 3tia Advent 1718 (opslag 39 col 3), vigd 22 jan 1719 i Vesterø Kirke."
        }
      ]
    },
    {
      "id": "karen-jespersdatter-laeso",
      "name": "Karen Jespersdatter (Vesterø, Læsø)",
      "shortName": "Karen Jespersdatter",
      "initials": "KJ",
      "gender": "F",
      "birthYear": 1695,
      "birthDate": "ca 1695",
      "birthPlace": "Læsø, Kattegatt, Danmark",
      "deathYear": 1759,
      "deathDate": "begr. 1759",
      "deathPlace": "Vesterø sogn, ön Læsø, Danmark",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "laurits-madsen-dam"
      ],
      "branch": "mf",
      "summary": "Gift 22 januari 1719 i Vesterø Kirke på Læsø med Laurits Madsen Dam och mor till bl.a. Lars Larsen Dam (döpt 20 juni 1728). Begravd i Vesterø 1759.",
      "notes": "Trolovning/vigsel direkt verifierad i Vesterø Enesteministerialbog (bsid=172035, opslag 39 & 235); begravningsåret 1759 enligt avskrift/FamilySearch-index.",
      "sources": [
        "Vesterø Enesteministerialbog 1646–1813 (Rigsarkivet bsid=172035, opslag 39 & 235)"
      ],
      "artifacts": [
        "art-vestero-laeso-kirke"
      ],
      "events": []
    },
    {
      "id": "mads-lauritsen-dam",
      "name": "Mads Lauritsen Dam (Læsø · 1673–1735)",
      "shortName": "Mads Dam (1673)",
      "initials": "MD",
      "gender": "M",
      "birthYear": 1673,
      "birthDate": "13 juli 1673",
      "birthPlace": "Vesterø, ön Læsø, Danmark",
      "deathYear": 1735,
      "deathDate": "17 maj 1735",
      "deathPlace": "Vesterø, ön Læsø, Danmark",
      "fatherId": "laurits-madsen-dam-1634",
      "motherId": "kirsten-bjornsdatter-bak",
      "spouses": [
        "else-lauridsdatter-laeso"
      ],
      "branch": "mf",
      "summary": "Generation 10 på morfar Alfreds danska sida! Född 13 juli 1673 i Vesterø på Læsø som son till Laurits Madsen Dam (ca 1634–1692) och Kirsten Bjørnsdatter Dam Bæk (ca 1637–1679). Vigdes 16 december 1694 (3:e söndagen i advent) i Vesterø Kirke med Else Lauridsdatter (Thuren) och blev far till Laurits Madsen Dam (döpt 17 mars 1695). Bodde 'ved Dammen' i Vesterø.",
      "notes": "Vigsel 1694 & sonens dop 1695 direkt lästa i Vesterø Enesteministerialbog (Rigsarkivet bsid=172035, opslag 28 col 3 & opslag 126 col 4). Nämns i Læsø Landfogedskifteprotokol 18 juni 1725 som 'Mads Lauridsen v. Dammen'. Exakta födelse-/dödsdatum (13 jul 1673 – 17 maj 1735) samt föräldrarna Laurits Madsen Dam & Kirsten Bjørnsdatter enligt publicerade Læsø-släktregister (swedenmark.dk / vendsysselshistorie.dk; ej ännu personligen kontrollerat på 1673 års skanning).",
      "sources": [
        "Vesterø Enesteministerialbog 1646–1813 (Rigsarkivet bsid=172035, opslag 28 & 126)",
        "Læsø Landfogedskifteprotokol 1725–1733 (skifte 18 jun 1725, vendsysselshistorie.dk)",
        "Læsø-släktdatabas (swedenmark.dk)"
      ],
      "artifacts": [
        "art-vestero-laeso-kirke"
      ],
      "events": [
        {
          "date": "13 jul 1673",
          "year": 1673,
          "type": "Födelse",
          "title": "Född i Vesterø på Læsø",
          "placeId": "laeso",
          "place": "Vesterø, ön Læsø",
          "description": "Son till Laurits Madsen Dam (ca 1634–1692) och Kirsten Bjørnsdatter Dam Bæk."
        },
        {
          "date": "16 dec 1694",
          "year": 1694,
          "type": "Vigsel",
          "title": "Vigsel med Else Lauridsdatter på Læsø",
          "placeId": "laeso",
          "place": "Vesterø Kirke, ön Læsø",
          "description": "Dom. 3tia Advent 1694 i Vesterø Kirke (bsid=172035, opslag 28)!",
          "artifactId": "art-vestero-laeso-kirke"
        }
      ]
    },
    {
      "id": "else-lauridsdatter-laeso",
      "name": "Else Lauridsdatter (Thuren · Vesterø, Læsø)",
      "shortName": "Else Thuren (1694)",
      "initials": "EL",
      "gender": "F",
      "birthYear": 1670,
      "birthDate": "ca 1665–1675",
      "birthPlace": "Læsø, Kattegatt, Danmark",
      "deathYear": 1725,
      "deathDate": "före 18 juni 1725",
      "deathPlace": "Vesterø, ön Læsø, Danmark",
      "fatherId": "laurids-poulsen-thuren",
      "motherId": null,
      "spouses": [
        "mads-lauritsen-dam"
      ],
      "branch": "mf",
      "summary": "Generation 10 på morfars danska sida! Dotter till sal. Laurids Poulsen (Thuren) och sondotter till Poul Lauridsen Thuren. Gift 16 december 1694 i Vesterø Kirke på Læsø med Mads Lauritsen Dam och mor till Laurits Madsen Dam (döpt 17 mars 1695). I Læsø Landfogedskifteprotokol den 18 juni 1725 (fol. 53) står ordagrant: 'Sal. Else Lauridsdatter gift med Mads Lauridsen v. Dammen deres søn Laurids Madsen'.",
      "notes": "Vigsel 1694 och sonens dop 1695 direkt lästa i Vesterø Enesteministerialbog (bsid=172035, opslag 28 & 126); faderskapet Laurids Poulsen → Poul Lauridsen Thuren bevisat genom Læsø Landfogedskifteprotokol 1725–1733 (Viborg Bispearkiv C2, løbenr. 279, fol. 53, skifte 18 juni 1725, vendsysselshistorie.dk).",
      "sources": [
        "Vesterø Enesteministerialbog 1646–1813 (Rigsarkivet bsid=172035, opslag 28 & 126)",
        "Læsø Landfogedskifteprotokol 1725–1733 (Viborg Bispearkiv C2, fol. 53, 18 jun 1725, vendsysselshistorie.dk)"
      ],
      "artifacts": [
        "art-vestero-laeso-kirke"
      ],
      "events": []
    },
    {
      "id": "laurids-poulsen-thuren",
      "name": "Laurids Poulsen (Thuren · Vesterø, Læsø)",
      "shortName": "Laurids Poulsen",
      "initials": "LP",
      "gender": "M",
      "birthYear": 1640,
      "birthDate": "ca 1635–1645",
      "birthPlace": "Vesterø sogn, ön Læsø, Danmark",
      "deathYear": 1725,
      "deathDate": "före 18 juni 1725",
      "deathPlace": "Læsø, Kattegatt, Danmark",
      "fatherId": "poul-lauridsen-thuren",
      "motherId": null,
      "spouses": [],
      "branch": "mf",
      "summary": "Generation 11 på morfar Alfreds danska sida — bevisad genom bouppteckningen den 18 juni 1725 i Læsø Landfogedskifteprotokol (fol. 53)! Son till Poul Lauridsen Thuren och far till två döttrar: Ingeborg Lauridsdatter (gift med kyrkvärden Anders Gai) och Else Lauridsdatter (gift 1694 med Mads Lauritsen Dam).",
      "notes": "Ordagrant i Læsø Landfogedskifteprotokol 18 juni 1725 (efter kusinen Niels Sørensen Lauschebachen): 'Farbroder, sal. POUL LAURIDSEN Thuren ... 2. sal. LAURIDS POULSEN's datter. INGEBORG LAURIDSDATTER gift med sal. ANDERS GAI. Sal. ELSE LAURIDSDATTER gift med MADS LAURIDSEN v. Dammen deres søn LAURIDS MADSEN.'",
      "sources": [
        "Læsø Landfogedskifteprotokol 1725–1733 (Viborg Bispearkiv C2, løbenr. 279, fol. 53, 18 jun 1725, vendsysselshistorie.dk)"
      ],
      "artifacts": [
        "art-vestero-laeso-kirke"
      ],
      "events": []
    },
    {
      "id": "poul-lauridsen-thuren",
      "name": "Poul Lauridsen Thuren (Vesterø, Læsø · ca 1610–1657)",
      "shortName": "Poul Thuren (1610-tal)",
      "initials": "PT",
      "gender": "M",
      "birthYear": 1615,
      "birthDate": "ca 1610–1620",
      "birthPlace": "Læsø, Kattegatt, Danmark",
      "deathYear": 1657,
      "deathDate": "belagd / begr. 1657",
      "deathPlace": "Vesterø sogn, ön Læsø, Danmark",
      "fatherId": null,
      "motherId": null,
      "spouses": [],
      "branch": "mf",
      "summary": "Generation 12 — nu den allra äldsta källbelagda förfadern på morfar Alfreds danska sida (född ca 1610–1620 under Christian IV:s tid)! Bevisad genom 1725 års arvskifte i Læsø Landfogedskifteprotokol (fol. 53) som far till Peder Poulsen, Laurids Poulsen (Thuren) och Karen Poulsdatter (på Rimmen) — samt farbror till Niels Sørensen Lauschebachen (vilket innebär att Pouls egen far hette Laurids i slutet av 1500-talet!).",
      "notes": "Primärkällbelagd i Læsø Landfogedskifteprotokol 1725–1733 (Viborg Bispearkiv C2, løbenr. 279, fol. 53, skifte 18 juni 1725, transkriberad på vendsysselshistorie.dk) samt i Vesterøs tidigaste begravnings-/jordeboksregister 1657. Här når vi den arkivaliska botten på Læsø eftersom Vesterø kyrkbok börjar 1646. (Blandas ej ihop med samtida Poul Lauridsen Melchiorsen utan bevis.)",
      "sources": [
        "Læsø Landfogedskifteprotokol 1725–1733 (Viborg Bispearkiv C2, løbenr. 279, fol. 53, 18 jun 1725, vendsysselshistorie.dk)",
        "Vesterø begravelsesregister 1646–1799 (Læsø lokalhistoriska avskrifter)"
      ],
      "artifacts": [
        "art-vestero-laeso-kirke"
      ],
      "events": [
        {
          "date": "1657",
          "year": 1657,
          "type": "Arkiv",
          "title": "Belagd i Vesterø på Læsø (1657)",
          "placeId": "laeso",
          "place": "Vesterø sogn, ön Læsø",
          "description": "Stamfar i 1725 års arvskifte (fol. 53) för Thuren-linjen på Læsø — generation 12 och äldsta källbelagda danska förfadern!",
          "artifactId": "art-vestero-laeso-kirke"
        }
      ]
    },
    {
      "id": "laurits-madsen-dam-1634",
      "name": "Laurits Madsen Dam (Læsø · ca 1634–1692)",
      "shortName": "Laurits Dam (1634)",
      "initials": "LD",
      "gender": "M",
      "birthYear": 1634,
      "birthDate": "ca 1634",
      "birthPlace": "Vesterø sogn, ön Læsø, Danmark",
      "deathYear": 1692,
      "deathDate": "juli 1692",
      "deathPlace": "Vesterø sogn, ön Læsø, Danmark",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "kirsten-bjornsdatter-bak"
      ],
      "branch": "mf",
      "summary": "Generation 11 på morfar Alfreds danska sida — född redan ca 1634 på ön Læsø! Vigdes den 20 februari 1659 i Vesterø Kirke med Kirsten Bjørnsdatter Dam Bæk (ca 1637–1679) och blev far till bl.a. Mads Lauritsen Dam (1673–1735). Död i juli 1692 i Vesterø.",
      "notes": "Födelseår (ca 1634), vigsel 20 feb 1659 och död jul 1692 i Vesterø enligt sammanställd Læsø-släktforskning och avskrifter (swedenmark.dk / vendsysselshistorie.dk). Själva 1659/1692-posterna i Vesterø kyrkbok (bsid=172035) har ännu inte personligen granskats på originalskanning.",
      "sources": [
        "Læsø-släktdatabas & Vesterø kyrkboksavskrifter (swedenmark.dk)",
        "Læsø skifteprotokoller (vendsysselshistorie.dk)"
      ],
      "artifacts": [
        "art-vestero-laeso-kirke"
      ],
      "events": [
        {
          "date": "20 feb 1659",
          "year": 1659,
          "type": "Vigsel",
          "title": "Vigsel med Kirsten Bjørnsdatter i Vesterø Kirke",
          "placeId": "laeso",
          "place": "Vesterø Kirke, ön Læsø",
          "description": "Äldsta kända vigseln på Dam-linjen på Læsø (20 februari 1659, Vesterø Sogn).",
          "artifactId": "art-vestero-laeso-kirke"
        }
      ]
    },
    {
      "id": "kirsten-bjornsdatter-bak",
      "name": "Kirsten Bjørnsdatter Dam Bæk (Læsø · ca 1637–1679)",
      "shortName": "Kirsten Bæk (1637)",
      "initials": "KB",
      "gender": "F",
      "birthYear": 1637,
      "birthDate": "ca mars 1637",
      "birthPlace": "Vesterø sogn, ön Læsø, Danmark",
      "deathYear": 1679,
      "deathDate": "19 juni 1679",
      "deathPlace": "Vesterø sogn, ön Læsø, Danmark",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "laurits-madsen-dam-1634"
      ],
      "branch": "mf",
      "summary": "Generation 11 på morfars danska sida! Född ca mars 1637 i de gamla Læsø-släkterna Bæk/Dam, vigd 20 februari 1659 i Vesterø Kirke med Laurits Madsen Dam och mor till Mads Lauritsen Dam (1673–1735). Begravd 19 juni 1679 i Vesterø.",
      "notes": "Uppgifter enligt sammanställd Læsø-släktforskning (swedenmark.dk / vendsysselshistorie.dk); originalskanning i Vesterø kyrkbok ej ännu personligen kontrollerad.",
      "sources": [
        "Læsø-släktdatabas & Vesterø kyrkboksavskrifter (swedenmark.dk)",
        "Læsø skifteprotokoller (vendsysselshistorie.dk)"
      ],
      "artifacts": [
        "art-vestero-laeso-kirke"
      ],
      "events": []
    },
    {
      "id": "svend-hansen-drage",
      "name": "Svend Hansen Drage (Vesterø, Læsø · d. 1750)",
      "shortName": "Svend Drage (d. 1750)",
      "initials": "SD",
      "gender": "M",
      "birthYear": 1695,
      "birthDate": "1690-tal",
      "birthPlace": "Vesterø, ön Læsø, Danmark",
      "deathYear": 1750,
      "deathDate": "begr. 25 januari 1750",
      "deathPlace": "Vesterø sogn, ön Læsø, Danmark",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "gjertrud-pedersdatter-buch"
      ],
      "branch": "mf",
      "summary": "Generation 10 på morfars danska sida! Trolovades 25 juli 1723 och vigdes 16 januari 1724 (2:a söndagen efter trettondagen) i Vesterø Kirke på Læsø med Gjertrud Pedersdatter Buch; far till bl.a. Ane (1723) och Hans Svendsen Drage (döpt 23 mars 1727). Begravd 25 januari 1750 på Vesterø kyrkogård.",
      "notes": "Trolovning 1723, vigsel 1724 och sonens dop 1727 direkt lästa i Vesterø Enesteministerialbog 1646–1813 (Rigsarkivet bsid=172035: opslag 224 col 1, opslag 226 col 1 & opslag 232 col 2). Begravningsdatum 25 jan 1750 enligt publicerad Læsø-släktbok (slaegtsbibliotek.dk).",
      "sources": [
        "Vesterø Enesteministerialbog 1646–1813 (Rigsarkivet bsid=172035, opslag 224, 226 & 232)",
        "August Nielsens og Marie Jensine Jensens slægt på Læsø (slaegtsbibliotek.dk)",
        "Rigsarkivet Arkivalieronline: Vesterø Sogn (Læsø) Enesteministerialbog 1646–1813, opslag 230/372 (trolovning 25 jul 1723) & 232/372 (vigsel 16 jan 1724, bild 90435122)"
      ],
      "artifacts": [
        "art-vestero-laeso-kirke"
      ],
      "events": [
        {
          "date": "16 jan 1724",
          "year": 1724,
          "type": "Vigsel",
          "title": "Vigsel med Gjertrud Pedersdatter Buch på Læsø",
          "placeId": "laeso",
          "place": "Vesterø Kirke, ön Læsø",
          "description": "Vigdes Dom. 2da Epiphan. (16 jan) 1724 i Vesterø Kirke (bsid=172035, opslag 226).",
          "artifactId": "art-vestero-laeso-kirke"
        },
        {
          "date": "16 januari 1724",
          "year": 1724,
          "type": "Vigsel",
          "title": "Vigsel i Vesterø på Læsø (trolovade 25 juli 1723)",
          "placeId": "laeso",
          "place": "Vesterø sogn, ön Læsø",
          "description": "Trolovade Dom. 9 Trinit. 1723 (25 juli) och vigda Dom. 2da Epiphan. 1724 (16 januari): 'Copuleret Sven Hansen og Giertrud Pedersd.'."
        }
      ]
    },
    {
      "id": "gjertrud-pedersdatter-buch",
      "name": "Gjertrud Pedersdatter Buch (Vesterø, Læsø · 1694–1754)",
      "shortName": "Gjertrud Buch (1694)",
      "initials": "GB",
      "gender": "F",
      "birthYear": 1694,
      "birthDate": "döpt 25 februari 1694",
      "birthPlace": "Vesterø, ön Læsø, Danmark",
      "deathYear": 1754,
      "deathDate": "begr. 9 juni 1754",
      "deathPlace": "Vesterø sogn, ön Læsø, Danmark",
      "fatherId": "peder-olufsen-buch",
      "motherId": "barbara-markorsdatter",
      "spouses": [
        "svend-hansen-drage"
      ],
      "branch": "mf",
      "summary": "Generation 10 på morfars danska sida! Döpt 25 februari 1694 i Vesterø Kirke på Læsø som dotter till Peder Olufsen Buch och Barbara Markorsdatter. Vigdes 16 januari 1724 i Vesterø Kirke med Svend Hansen Drage och blev mor till Hans Svendsen Drage (döpt 23 mars 1727). Begravd 9 juni 1754 (ca 60 år gammal).",
      "notes": "Vigsel 1724 och sonens dop 1727 direkt verifierade i Vesterø kyrkbok (bsid=172035, opslag 224, 226 & 232). Dop 25 feb 1694, begravning 9 jun 1754 samt föräldrarna Peder Olufsen Buch & Barbara Markorsdatter från publicerad Læsø-släktforskning baserad på Vesterø kyrkbok (August Nielsens og Marie Jensine Jensens slægt på Læsø, slaegtsbibliotek.dk).",
      "sources": [
        "Vesterø Enesteministerialbog 1646–1813 (Rigsarkivet bsid=172035, opslag 224, 226 & 232)",
        "August Nielsens og Marie Jensine Jensens slægt på Læsø (slaegtsbibliotek.dk)",
        "Rigsarkivet Arkivalieronline: Vesterø Sogn (Læsø) Enesteministerialbog 1646–1813, opslag 230/372 (trolovning 25 jul 1723) & 232/372 (vigsel 16 jan 1724, bild 90435122)"
      ],
      "artifacts": [
        "art-vestero-laeso-kirke"
      ],
      "events": [
        {
          "date": "25 feb 1694",
          "year": 1694,
          "type": "Dop",
          "title": "Döpt i Vesterø Kirke på Læsø",
          "placeId": "laeso",
          "place": "Vesterø Kirke, ön Læsø",
          "description": "Dotter till Peder Olufsen Buch och Barbara Markorsdatter."
        },
        {
          "date": "16 januari 1724",
          "year": 1724,
          "type": "Vigsel",
          "title": "Vigsel i Vesterø på Læsø (trolovade 25 juli 1723)",
          "placeId": "laeso",
          "place": "Vesterø sogn, ön Læsø",
          "description": "Trolovade Dom. 9 Trinit. 1723 (25 juli) och vigda Dom. 2da Epiphan. 1724 (16 januari): 'Copuleret Sven Hansen og Giertrud Pedersd.'."
        }
      ]
    },
    {
      "id": "peder-olufsen-buch",
      "name": "Peder Olufsen Buch (Vesterø, Læsø · d. 1728)",
      "shortName": "Peder Buch (d. 1728)",
      "initials": "PB",
      "gender": "M",
      "birthYear": 1665,
      "birthDate": "ca 1660–1670",
      "birthPlace": "Danmark (inflyttad till Læsø före 1692)",
      "deathYear": 1728,
      "deathDate": "begr. 29 mars 1728",
      "deathPlace": "Vesterø sogn, ön Læsø, Danmark",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "barbara-markorsdatter"
      ],
      "branch": "mf",
      "summary": "Generation 11 på morfar Alfreds danska sida! Sannolikt inflyttad till Læsø utifrån; tillnamnet Buch förekommer första gången med honom på ön 1692. Gift med Barbara Markorsdatter (1668–1753); far till tvillingarna Oluff & Else (döpta 10 jan 1692), Gjertrud (döpt 25 feb 1694) och Margrethe (döpt 21 aug 1701). Begravd 29 mars 1728 på Vesterø kyrkogård.",
      "notes": "Källa: August Nielsens og Marie Jensine Jensens slægt på Læsø (slaegtsbibliotek.dk, baserad på Vesterø kyrkbok). Källkritik: begravningsposten 1728 anger hans ålder som 'ca 47 år', vilket sannolikt är en felskrivning/underskattning av prästen eftersom han fick tvillingar redan i januari 1692.",
      "sources": [
        "August Nielsens og Marie Jensine Jensens slægt på Læsø (slaegtsbibliotek.dk)"
      ],
      "artifacts": [
        "art-vestero-laeso-kirke"
      ],
      "events": []
    },
    {
      "id": "barbara-markorsdatter",
      "name": "Barbara Markorsdatter (Vesterø, Læsø · 1668–1753)",
      "shortName": "Barbara (1668–1753)",
      "initials": "BM",
      "gender": "F",
      "birthYear": 1668,
      "birthDate": "döpt 26 juli 1668",
      "birthPlace": "Vesterø sogn, ön Læsø, Danmark",
      "deathYear": 1753,
      "deathDate": "begr. 18 september 1753",
      "deathPlace": "Vesterø sogn, ön Læsø, Danmark",
      "fatherId": "markor-joensen-laeso",
      "motherId": "ingeborg-nielsdatter-laeso",
      "spouses": [
        "peder-olufsen-buch"
      ],
      "branch": "mf",
      "summary": "Generation 11 på morfar Alfreds danska sida! Döpt den 26 juli 1668 i Vesterø Kirke på Læsø som dotter till Markor Joensen och Ingeborg Nielsdatter (faddrar: Mads Nielsen i Besgrøn, Anders Christophersen m.fl.). Gift med Peder Olufsen Buch och mor till Gjertrud Pedersdatter Buch (1694–1754). Blev hela 85–86 år gammal och begravdes som änka den 18 september 1753 på Vesterø kyrkogård.",
      "notes": "Källa: August Nielsens og Marie Jensine Jensens slægt på Læsø (slaegtsbibliotek.dk, utdrag ur Vesterø kyrkbok 1646–1813; originalskanningen ej ännu personligen kontrollerad).",
      "sources": [
        "August Nielsens og Marie Jensine Jensens slægt på Læsø (slaegtsbibliotek.dk)"
      ],
      "artifacts": [
        "art-vestero-laeso-kirke"
      ],
      "events": [
        {
          "date": "26 jul 1668",
          "year": 1668,
          "type": "Dop",
          "title": "Döpt i Vesterø Kirke på Læsø",
          "placeId": "laeso",
          "place": "Vesterø Kirke, ön Læsø",
          "description": "Dotter till Markor Joensen och Ingeborg Nielsdatter (faddrar bl.a. Mads Nielsen i Besgrøn)."
        },
        {
          "date": "18 sep 1753",
          "year": 1753,
          "type": "Begravning",
          "title": "Begravd på Vesterø kyrkogård (86 år)",
          "placeId": "laeso",
          "place": "Vesterø Kirke, ön Læsø",
          "description": "Begravd som änka, i kyrkboken angiven som '86 år och ca 7 månader gammal'."
        }
      ]
    },
    {
      "id": "markor-joensen-laeso",
      "name": "Markor Joensen (Vesterø, Læsø · vigd 1666)",
      "shortName": "Markor Joensen (1666)",
      "initials": "MJ",
      "gender": "M",
      "birthYear": 1640,
      "birthDate": "ca 1635–1645",
      "birthPlace": "Læsø, Kattegatt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "ingeborg-nielsdatter-laeso"
      ],
      "branch": "mf",
      "summary": "Generation 12 — nu delad äldsta generation på morfar Alfreds danska sida! Vigdes den 7 januari 1666 i Vesterø Kirke på Læsø med Ingeborg Nielsdatter och blev far till Barbara Markorsdatter (döpt 26 juli 1668). Född ca 1635–1645 under Christian IV:s regeringstid!",
      "notes": "Källa: August Nielsens og Marie Jensine Jensens slægt på Læsø (slaegtsbibliotek.dk, utdrag ur Vesterø kyrkbok 1646–1813: vigsel 7 jan 1666 & dottern Barbaras dop 26 jul 1668; originalskanningen ej ännu personligen kontrollerad).",
      "sources": [
        "August Nielsens og Marie Jensine Jensens slægt på Læsø (slaegtsbibliotek.dk)"
      ],
      "artifacts": [
        "art-vestero-laeso-kirke"
      ],
      "events": [
        {
          "date": "7 jan 1666",
          "year": 1666,
          "type": "Vigsel",
          "title": "Vigsel med Ingeborg Nielsdatter i Vesterø Kirke",
          "placeId": "laeso",
          "place": "Vesterø Kirke, ön Læsø",
          "description": "Generation 12 på morfars danska gren — vigda den 7 januari 1666 i Vesterø Kirke på Læsø.",
          "artifactId": "art-vestero-laeso-kirke"
        }
      ]
    },
    {
      "id": "ingeborg-nielsdatter-laeso",
      "name": "Ingeborg Nielsdatter (Vesterø, Læsø · vigd 1666)",
      "shortName": "Ingeborg (Læsø 1666)",
      "initials": "IN",
      "gender": "F",
      "birthYear": 1640,
      "birthDate": "ca 1635–1645",
      "birthPlace": "Læsø, Kattegatt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "markor-joensen-laeso"
      ],
      "branch": "mf",
      "summary": "Generation 12 på morfar Alfreds danska sida! Vigdes den 7 januari 1666 i Vesterø Kirke på ön Læsø med Markor Joensen och blev mor till Barbara Markorsdatter (döpt 26 juli 1668).",
      "notes": "Källa: August Nielsens og Marie Jensine Jensens slægt på Læsø (slaegtsbibliotek.dk, utdrag ur Vesterø kyrkbok 1646–1813).",
      "sources": [
        "August Nielsens og Marie Jensine Jensens slægt på Læsø (slaegtsbibliotek.dk)"
      ],
      "artifacts": [
        "art-vestero-laeso-kirke"
      ],
      "events": []
    },
    {
      "id": "niels-jensen-present",
      "name": "Niels Jensen Present",
      "shortName": "Niels Present",
      "initials": "NP",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1425,
      "birthDate": "ca 1425",
      "deathYear": 1485,
      "deathDate": "före 1486",
      "birthPlaceId": "malmo",
      "birthPlace": "Vollerup / Malmö, Danmark",
      "fatherId": null,
      "motherId": null,
      "occupation": "Riddare till Vollerup",
      "summary": "Generation 18 — dansk riddare till Vollerup, gift med Inger Eriksdatter Bille och far till Torben Nielsen Present. Öppnar den starkare Skarsholm-vägen till Valdemar Sejr.",
      "notes": "Bekräftad via brevet 27 mars 1471 (Lunds ärkestifts urkundsbok 4:152) och Danmarks Adels Aarbog 1909, s. 368–371 (samt DAA 1893, 1916 & Anton Blaabjerg, Slægtsforskeren 3/2018, s. 4–6).",
      "sources": [
        "Brev 27 mars 1471 (Lunds ärkestifts urkundsbok 4:152)",
        "Danmarks Adels Aarbog 1909, s. 368–371"
      ]
    },
    {
      "id": "inger-eriksdatter-bille",
      "name": "Inger Eriksdatter Bille",
      "shortName": "Inger Bille",
      "initials": "IB",
      "branch": "fm",
      "gender": "F",
      "birthYear": 1430,
      "birthDate": "ca 1430",
      "deathYear": 1495,
      "deathDate": "efter 1495",
      "birthPlaceId": "malmo",
      "birthPlace": "Vollerup / Skåne, Danmark",
      "fatherId": "erik-bentsen-bille",
      "motherId": null,
      "occupation": "Adelsdam (ätten Bille)",
      "summary": "Generation 18 — dotter till Erik Bentsen Bille till Solbjerg (och Else Jensdatter Due), gift med riddaren Niels Jensen Present till Vollerup.",
      "notes": "Diplombelagd (ca 97 % hela vägen till Valdemar Sejr, egen bedömning): I ett brev 27 mars 1471 skänker Niels Jensen till Vollerup gods till Helgeandshuset i Malmö tillsammans med syskonen Jørgen, Jens, Kirstine och Katrine Bille som arvingar efter deras morbror Trued Jensen (Due), dekan i Lund — därmed bekräftas att Niels hustru var en syster Bille. Inger satt som hans änka på Vollerup 1486 (då Peder Bille kallar henne sin farbrors dotter) och levde ännu 1495. Motstridig uppgift prövad och avförd: en stamtavla på nätet (roskildehistorie.dk) och Vollerupgaards historia (1944) anger fru Valborg Lagesdatter Brok som Niels hustru, men Valborg levde 1488 och Niels kan inte ha haft två hustrur samtidigt. Stöd för Inger som Torbens mor: Danmarks Adels Aarbog 1909 anger henne som Niels enda hustru, och namnskicket stämmer (Torben Bille & Torben Galen → Torben Present → dottern Inger). Svaghet: inget känt brev namnger Inger rakt ut som Torbens mor.",
      "sources": [
        "Brev 27 mars 1471 (Lunds ärkestifts urkundsbok 4:152; Kenth Hansen, Medeltida stadsaristokrati 2020, s. 354 nr 83)",
        "Danmarks Adels Aarbog 1909, s. 368–371",
        "Peder Billes uttalande 1486 (Inger Eriksdatter i Vollerup) — obs: inget känt brev kallar henne Torbens mor rakt ut"
      ],
      "photoUrl": "assets/images/bille-vapen.jpg",
      "photoFit": "contain"
    },
    {
      "id": "erik-bentsen-bille",
      "name": "Erik Bentsen Bille",
      "shortName": "Erik Bille",
      "initials": "EB",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1400,
      "birthDate": "ca 1400",
      "deathYear": 1455,
      "deathDate": "ca 1455",
      "birthPlaceId": "skarsholm",
      "birthPlace": "Solbjerg, Själland, Danmark",
      "fatherId": "bent-jonsen-bille",
      "motherId": "inger-torbensdatter-galen",
      "occupation": "Herre till Solbjerg",
      "summary": "Generation 19 — herre till Solbjerg av den mäktiga danska adelsätten Bille, son till Bent Jonsen Bille och Inger Torbensdatter Galen.",
      "notes": "Källa: Danmarks Adels Aarbog & Anton Blaabjerg (Slægtsforskeren 3/2018).",
      "sources": [
        "Danmarks Adels Aarbog (Bille) & Anton Blaabjerg, Slægtsforskeren 3/2018, s. 4–6",
        "Brev 1486 (Peder Bille om sin farbrors dotter Inger Eriksdatter)"
      ],
      "photoUrl": "assets/images/bille-vapen.jpg",
      "photoFit": "contain"
    },
    {
      "id": "bent-jonsen-bille",
      "name": "Bent Jonsen Bille",
      "shortName": "Bent Bille",
      "initials": "BB",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1370,
      "birthDate": "ca 1370",
      "deathYear": 1441,
      "deathDate": "ca 1441",
      "birthPlaceId": "skarsholm",
      "birthPlace": "Solbjerg & Allindemagle, Själland",
      "fatherId": null,
      "motherId": null,
      "occupation": "Riddare till Solbjerg & Allindemagle",
      "summary": "Generation 20 — dansk riddare till Solbjerg och Allindemagle, gift med Inger Torbensdatter Galen.",
      "notes": "Kyrko-/diplombelagd: Diplomatarium Danicum 14010105001 (arvskifte 1401 nämner Bent Bille som svärson till Kirstine Eriksdatter) samt två brev från Åhus 6 april 1434.",
      "sources": [
        "Arvskiftet 1401 (Diplomatarium Danicum 14010105001)",
        "Två brev från Åhus 6 april 1434 (Diplomatarium Danicum)"
      ],
      "photoUrl": "assets/images/bille-vapen.jpg",
      "photoFit": "contain"
    },
    {
      "id": "inger-torbensdatter-galen",
      "name": "Inger Torbensdatter Galen",
      "shortName": "Inger Galen",
      "initials": "IG",
      "branch": "fm",
      "gender": "F",
      "birthYear": 1375,
      "birthDate": "ca 1375",
      "deathYear": 1435,
      "deathDate": "ca 1435",
      "birthPlaceId": "skarsholm",
      "birthPlace": "Själland, Danmark",
      "fatherId": "torben-pedersen-galen",
      "motherId": "kirstine-eriksdatter-skarsholm",
      "occupation": "Adelsdam (ätten Galen)",
      "summary": "Generation 20 — dotter till riddaren Torbern Pedersen Galen och Kirstine Eriksdatter Skarsholm, gift med Bent Jonsen Bille.",
      "notes": "Källa: Danmarks Adels Aarbog & Anton Blaabjerg (Slægtsforskeren 3/2018).",
      "sources": [
        "Arvskiftet 1401 (Diplomatarium Danicum 14010105001)",
        "Danmarks Adels Aarbog & Anton Blaabjerg, Slægtsforskeren 3/2018, s. 4–6"
      ]
    },
    {
      "id": "kirstine-eriksdatter-skarsholm",
      "name": "Kirstine Eriksdatter (Skarsholm)",
      "shortName": "Kirstine Eriksdatter",
      "initials": "KE",
      "branch": "fm",
      "gender": "F",
      "birthYear": 1347,
      "birthDate": "ca 1347",
      "deathYear": 1432,
      "deathDate": "1432",
      "birthPlaceId": "skarsholm",
      "birthPlace": "Skarsholm, Själland, Danmark",
      "fatherId": "erik-barnumsen-skarsholm",
      "motherId": null,
      "occupation": "Adelsdam (Skarsholm-ätten)",
      "summary": "Generation 21 — dotter till riddaren Erik Barnumsen på Skarsholm och Gertrud Pedersdatter Grubbe, gift med Torbern Pedersen Galen.",
      "notes": "Diplombelagd: Diplomatarium Danicum 14010105001 (1401) och 14070728001 (1407, kallar Kirstine dotter till Erik Barnumsen) samt brev från Åhus 6 april 1434.",
      "sources": [
        "Arvskiftet 1401 (Diplomatarium Danicum 14010105001)",
        "Brev 1407 (Diplomatarium Danicum 14070728001)",
        "Två brev från Åhus 6 april 1434"
      ]
    },
    {
      "id": "erik-barnumsen-skarsholm",
      "name": "Erik Barnumsen (Skarsholm)",
      "shortName": "Erik Barnumsen",
      "initials": "EB",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1315,
      "birthDate": "ca 1315",
      "deathYear": 1369,
      "deathDate": "ca 1369",
      "birthPlaceId": "skarsholm",
      "birthPlace": "Skarsholm, Själland, Danmark",
      "fatherId": "barnum-eriksen-skarsholm",
      "motherId": null,
      "occupation": "Riddare på Skarsholm",
      "summary": "Generation 22 — själländsk riddare på borgen Skarsholm vid Skarridsø, gift med Gertrud Pedersdatter Grubbe.",
      "notes": "Källa: Danmarks Adels Aarbog & Anton Blaabjerg (Slægtsforskeren 3/2018).",
      "sources": [
        "Brev 1407 (Diplomatarium Danicum 14070728001)",
        "Danmarks Adels Aarbog & Anton Blaabjerg, Slægtsforskeren 3/2018, s. 4–6"
      ]
    },
    {
      "id": "barnum-eriksen-skarsholm",
      "name": "Barnum Eriksen (Skarsholm)",
      "shortName": "Barnum Eriksen",
      "initials": "BE",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1285,
      "birthDate": "ca 1285",
      "deathYear": 1335,
      "deathDate": "ca 1335",
      "birthPlaceId": "skarsholm",
      "birthPlace": "Skarsholm, Själland, Danmark",
      "fatherId": "erik-knudsen-skarsholm",
      "motherId": null,
      "occupation": "Adelsman (Skarsholm)",
      "summary": "Generation 23 — son till Erik Knudsen till Skarsholm och far till riddaren Erik Barnumsen.",
      "notes": "Diplombelagd! Påven Johannes XXII:s brev 2 juni 1329 (om Knardrups kloster) kallar honom uttryckligen son till \"Erici de Scarwesyoholm ducis Halandie\" (Erik av Skarresøholm, hertig av Halland). Källa: Ny Kirkehistoriske Samlinger 4, s. 199–201, nr 128.",
      "sources": [
        "Påven Johannes XXII:s brev 2 juni 1329 (Ny Kirkehistoriske Samlinger 4, s. 199–201, nr 128)",
        "Danmarks Adels Aarbog & Anton Blaabjerg, Slægtsforskeren 3/2018, s. 4–6"
      ]
    },
    {
      "id": "erik-knudsen-skarsholm",
      "name": "Erik Knudsen till Skarsholm",
      "shortName": "Erik Skarsholm",
      "initials": "ES",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1250,
      "birthDate": "ca 1250",
      "deathYear": 1304,
      "deathDate": "1304",
      "birthPlaceId": "skarsholm",
      "birthPlace": "Skarsholm, Själland, Danmark",
      "fatherId": "hertig-knud-valdemarsen",
      "motherId": null,
      "occupation": "Drots & herre till Skarsholm",
      "summary": "Generation 24 — herre till Skarsholm på Själland, son till hertig Knud Valdemarsen och sonson till kung Valdemar II Sejr.",
      "notes": "Diplombelagd som far till Barnum i påven Johannes XXII:s brev 2 juni 1329 (\"Erici de Scarwesyoholm ducis Halandie\", Ny Kirkehistoriske Samlinger 4, s. 199–201, nr 128); medeltida gravlista visar att han vilar hos sin far hertig Knud (kung Valdemars son).",
      "sources": [
        "Påven Johannes XXII:s brev 2 juni 1329 (Ny Kirkehistoriske Samlinger 4, s. 199–201, nr 128)",
        "Medeltida gravlista (vilar hos sin far hertig Knud)"
      ]
    },
    {
      "id": "hertig-knud-valdemarsen",
      "name": "Hertig Knud Valdemarsen",
      "shortName": "Knud Valdemarsen",
      "initials": "KV",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1207,
      "birthDate": "ca 1207",
      "deathYear": 1260,
      "deathDate": "1260",
      "birthPlaceId": "skarsholm",
      "birthPlace": "Danmark (Ringsted)",
      "fatherId": "valdemar-ii-sejr",
      "motherId": null,
      "occupation": "Hertig av Estland, Blekinge & Lolland",
      "summary": "Generation 25 — utomäktenskaplig son till kung Valdemar II Sejr (med Helena Guttormsdotter). Hertig av Estland, Blekinge och Lolland; stamfar för Skarsholm-ätten.",
      "notes": "Väl belagd i dansk medeltidshistoria; länken från Present → Bille → Galen → Skarsholm → Hertig Knud är den mest kända troliga kungalinjen i dansk släktforskning (Anton Blaabjerg, Slægtsforskeren 3/2018).",
      "sources": [
        "Medeltida gravlista & dansk rikshistoria (hertig av Estland, Blekinge & Lolland)",
        "Anton Blaabjerg, Slægtsforskeren 3/2018, s. 4–6"
      ]
    },
    {
      "id": "valdemar-ii-sejr",
      "name": "Kung Valdemar II Sejr av Danmark",
      "shortName": "Valdemar Danmark",
      "initials": "VD",
      "photoUrl": "assets/images/valdemar-ii-sejr.jpg",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1170,
      "birthDate": "1170",
      "deathYear": 1241,
      "deathDate": "28 mars 1241",
      "birthPlaceId": "skarsholm",
      "birthPlace": "Danmark (Ringsted)",
      "fatherId": "valdemar-i-danmark",
      "motherId": "sofia-av-minsk",
      "occupation": "Kung av Danmark (1202–1241)",
      "summary": "Generation 26 — Danmarks berömde medeltidskung Valdemar Sejr (\"Segraren\"), son till Valdemar I den store. Via hans son hertig Knud och Skarsholm-ätten knyts ditt träd till det danska kungahuset och Gorm den gamle!",
      "notes": "Räknas nu som anfader (tillsammans med danska kungalinjen bakåt till Gorm den gamle). Bygger på skriftliga källor, bedöms till ca 97 %. Svagaste punkterna är att Kerstin Dufva på Olsnäs är Lars Dufvas dotter (dombok 1647 & Elgenstierna), och att Inger Bille är Torben Presents mor (brev 27/3 1471 & DAA 1909). Källor: Anton Blaabjerg (Slægtsforskeren 3/2018), DAA & Diplomatarium Danicum. Inte anfäder: Birger jarl och Magnus Ladulås är endast sidogrenssläktingar (Magnus Ladulås mormor Rikissa var syster till Valdemar Sejr, så Magnus var syssling till hertig Erik Knudsen).",
      "sources": [
        "Anton Blaabjerg, Slægtsforskeren 3/2018, s. 4–6",
        "Danmarks Adels Aarbog (1893, 1909, 1916) & Diplomatarium Danicum (1401, 1407, 1434)",
        "Påvebrev 2 juni 1329 & brev 27 mars 1471 (helhetsbedömning ~97 %, egen bedömning)"
      ],
      "events": [
        {
          "year": 1170,
          "date": "1170",
          "type": "Födelse",
          "title": "Född som prins av Danmark",
          "place": "Danmark",
          "placeId": "skarsholm",
          "description": "Son till kung Valdemar I den store och drottning Sofia av Minsk."
        },
        {
          "year": 1202,
          "date": "25 dec 1202",
          "type": "Kröning",
          "title": "Krönt till kung av Danmark",
          "place": "Lund, Skåne",
          "placeId": "malmo",
          "description": "Efterträdde sin äldre bror Knut VI och byggde upp det danska Östersjöväldet."
        },
        {
          "year": 1219,
          "date": "15 jun 1219",
          "type": "Slag",
          "title": "Slaget vid Lyndanisse (Estland)",
          "place": "Estland",
          "description": "Enligt traditionen föll Dannebrogen från himlen under fälttåget i Estland."
        },
        {
          "year": 1241,
          "date": "28 mar 1241",
          "type": "Död",
          "title": "Avled i Vordingborg & gravsatt i Ringsted",
          "place": "Ringsted, Själland",
          "placeId": "skarsholm",
          "description": "Utfärdade strax före sin död Jyske Lov (1241) och gravsattes i S:t Bendts kirke i Ringsted."
        }
      ]
    },
    {
      "id": "sofia-av-minsk",
      "name": "Sofia av Minsk (drottning av Danmark)",
      "shortName": "Sofia Minsk",
      "initials": "SM",
      "branch": "fm",
      "gender": "F",
      "birthYear": 1140,
      "birthDate": "ca 1140",
      "deathYear": 1198,
      "deathDate": "5 maj 1198",
      "birthPlaceId": "skarsholm",
      "birthPlace": "Minsk / Danmark",
      "fatherId": null,
      "motherId": "richeza-av-polen-drottning",
      "occupation": "Drottning av Danmark",
      "summary": "Generation 27 — gift med kung Valdemar I den store och mor till kung Valdemar II Sejr. Hennes far är historiskt omtvistad (Volodar av Minsk?), men hennes mor var Richeza av Polen (drottning av Sverige) — vilket ger en väl underbyggd väg (anfader, ca 90–95 %) till Polens kungahus (Mieszko I & Bolesław I)!",
      "notes": "Anfader (ca 90–95 %, egen bedömning) via Present → Bille → Skarsholm → Valdemar Sejr. Källa: Wikipedia (bör på sikt kontrolleras mot Dansk Biografisk Leksikon).",
      "sources": [
        "Wikipedia / Dansk Biografisk Leksikon (drottning Sofia av Minsk)",
        "Anfader (ca 90–95 %, egen bedömning) via Valdemar II Sejr"
      ],
      "photoUrl": "assets/images/valdemar-sofia-1157.jpg",
      "photoFit": "contain"
    },
    {
      "id": "richeza-av-polen-drottning",
      "name": "Richeza av Polen (drottning av Sverige)",
      "shortName": "Richeza Polen",
      "initials": "RP",
      "branch": "fm",
      "gender": "F",
      "birthYear": 1116,
      "birthDate": "12 april 1116",
      "deathYear": 1156,
      "deathDate": "efter 1156",
      "birthPlaceId": "krakow",
      "birthPlace": "Polen / Sverige",
      "fatherId": "boleslaw-iii-polen",
      "motherId": null,
      "occupation": "Drottning av Sverige (g.m. Magnus Nilsson & Sverker d.ä.)",
      "summary": "Generation 28 — dotter till Polens hertig Bolesław III och drottning av Sverige! Mor till Sofia av Minsk.",
      "notes": "Anfader (ca 90–95 %, egen bedömning) via Valdemar II Sejr & Sofia av Minsk. Kopplar direkt till Bolesław III → Bolesław I den tappre → Mieszko I. Källa: Wikipedia / SBL.",
      "sources": [
        "Wikipedia / Svenskt biografisk leksikon (drottning Rikissa av Polen)",
        "Anfader (ca 90–95 %, egen bedömning) via Sofia av Minsk & Valdemar Sejr"
      ]
    },
    {
      "id": "ingeborg-av-kiev",
      "name": "Ingeborg av Kiev",
      "shortName": "Ingeborg Kiev",
      "initials": "IK",
      "branch": "fm",
      "gender": "F",
      "birthYear": 1100,
      "birthDate": "ca 1100",
      "deathYear": 1137,
      "deathDate": "efter 1137",
      "birthPlaceId": "kiev",
      "birthPlace": "Kievriket / Danmark",
      "fatherId": "mstislav-i-av-kiev",
      "motherId": "kristina-ingesdotter",
      "occupation": "Prinsessa av Kievriket",
      "summary": "Generation 28 — dotter till storfurst Mstislav I av Kiev och svenska prinsessan Kristina Ingesdotter. Gift med danske hertigen Knud Lavard och mor till kung Valdemar I den store!",
      "notes": "Anfader (ca 90 %, egen bedömning) via Present → Skarsholm → Valdemar II Sejr. Förbinder trädet med både kung Inge den äldre av Sverige, kung Harald Godwinson av England (Hastings 1066) och Olof Skötkonung.",
      "sources": [
        "Wikipedia / Dansk Biografisk Leksikon (Ingeborg av Kiev)",
        "Anfader (ca 90 %, egen bedömning) via Valdemar I den store & Valdemar II Sejr"
      ]
    },
    {
      "id": "mstislav-i-av-kiev",
      "name": "Mstislav I den store av Kiev",
      "shortName": "Mstislav Kiev",
      "initials": "MK",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1076,
      "birthDate": "1 juni 1076",
      "deathYear": 1132,
      "deathDate": "14 april 1132",
      "birthPlaceId": "kiev",
      "birthPlace": "Kievriket",
      "fatherId": "vladimir-monomach",
      "motherId": "gytha-av-wessex",
      "occupation": "Storfurste av Kievriket (1125–1132)",
      "summary": "Generation 29 — storfurste av Kievriket (i nordiska sagor kallad Harald, uppkallad efter sin morfar kung Harald Godwinson av England!). Gift med svenska kungadottern Kristina Ingesdotter.",
      "notes": "Anfader (ca 90 %, egen bedömning) via Valdemar II Sejr & Ingeborg av Kiev. Källa: Wikipedia.",
      "sources": [
        "Wikipedia (Mstislav I av Kiev / Harald)",
        "Trolig linje via Ingeborg av Kiev"
      ],
      "photoUrl": "assets/images/mstislav-i-miniatyr.jpg",
      "photoFit": "cover"
    },
    {
      "id": "kristina-ingesdotter",
      "name": "Kristina Ingesdotter av Sverige",
      "shortName": "Kristina Sverige",
      "initials": "KS",
      "branch": "fm",
      "gender": "F",
      "birthYear": 1078,
      "birthDate": "ca 1078",
      "deathYear": 1122,
      "deathDate": "18 januari 1122",
      "birthPlaceId": "sigtuna",
      "birthPlace": "Sverige / Kievriket",
      "fatherId": "inge-den-aldre",
      "motherId": null,
      "occupation": "Svensk prinsessa & storfurstinna av Kiev",
      "summary": "Generation 29 — dotter till Sveriges kung Inge den äldre! Gift med storfurst Mstislav I av Kiev och mor till Ingeborg av Kiev.",
      "notes": "Anfader (ca 90 %, egen bedömning) via Valdemar II Sejr & Ingeborg av Kiev. Källa: Wikipedia / SBL.",
      "sources": [
        "Wikipedia / Svenskt biografisk leksikon (Kristina Ingesdotter)",
        "Anfader (ca 90 %, egen bedömning) via Mstislav I & Ingeborg av Kiev"
      ]
    },
    {
      "id": "inge-den-aldre",
      "name": "Kung Inge den äldre av Sverige",
      "shortName": "Inge Sverige",
      "initials": "IS",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1050,
      "birthDate": "ca 1050",
      "deathYear": 1105,
      "deathDate": "ca 1105",
      "birthPlaceId": "sigtuna",
      "birthPlace": "Sverige",
      "fatherId": null,
      "motherId": null,
      "occupation": "Kung av Sverige (Stenkilska ätten)",
      "summary": "Generation 30 — Sveriges kristne kung av Stenkilska ätten, som gjorde slut på blotet i Gamla Uppsala och befäste kristendomen i Sverige. Far till Kristina Ingesdotter.",
      "notes": "Anfader (ca 90 %, egen bedömning) via Valdemar II Sejr → Ingeborg av Kiev → Kristina Ingesdotter. Källa: Wikipedia / SBL.",
      "sources": [
        "Wikipedia / Svenskt biografisk leksikon (Kung Inge den äldre)",
        "Anfader (ca 90 %, egen bedömning) via Kristina Ingesdotter"
      ]
    },
    {
      "id": "vladimir-monomach",
      "name": "Vladimir II Monomach av Kiev",
      "shortName": "Vladimir Kiev",
      "initials": "VK",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1053,
      "birthDate": "26 maj 1053",
      "deathYear": 1125,
      "deathDate": "19 maj 1125",
      "birthPlaceId": "kiev",
      "birthPlace": "Kievriket",
      "fatherId": "vsevolod-i-av-kiev",
      "motherId": null,
      "occupation": "Storfurste av Kievriket (1113–1125)",
      "summary": "Generation 30 — en av Kievrikets mest berömda storfurstar, son till Vsevolod I och sonson till Jaroslav den vise & Ingegerd Olofsdotter. Gift med Gytha av Wessex.",
      "notes": "Anfader (ca 90 %, egen bedömning) via Valdemar II Sejr & Ingeborg av Kiev. Källa: Wikipedia. Anmärkning: Vladimir Monomachs mor var troligen av den bysantinska släkten Monomachos, men exakt släktskap till kejsar Konstantin IX är okänt.",
      "sources": [
        "Wikipedia (Vladimir II Monomach av Kiev)",
        "Anfader (ca 90 %, egen bedömning) via Mstislav I & Ingeborg av Kiev"
      ]
    },
    {
      "id": "gytha-av-wessex",
      "name": "Gytha av Wessex",
      "shortName": "Gytha Wessex",
      "initials": "GW",
      "branch": "fm",
      "gender": "F",
      "birthYear": 1053,
      "birthDate": "ca 1053",
      "deathYear": 1098,
      "deathDate": "ca 1098",
      "birthPlaceId": "hastings",
      "birthPlace": "Wessex, England / Kievriket",
      "fatherId": "harald-godwinson",
      "motherId": null,
      "occupation": "Engelsk prinsessa (dotter till Harald Godwinson)",
      "summary": "Generation 30 — dotter till Englands kung Harald Godwinson! Flydde efter faderns död vid slaget vid Hastings 1066 till Skandinavien (kung Sven Estridsen) och giftes bort med Vladimir Monomach av Kiev.",
      "notes": "Anfader (ca 90 %, egen bedömning) via Valdemar II Sejr & Mstislav I av Kiev. Källa: Wikipedia. Svagast i Kiev-kedjan: Gythas äktenskap med Vladimir Monomach är främst känt från Saxo (ca 1200) och andra nordiska källor.",
      "sources": [
        "Wikipedia (Gytha of Wessex)",
        "Anfader (ca 90 %, egen bedömning) via Mstislav I & Ingeborg av Kiev"
      ]
    },
    {
      "id": "harald-godwinson",
      "name": "Kung Harald Godwinson av England",
      "shortName": "Harald England",
      "initials": "HE",
      "photoUrl": "assets/images/bayeux-harald-1066.jpg",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1022,
      "birthDate": "ca 1022",
      "deathYear": 1066,
      "deathDate": "14 oktober 1066",
      "birthPlaceId": "hastings",
      "birthPlace": "Wessex / Hastings, England",
      "fatherId": null,
      "motherId": null,
      "occupation": "Kung av England (stupade vid Hastings 1066)",
      "summary": "Generation 31 — Englands siste anglosaxiske kung, som stupade i det världsberömda slaget vid Hastings den 14 oktober 1066 mot Vilhelm Erövraren! Far till Gytha av Wessex och morfar till Mstislav I av Kiev.",
      "notes": "Anfader (ca 90 %, egen bedömning) via Present → Bille → Skarsholm → Valdemar Sejr → Ingeborg av Kiev → Mstislav I → Gytha av Wessex. Källa: Wikipedia.",
      "sources": [
        "Wikipedia (Harold Godwinson, slaget vid Hastings 1066)",
        "Bayeux-tapeten (Scen 57)",
        "Anfader (ca 90 %, egen bedömning) via Gytha av Wessex & Mstislav I"
      ]
    },
    {
      "id": "vsevolod-i-av-kiev",
      "name": "Vsevolod I av Kiev",
      "shortName": "Vsevolod Kiev",
      "initials": "VK",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1030,
      "birthDate": "1030",
      "deathYear": 1093,
      "deathDate": "13 april 1093",
      "birthPlaceId": "kiev",
      "birthPlace": "Kievriket",
      "fatherId": "jaroslav-den-vise",
      "motherId": "ingegerd-olofsdotter",
      "occupation": "Storfurste av Kievriket (1078–1093)",
      "summary": "Generation 31 — son till Jaroslav den vise och svenska prinsessan Ingegerd Olofsdotter (dotter till Olof Skötkonung). Far till Vladimir Monomach.",
      "notes": "Anfader (ca 90 %, egen bedömning) via Valdemar II Sejr och Ingeborg av Kiev — knyter linjen vidare till Jaroslav den vise, Ingegerd Olofsdotter, Olof Skötkonung och Erik Segersäll. Källa: Wikipedia.",
      "sources": [
        "Wikipedia (Vsevolod I av Kiev)",
        "Trolig linje via Vladimir Monomach & Ingeborg av Kiev"
      ],
      "photoUrl": "assets/images/vsevolod-i-radziwill.jpg",
      "photoFit": "cover"
    },
    {
      "id": "karl-olausson-roy",
      "name": "Karl Olausson Roy",
      "shortName": "Karl Roy",
      "initials": "KR",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1863,
      "birthDate": "10 juni 1863",
      "deathYear": 1928,
      "deathDate": "troligen 1928",
      "birthPlaceId": "valla-tjorn",
      "birthPlace": "Efja, Valla, Tjörn (senare Masthugget)",
      "fatherId": "olaus-johansson-efja",
      "motherId": "britta-maria-jonasdotter-efja",
      "occupation": "Målare (Masthugget, Göteborg)",
      "summary": "Generation 6 — målare i Masthugget i Göteborg, född 1863 i Valla på Tjörn. Gift med Josefina Matilda Svensdotter från Skepplanda; far till Anna Matilda Ottilia Olausson Roy (f. 1886) och fem syskon.",
      "notes": "Kyrkboksbekräftad som Annas far i Masthuggs födelsebok 1886 (SCB SE/RA/420401/01/H 1 AA/867, nr 432) samt folkräkningarna 1900 och 1910. Kopplingen till föräldrarna på Efja i Valla bygger på folkräkningen 1880 (där Karl f. 1863 och systern Ingegärd Kristina f. 1866 står i samma hushåll) — nu kyrkboksbekräftad! Valla kyrkoarkiv (SE/GLA/13608): C/5 1863 nr 36 (bild A0027194_00014) samt husförhörslängd A I/33, s. 21 (bild C0042648_00030, Efja).",
      "sources": [
        "Valla kyrkoarkiv SE/GLA/13608/C/5 (1863 nr 36, bild A0027194_00014)",
        "Valla husförhörslängd A I/33 s. 21 (Efja, bild C0042648_00030)",
        "Masthuggs födelsebok 1886 nr 432 & Folkräkningarna 1880, 1900, 1910"
      ],
      "photoUrl": "assets/images/valla-kyrka-tjorn.jpg",
      "photoFit": "cover",
      "events": [
        {
          "date": "10 juni 1863",
          "year": 1863,
          "type": "Födelse",
          "title": "Född & döpt på Efja (Valla C/5 nr 36)",
          "placeId": "valla-tjorn",
          "place": "Efja, Valla, Tjörn",
          "description": "Född 10 juni och döpt 13 juni 1863 på Efja i Valla, son till Olaus Johansson och Britta Maria Jonasdotter.",
          "artifactId": "art-karl-roy-dop-1863"
        }
      ]
    },
    {
      "id": "josefina-matilda-svensdotter",
      "name": "Josefina Matilda Svensdotter",
      "shortName": "Josefina Svensdotter",
      "initials": "JS",
      "branch": "fm",
      "gender": "F",
      "birthYear": 1854,
      "birthDate": "1854",
      "deathYear": 1930,
      "deathDate": "efter 1930",
      "birthPlaceId": "masthugget",
      "birthPlace": "Skepplanda / Masthugget, Göteborg",
      "fatherId": null,
      "motherId": null,
      "occupation": "Målarhustru (Masthugget, Göteborg)",
      "summary": "Generation 6 — född 1854 i Skepplanda, gift med målaren Karl Olausson Roy i Masthugget, Göteborg. Mor till Anna Matilda Ottilia Olausson Roy (f. 1886) och fem syskon; levde som änka 1930.",
      "notes": "Kyrkboksbekräftad i Masthuggs födelsebok 1886 (nr 432) samt folkräkningarna 1900, 1910 och 1930.",
      "sources": [
        "SCB Göteborgs Masthugg 1886 nr 432 (bild A0036366_00462)",
        "Folkräkningarna 1900, 1910 och 1930"
      ]
    },
    {
      "id": "olaus-johansson-efja",
      "name": "Olaus Johansson (Efja, Valla)",
      "shortName": "Olaus Johansson",
      "initials": "OJ",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1835,
      "birthDate": "9 november 1835",
      "deathYear": null,
      "deathDate": "",
      "birthPlaceId": "valla-tjorn",
      "birthPlace": "Mellby mark / Efja, Valla, Tjörn",
      "fatherId": "johannes-johansson-mellby",
      "motherId": "britta-olsdotter-mellby",
      "occupation": "Hemmansägare på Efja (Ävja), Valla",
      "summary": "Generation 7 — hemmansägare på gården Efja (Ävja) i Valla socken på Tjörn, född 1835 i Valla. Gift med Britta Maria Jonasdotter (f. 1830); far till Karl Olausson Roy (f. 1863) och Ingegärd Kristina (f. 1866).",
      "notes": "Kyrkboksbekräftad: Valla kyrkoarkiv (SE/GLA/13608) C/4 (bild C0042657_00073, född 9/11 1835 på Mellby mark) samt husförhörslängd A I/33 s. 21 (bild C0042648_00030, Efja).",
      "sources": [
        "Valla kyrkoarkiv SE/GLA/13608/C/4 (bild C0042657_00073, f. 9/11 1835)",
        "Valla husförhörslängd A I/33 s. 21 (Efja, bild C0042648_00030)"
      ],
      "photoUrl": "assets/images/karl-roy-dop-1863.jpg",
      "photoFit": "cover"
    },
    {
      "id": "britta-maria-jonasdotter-efja",
      "name": "Britta Maria Jonasdotter",
      "shortName": "Britta Jonasdotter",
      "initials": "BJ",
      "branch": "fm",
      "gender": "F",
      "birthYear": 1830,
      "birthDate": "11 januari 1830",
      "deathYear": null,
      "deathDate": "",
      "birthPlaceId": "valla-tjorn",
      "birthPlace": "Övre Bråland / Efja, Valla, Tjörn",
      "fatherId": "jonas-mattsson-braland",
      "motherId": "christina-andersdotter-braland",
      "occupation": "Hemmansägarhustru på Efja, Valla",
      "summary": "Generation 7 — född 1830 i Valla på Tjörn, gift med hemmansägaren Olaus Johansson på Efja (Ävja) i Valla.",
      "notes": "Kyrkboksbekräftad: Valla kyrkoarkiv (SE/GLA/13608) C/4 (bild C0042657_00056, född 11/1 1830 i Övre Bråland) samt husförhörslängd A I/33 s. 21 (bild C0042648_00030, Efja).",
      "sources": [
        "Valla kyrkoarkiv SE/GLA/13608/C/4 (bild C0042657_00056, f. 11/1 1830)",
        "Valla husförhörslängd A I/33 s. 21 (Efja, bild C0042648_00030)"
      ]
    },
    {
      "id": "johannes-johansson-mellby",
      "name": "Johannes Johansson (Mellby mark)",
      "shortName": "Johannes Johansson",
      "initials": "JJ",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1798,
      "birthDate": "30 november 1798",
      "deathYear": null,
      "deathDate": "",
      "birthPlaceId": "valla-tjorn",
      "birthPlace": "Munkerholm / Mellby mark, Valla",
      "fatherId": "johan-svanberg",
      "motherId": "cecilia-torbjornsdotter",
      "occupation": "Torpare på Mellby mark, Valla",
      "summary": "Generation 8 — torpare på Mellby mark i Valla socken på Tjörn, gift med Britta Olsdotter och far till Olaus Johansson (f. 9/11 1835).",
      "notes": "Kyrkboksbekräftad via sonen Olaus födelsenotis: Valla kyrkoarkiv SE/GLA/13608: C/4 (bild C0042657_00073), födelsebok C/3 (bild C0042656_00081, född 30/11 1798 på Munkerholm) & husförhörslängd A I/29 s. 71 (bild C0042644_00046).",
      "sources": [
        "Valla kyrkoarkiv SE/GLA/13608/C/3 (bild C0042656_00081, f. 30/11 1798 Munkerholm)",
        "Valla A I/29 s. 71 (bild C0042644_00046) & C/4 (C0042657_00073)"
      ]
    },
    {
      "id": "britta-olsdotter-mellby",
      "name": "Britta (Börta) Olsdotter",
      "shortName": "Britta Olsdotter",
      "initials": "BO",
      "branch": "fm",
      "gender": "F",
      "birthYear": 1794,
      "birthDate": "7 december 1794",
      "deathYear": null,
      "deathDate": "",
      "birthPlaceId": "valla-tjorn",
      "birthPlace": "Ödegärdet / Mellby mark, Valla",
      "fatherId": "olof-svensson-odegardet",
      "motherId": "borta-andersdotter-odegardet",
      "occupation": "Torparhustru på Mellby mark, Valla",
      "summary": "Generation 8 — gift med torparen Johannes Johansson på Mellby mark i Valla, Tjörn; mor till Olaus Johansson (f. 9/11 1835).",
      "notes": "Kyrkboksbekräftad i Valla kyrkoarkiv (SE/GLA/13608): födelsebok C/3 (bild C0042656_00065, född 7/12 1794 på Ödegärdet) & husförhörslängd A I/29 s. 71 (bild C0042644_00046).",
      "sources": [
        "Valla kyrkoarkiv SE/GLA/13608/C/3 (bild C0042656_00065, f. 7/12 1794 Ödegärdet)",
        "Valla A I/29 s. 71 (bild C0042644_00046)"
      ]
    },
    {
      "id": "jonas-mattsson-braland",
      "name": "Jonas Mattsson (Övre Bråland)",
      "shortName": "Jonas Mattsson",
      "initials": "JM",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1801,
      "birthDate": "25 juli 1801",
      "deathYear": 1848,
      "deathDate": "2 juni 1848",
      "birthPlaceId": "valla-tjorn",
      "birthPlace": "Övre Bråland, Valla, Tjörn",
      "fatherId": "mathis-christensson-braland",
      "motherId": "borta-persdotter-braland",
      "occupation": "Åbo i Övre Bråland, Valla",
      "summary": "Generation 8 — åbo (gårdsbrukare) i Övre Bråland i Valla socken på Tjörn, gift med Christina Andersdotter och far till Britta Maria Jonasdotter (f. 11/1 1830).",
      "notes": "Kyrkboksbekräftad via dottern Britta Marias födelsenotis: Valla kyrkoarkiv SE/GLA/13608: C/4 (bild C0042657_00056), födelsebok C/3 (bild C0042656_00090, född 25/7 1801 i Övre Bråland) & husförhörslängd A I/29 s. 124 (bild C0042644_00073, död 2/6 1848).",
      "sources": [
        "Valla kyrkoarkiv SE/GLA/13608/C/3 (bild C0042656_00090, f. 25/7 1801 Övre Bråland)",
        "Valla A I/29 s. 124 (bild C0042644_00073, d. 2/6 1848)"
      ]
    },
    {
      "id": "christina-andersdotter-braland",
      "name": "Christina Andersdotter (Övre Bråland)",
      "shortName": "Christina Andersdotter",
      "initials": "CA",
      "branch": "fm",
      "gender": "F",
      "birthYear": 1807,
      "birthDate": "troligen 29 december 1807",
      "deathYear": null,
      "deathDate": "",
      "birthPlaceId": "valla-tjorn",
      "birthPlace": "Lind / Övre Bråland, Valla, Tjörn",
      "fatherId": "anders-christiansson-lind",
      "motherId": "margareta-svensdotter-lind",
      "occupation": "Bondhustru i Övre Bråland, Valla",
      "summary": "Generation 8 — gift med åbon Jonas Mattsson i Övre Bråland, Valla på Tjörn; mor till Britta Maria Jonasdotter (f. 11/1 1830).",
      "notes": "Husförhörslängderna (Valla A I/29 s. 124, A I/30 s. 126) anger omöjliga datumet 29/2 1807 (ej skottår) — troligen felskrivning för 29/12 1807 i Lind (Valla C/3, bild C0042656_00108). Föräldralänken därför märkt som trolig.",
      "sources": [
        "Valla kyrkoarkiv A I/29 s. 124 (C0042644_00073) & A I/30 s. 126 (C0042645_00074)",
        "Valla C/3 (bild C0042656_00108, troligen f. 29/12 1807 i Lind)"
      ]
    },
    {
      "id": "johan-svanberg",
      "name": "Johan Svanberg (båtsman)",
      "shortName": "Johan Svanberg",
      "initials": "JS",
      "branch": "fm",
      "gender": "M",
      "birthYear": null,
      "birthDate": "",
      "deathYear": null,
      "deathDate": "",
      "birthPlaceId": "valla-tjorn",
      "birthPlace": "Munkerholm & Svanviks mark, Valla",
      "fatherId": null,
      "motherId": null,
      "occupation": "Båtsman (Munkerholm & Svanviks mark, Valla)",
      "summary": "Generation 9 — båtsman (flottans motsvarighet till indelt soldat!) i Valla socken på Tjörn, bosatt på Munkerholm 1798 och Svanviks mark 1807. Gift med Cecilia Torbjörnsdotter och far till Johannes Johansson (f. 30/11 1798).",
      "notes": "Kyrkboksbekräftad i Valla kyrkoarkiv (SE/GLA/13608) C/3: bild C0042656_00081 (1798) och C0042656_00107 (som båtsman 1807). Svanberg är troligen ett båtsmansnamn.",
      "sources": [
        "Valla kyrkoarkiv SE/GLA/13608/C/3 (bild C0042656_00081, 1798 Munkerholm)",
        "Valla C/3 (bild C0042656_00107, båtsman på Svanviks mark 1807)"
      ],
      "photoUrl": "assets/images/valla-kyrka-tjorn.jpg",
      "photoFit": "cover"
    },
    {
      "id": "cecilia-torbjornsdotter",
      "name": "Cecilia Torbjörnsdotter",
      "shortName": "Cecilia Torbjörnsdotter",
      "initials": "CT",
      "branch": "fm",
      "gender": "F",
      "birthYear": null,
      "birthDate": "",
      "deathYear": null,
      "deathDate": "",
      "birthPlaceId": "valla-tjorn",
      "birthPlace": "Munkerholm, Valla, Tjörn",
      "fatherId": null,
      "motherId": null,
      "occupation": "Båtsmanshustru (Munkerholm, Valla)",
      "summary": "Generation 9 — gift med båtsmannen Johan Svanberg i Valla på Tjörn och mor till Johannes Johansson (f. 30/11 1798 på Munkerholm).",
      "notes": "Kyrkboksbekräftad i Valla C/3 (bild C0042656_00081).",
      "sources": [
        "Valla kyrkoarkiv SE/GLA/13608/C/3 (bild C0042656_00081, 1798)"
      ]
    },
    {
      "id": "olof-svensson-odegardet",
      "name": "Olof Svensson (Ödegärdet, Valla)",
      "shortName": "Olof Svensson",
      "initials": "OS",
      "branch": "fm",
      "gender": "M",
      "birthYear": null,
      "birthDate": "",
      "deathYear": null,
      "deathDate": "",
      "birthPlaceId": "valla-tjorn",
      "birthPlace": "Ödegärdet, Valla, Tjörn",
      "fatherId": null,
      "motherId": null,
      "occupation": "Bonde på Ödegärdet, Valla",
      "summary": "Generation 9 — gift med Börta Andersdotter på Ödegärdet i Valla socken på Tjörn; far till Britta (Börta) Olsdotter (f. 7/12 1794).",
      "notes": "Kyrkboksbekräftad i Valla C/3 (bild C0042656_00065).",
      "sources": [
        "Valla kyrkoarkiv SE/GLA/13608/C/3 (bild C0042656_00065, 1794)"
      ]
    },
    {
      "id": "borta-andersdotter-odegardet",
      "name": "Börta Andersdotter (Ödegärdet, Valla)",
      "shortName": "Börta Andersdotter",
      "initials": "BA",
      "branch": "fm",
      "gender": "F",
      "birthYear": null,
      "birthDate": "",
      "deathYear": null,
      "deathDate": "",
      "birthPlaceId": "valla-tjorn",
      "birthPlace": "Ödegärdet, Valla, Tjörn",
      "fatherId": null,
      "motherId": null,
      "occupation": "Bondhustru på Ödegärdet, Valla",
      "summary": "Generation 9 — gift med Olof Svensson på Ödegärdet i Valla, Tjörn; mor till Britta (Börta) Olsdotter (f. 7/12 1794).",
      "notes": "Kyrkboksbekräftad i Valla C/3 (bild C0042656_00065).",
      "sources": [
        "Valla kyrkoarkiv SE/GLA/13608/C/3 (bild C0042656_00065, 1794)"
      ]
    },
    {
      "id": "mathis-christensson-braland",
      "name": "Mathis Christensson (Övre Bråland)",
      "shortName": "Mathis Christensson",
      "initials": "MC",
      "branch": "fm",
      "gender": "M",
      "birthYear": null,
      "birthDate": "",
      "deathYear": null,
      "deathDate": "",
      "birthPlaceId": "valla-tjorn",
      "birthPlace": "Övre Bråland, Valla, Tjörn",
      "fatherId": null,
      "motherId": null,
      "occupation": "Bonde i Övre Bråland, Valla",
      "summary": "Generation 9 — gift med Börta Persdotter i Övre Bråland i Valla, Tjörn; far till Jonas Mattsson (f. 25/7 1801).",
      "notes": "Kyrkboksbekräftad i Valla C/3 (bild C0042656_00090).",
      "sources": [
        "Valla kyrkoarkiv SE/GLA/13608/C/3 (bild C0042656_00090, 1801)"
      ]
    },
    {
      "id": "borta-persdotter-braland",
      "name": "Börta Persdotter (Övre Bråland)",
      "shortName": "Börta Persdotter",
      "initials": "BP",
      "branch": "fm",
      "gender": "F",
      "birthYear": null,
      "birthDate": "",
      "deathYear": null,
      "deathDate": "",
      "birthPlaceId": "valla-tjorn",
      "birthPlace": "Övre Bråland, Valla, Tjörn",
      "fatherId": null,
      "motherId": null,
      "occupation": "Bondhustru i Övre Bråland, Valla",
      "summary": "Generation 9 — gift med Mathis Christensson i Övre Bråland, Valla på Tjörn; mor till Jonas Mattsson (f. 25/7 1801).",
      "notes": "Kyrkboksbekräftad i Valla C/3 (bild C0042656_00090).",
      "sources": [
        "Valla kyrkoarkiv SE/GLA/13608/C/3 (bild C0042656_00090, 1801)"
      ]
    },
    {
      "id": "anders-christiansson-lind",
      "name": "Anders Christiansson (Lind, Valla)",
      "shortName": "Anders Christiansson",
      "initials": "AC",
      "branch": "fm",
      "gender": "M",
      "birthYear": null,
      "birthDate": "",
      "deathYear": null,
      "deathDate": "",
      "birthPlaceId": "valla-tjorn",
      "birthPlace": "Lind, Valla, Tjörn",
      "fatherId": null,
      "motherId": null,
      "occupation": "Bonde i Lind, Valla",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 9 (trolig) — gift med Margareta Svensdotter i Lind, Valla på Tjörn; trolig far till Christina Andersdotter (f. 29/12 1807).",
      "notes": "Trolig koppling via Valla C/3 (bild C0042656_00108, Christina f. 29/12 1807 i Lind — matchar husförhörslängdens felskrivna 29/2 1807).",
      "sources": [
        "Valla kyrkoarkiv SE/GLA/13608/C/3 (bild C0042656_00108, 1807 — trolig koppling)"
      ]
    },
    {
      "id": "margareta-svensdotter-lind",
      "name": "Margareta Svensdotter (Lind, Valla)",
      "shortName": "Margareta Svensdotter",
      "initials": "MS",
      "branch": "fm",
      "gender": "F",
      "birthYear": null,
      "birthDate": "",
      "deathYear": null,
      "deathDate": "",
      "birthPlaceId": "valla-tjorn",
      "birthPlace": "Lind, Valla, Tjörn",
      "fatherId": null,
      "motherId": null,
      "occupation": "Bondhustru i Lind, Valla",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 9 (trolig) — gift med Anders Christiansson i Lind, Valla på Tjörn; trolig mor till Christina Andersdotter (f. 29/12 1807).",
      "notes": "Trolig koppling via Valla C/3 (bild C0042656_00108).",
      "sources": [
        "Valla kyrkoarkiv SE/GLA/13608/C/3 (bild C0042656_00108, 1807 — trolig koppling)"
      ]
    },
    {
      "id": "torben-pedersen-galen",
      "name": "Torben Pedersen Galen",
      "shortName": "Torben Galen",
      "initials": "TG",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1340,
      "birthDate": "ca 1340 (nämnd från 1364)",
      "deathYear": 1390,
      "deathDate": "efter 1379",
      "birthPlaceId": "skarsholm",
      "birthPlace": "Lyngbygaard, Danmark",
      "fatherId": "peder-torbernsen-galen",
      "motherId": null,
      "occupation": "Riddare till Lyngbygaard",
      "summary": "Generation 21 — riddare till Lyngbygaard, nämnd från 1364. Gift med Kirstine Eriksdatter Skarsholm och far till Inger Torbensdatter Galen; öppnar den väl underbyggda (~90 %) vägen till Skjalm Hvide.",
      "notes": "Huvudvägen till Skjalm Hvide (ca 90 %). Bör i likhet med övriga Hvide-led på sikt kontrolleras i original mot Michael Kræmmers stamtavla i Danmarks Adels Aarbog 2009–2011.",
      "sources": [
        "Danmarks Adels Aarbog (Galen / Hvide)",
        "Corpus Nobiliorum & Claus Bechgaard / Finn Holbek (avskrift ur DAA)"
      ]
    },
    {
      "id": "peder-torbernsen-galen",
      "name": "Peder Torbernsen Galen",
      "shortName": "Peder Galen",
      "initials": "PG",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1295,
      "birthDate": "nämnd från 1316",
      "deathYear": 1363,
      "deathDate": "före 1364",
      "birthPlaceId": "skarsholm",
      "birthPlace": "Skåne / Själland, Danmark",
      "fatherId": "torbern-jonsen-galen",
      "motherId": null,
      "occupation": "Adelsman (ätten Galen)",
      "summary": "Generation 22 — nämnd från 1316, död före 1364. Gift med Gyde Lagesdatter och far till Torben Pedersen Galen.",
      "notes": "Redovisad i Danmarks Adels Aarbog (avskrifter hos Claus Bechgaard & Finn Holbek).",
      "sources": [
        "Danmarks Adels Aarbog (Galen)",
        "Corpus Nobiliorum (gen 21–29)"
      ]
    },
    {
      "id": "torbern-jonsen-galen",
      "name": "Torbern Jonsen (Galen/Litle)",
      "shortName": "Torbern Jonsen",
      "initials": "TJ",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1265,
      "birthDate": "nämnd 1299–1306",
      "deathYear": 1310,
      "deathDate": "efter 1306",
      "birthPlaceId": "malmo",
      "birthPlace": "Skåne, Danmark",
      "fatherId": "jon-jonsen-litle",
      "motherId": null,
      "occupation": "Dansk storman",
      "summary": "Generation 23 — nämnd 1299–1306, son till kungliga rådet och gældkern Jon Jonsen Litle och far till Peder Torbernsen Galen.",
      "notes": "Anfader i Skjalm Hvide-linjen (~90 %).",
      "sources": [
        "Corpus Nobiliorum",
        "Vikingekonger.dk (Navneopkald i Hvideslægten)",
        "Danmarks Adels Aarbog"
      ]
    },
    {
      "id": "jon-jonsen-litle",
      "name": "Jon Jonsen Litle",
      "shortName": "Jon Litle",
      "initials": "JL",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1230,
      "birthDate": "ca 1230",
      "deathYear": 1307,
      "deathDate": "1307",
      "birthPlaceId": "malmo",
      "birthPlace": "Tommerup (Skåne) & Hørningsholm",
      "fatherId": null,
      "motherId": "cecilie-ebbesdatter-hvide",
      "occupation": "Kungligt råd & gældker i Skåne (1264)",
      "summary": "Generation 24 — en av Danmarks mäktigaste stormän under 1200-talets slut: kungligt råd och utnämnd till gældker (kunglig ståthållare i Skåne) 1264. Ärvde stora Hvide-gods (bl.a. Hørningsholm) genom sin mor Cecilie Ebbesdatter.",
      "notes": "Kungligt råd och utnämnd till gældker (kunglig ståthållare i Skåne) 1264 enligt Dansk Biografisk Leksikon (lex.dk). Son till Jon Reimodsen och Cecilie Ebbesdatter Hvide.",
      "sources": [
        "Lex.dk / Dansk Biografisk Leksikon (Jon Jonsen Litle)",
        "Danmarks Adels Aarbog 2009–2011 (Michael Kræmmer, i referat)"
      ]
    },
    {
      "id": "cecilie-ebbesdatter-hvide",
      "name": "Cecilie Ebbesdatter (Hvide)",
      "shortName": "Cecilie Hvide",
      "initials": "CH",
      "branch": "fm",
      "gender": "F",
      "birthYear": 1195,
      "birthDate": "ca 1195",
      "deathYear": 1248,
      "deathDate": "före 1248",
      "birthPlaceId": "soro",
      "birthPlace": "Själland, Danmark",
      "fatherId": "ebbe-sunesen-hvide",
      "motherId": null,
      "occupation": "Adelsdam (Hvide-ätten)",
      "summary": "Generation 25 — dotter till Ebbe Sunesen Hvide (som stupade vid Lena 1208), gift med den skånske stormannen Jon Reimodsen och mor till Jon Jonsen Litle.",
      "notes": "Källkritik: Vikingekonger.dk sätter frågetecken vid länken till Cecilie Ebbesdatter; stamtavlan av Michael Kræmmer i Danmarks Adels Aarbog 2009–2011 bör kontrolleras i original. Arvet av Hørningsholm talar starkt för kopplingen.",
      "sources": [
        "Corpus Nobiliorum",
        "Vikingekonger.dk (med frågetecken-notis)",
        "Danmarks Adels Aarbog 2009–2011 (Michael Kræmmer, i referat)"
      ]
    },
    {
      "id": "ebbe-sunesen-hvide",
      "name": "Ebbe Sunesen (Hvide)",
      "shortName": "Ebbe Sunesen",
      "initials": "ES",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1160,
      "birthDate": "ca 1160",
      "deathYear": 1208,
      "deathDate": "31 januari 1208",
      "birthPlaceId": "soro",
      "birthPlace": "Själland (stupade vid Lena, Västergötland)",
      "fatherId": "sune-ebbesen-hvide",
      "motherId": null,
      "occupation": "Dansk storman & härförare (Hvide-ätten)",
      "summary": "Generation 26 — bror till ärkebiskop Anders Sunesen och en av ledarna för den danska hären till stöd för kung Sverker den yngre i Sverige. Stupade den 31 januari 1208 i det berömda slaget vid Lena i Västergötland!",
      "notes": "En av Danmarks mest kända medeltida stormän (son till ärkebiskop Absalons kusin Sune Ebbesen). Far till drottning Benedikta (Sverker d.y:s hustru — sidogrenssläkting) och till din anmoder Cecilie Ebbesdatter.",
      "sources": [
        "Dansk Biografisk Leksikon / Danmarks Adels Aarbog (Hvide)",
        "Corpus Nobiliorum & Finn Holbek"
      ],
      "photoUrl": "assets/images/hvide-vapen.jpg",
      "photoFit": "contain"
    },
    {
      "id": "sune-ebbesen-hvide",
      "name": "Sune Ebbesen (Hvide)",
      "shortName": "Sune Ebbesen",
      "initials": "SE",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1130,
      "birthDate": "ca 1130",
      "deathYear": 1186,
      "deathDate": "1186",
      "birthPlaceId": "soro",
      "birthPlace": "Knardrup / Sorø, Själland",
      "fatherId": "ebbe-skjalmsen-hvide",
      "motherId": null,
      "occupation": "Dansk storman & fältherre under Valdemar den store",
      "summary": "Generation 27 — en av kung Valdemar I den stores närmaste förtrogna, kusin till ärkebiskop Absalon och en av Danmarks rikaste jordägare. Begravd i Sorø Klosterkirke.",
      "notes": "Hvide-ättens ledande man i generationen efter Skjalm Hvide; far till sju söner, däribland ärkebiskop Anders Sunesen och Ebbe Sunesen.",
      "sources": [
        "Dansk Biografisk Leksikon (Sune Ebbesen)",
        "Danmarks Adels Aarbog (Hvide)"
      ],
      "photoUrl": "assets/images/hvide-vapen.jpg",
      "photoFit": "contain"
    },
    {
      "id": "ebbe-skjalmsen-hvide",
      "name": "Ebbe Skjalmsen (Hvide)",
      "shortName": "Ebbe Skjalmsen",
      "initials": "ES",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1095,
      "birthDate": "ca 1095",
      "deathYear": 1150,
      "deathDate": "ca 1150",
      "birthPlaceId": "soro",
      "birthPlace": "Bjernede / Sorø, Själland",
      "fatherId": "skjalm-hvide",
      "motherId": null,
      "occupation": "Dansk storman & klostergrundare (Sorø)",
      "summary": "Generation 28 — son till Skjalm Hvide och bror till Asser Rig (ärkebiskop Absalons far). Grundade tillsammans med sina bröder benediktinklostret i Sorø på Själland.",
      "notes": "Även en andra trolig väg till Ebbe Skjalmsen & Skjalm Hvide löper via Barnum Eriksens namnlösa hustru → Peder Tygesen till Vedby → Tyge Jurisen (d. 1280, \"antaget\") → Juris Stigsen → Stig Tokesen → Toke Ebbesen → Ebbe Skjalmsen.",
      "sources": [
        "Dansk Biografisk Leksikon (Ebbe Skjalmsen)",
        "Danmarks Adels Aarbog (Hvide)"
      ],
      "photoUrl": "assets/images/hvide-vapen.jpg",
      "photoFit": "contain"
    },
    {
      "id": "skjalm-hvide",
      "name": "Skjalm Hvide",
      "shortName": "Skjalm Hvide",
      "initials": "SH",
      "photoUrl": "assets/images/skjalm-hvide-blyplatta.jpg",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1040,
      "birthDate": "ca 1040",
      "deathYear": 1113,
      "deathDate": "efter 1102 (el. ca 1113)",
      "birthPlaceId": "soro",
      "birthPlace": "Fjenneslev / Sorø, Själland",
      "fatherId": null,
      "motherId": null,
      "occupation": "Själlands mäktigaste hövding & Knud Lavards fosterfar",
      "summary": "Generation 29 — stamfar för Danmarks mäktigaste medeltida stormannasläkt (Hvideslægten) och fosterfar till din andre anfader Sankt Knud Lavard! Hans grav flyttades till Sorø Klosterkirke.",
      "notes": "Anfader (ca 90 %) via Galen → Jon Jonsen Litle → Cecilie Ebbesdatter → Ebbe Sunesen → Sune Ebbesen → Ebbe Skjalmsen. Notera att ärkebiskop Absalon (Köpenhamns grundare) och drottning Benedikta är sidogrenssläktingar via Skjalm Hvide, inte raka anfäder. En andra trolig väg går via Barnum Eriksens hustru → Peder Tygesen → Toke Ebbesen.",
      "sources": [
        "Danmarks Adels Aarbog 2009–2011 (Michael Kræmmer, i referat)",
        "Dansk Wikipedia & Lex.dk (Hvideslægten)",
        "Corpus Nobiliorum & Vikingekonger.dk"
      ],
      "photoFit": "cover"
    },
    {
      "id": "vladimir-den-store",
      "name": "Vladimir I den store av Kiev",
      "shortName": "Vladimir den store",
      "initials": "VS",
      "photoUrl": "assets/images/vladimir-den-store.jpg",
      "branch": "fm",
      "gender": "M",
      "birthYear": 958,
      "birthDate": "ca 958",
      "deathYear": 1015,
      "deathDate": "15 juli 1015",
      "birthPlaceId": "kiev",
      "birthPlace": "Kievriket",
      "fatherId": "svjatoslav-i-kiev",
      "motherId": null,
      "occupation": "Storfurste av Kievriket (980–1015)",
      "summary": "Generation 33 — den världsberömde storfursten som lät kristna Kievriket år 988 (döpt i Chersonesos) och präglade Kievrikets första egna mynt med treudden (tryzub). Far till Jaroslav den vise!",
      "notes": "Etablerad medeltida furstelängd via Valdemar Sejr → Ingeborg av Kiev → Mstislav I → Vladimir Monomach → Vsevolod I → Jaroslav den vise.",
      "sources": [
        "Wikipedia (Vladimir the Great / Family of Vladimir the Great)",
        "Etablerad medeltida furstegenealogi (Kievriket)"
      ]
    },
    {
      "id": "svjatoslav-i-kiev",
      "name": "Svjatoslav I av Kiev",
      "shortName": "Svjatoslav I",
      "initials": "SI",
      "branch": "fm",
      "gender": "M",
      "birthYear": 942,
      "birthDate": "ca 942",
      "deathYear": 972,
      "deathDate": "972",
      "birthPlaceId": "kiev",
      "birthPlace": "Kievriket",
      "fatherId": "igor-av-kiev",
      "motherId": "olga-av-kiev",
      "occupation": "Furste av Kievriket (945–972)",
      "summary": "Generation 34 — den legendariske krigarfursten av Kievriket, son till Igor och Heliga Olga. Krossade khazarernas rike och förde fälttåg ända ner till Donau och Bysans innan han stupade 972.",
      "notes": "Far till Vladimir den store (d. 1015).",
      "sources": [
        "Wikipedia (Sviatoslav I / Family of Vladimir the Great)",
        "Nestorskrönikan"
      ]
    },
    {
      "id": "igor-av-kiev",
      "name": "Igor av Kiev",
      "shortName": "Igor av Kiev",
      "initials": "IK",
      "branch": "fm",
      "gender": "M",
      "birthYear": 878,
      "birthDate": "ca 878",
      "deathYear": 945,
      "deathDate": "945",
      "birthPlaceId": "kiev",
      "birthPlace": "Kievriket",
      "fatherId": null,
      "motherId": null,
      "occupation": "Furste av Kievriket (912–945)",
      "summary": "Generation 35 — varjagisk furste av Kievriket (fornnordiska Ingvar), gift med Heliga Olga och far till Svjatoslav I. Stupade 945 under skatteindrivning hos drevljanerna.",
      "notes": "Källkritik: Enligt Nestorskrönikan son till Rurik, men historiker betraktar kopplingen till Rurik som osäker — därför sätts Rurik inte in som säker anfader.",
      "sources": [
        "Wikipedia (Igor of Kiev / Family of Vladimir the Great)",
        "Nestorskrönikan"
      ]
    },
    {
      "id": "olga-av-kiev",
      "name": "Heliga Olga av Kiev",
      "shortName": "Heliga Olga",
      "initials": "OK",
      "branch": "fm",
      "gender": "F",
      "birthYear": 890,
      "birthDate": "ca 890",
      "deathYear": 969,
      "deathDate": "11 juli 969",
      "birthPlaceId": "kiev",
      "birthPlace": "Pskov / Kievriket",
      "fatherId": null,
      "motherId": null,
      "occupation": "Regent av Kievriket (945–960) & helgon",
      "summary": "Generation 35 — Kievrikets första kristna härskarinna (fornnordiska Helga)! Efter makens död 945 styrde hon riket som regent för sonen Svjatoslav I och döptes i Konstantinopel omkring 957.",
      "notes": "Vördas som helgon i både ortodoxa och katolska kyrkan; farmor till Vladimir den store.",
      "sources": [
        "Wikipedia (Olga of Kiev / Family of Vladimir the Great)",
        "Nestorskrönikan"
      ]
    },
    {
      "id": "richeza-av-lothringen",
      "name": "Richeza av Lothringen (drottning av Polen)",
      "shortName": "Richeza av Lothringen",
      "initials": "RL",
      "branch": "fm",
      "gender": "F",
      "birthYear": 995,
      "birthDate": "ca 995",
      "deathYear": 1063,
      "deathDate": "21 mars 1063",
      "birthPlaceId": "magdeburg",
      "birthPlace": "Lothringen / Polen",
      "fatherId": null,
      "motherId": "matilda-av-tyskland",
      "occupation": "Drottning av Polen (g.m. Mieszko II)",
      "summary": "Generation 32 — dotter till pfalzgreve Ezzo av Lothringen och kejsardottern Matilda! Gift med Polens kung Mieszko II och mor till Kasimir I; öppnar vägen direkt till kejsar Otto den store och Bysans.",
      "notes": "Begravd i Kölnerdomen; saligförklarad i katolska kyrkan.",
      "sources": [
        "Wikipedia (Richeza of Lotharingia)",
        "Etablerad europeisk medeltidsgenealogi"
      ],
      "photoUrl": "assets/images/richeza-koln-1300.jpg",
      "photoFit": "cover"
    },
    {
      "id": "matilda-av-tyskland",
      "name": "Matilda av Tyskland (pfalzgrevinna)",
      "shortName": "Matilda av Tyskland",
      "initials": "MT",
      "branch": "fm",
      "gender": "F",
      "birthYear": 979,
      "birthDate": "979",
      "deathYear": 1025,
      "deathDate": "4 november 1025",
      "birthPlaceId": "magdeburg",
      "birthPlace": "Tysk-romerska riket",
      "fatherId": "kejsar-otto-ii",
      "motherId": "theophanu-av-bysans",
      "occupation": "Kejsardotter & pfalzgrevinna av Lothringen",
      "summary": "Generation 33 — dotter till kejsar Otto II och den bysantinska kejsarinnan Theophanu! Gift med pfalzgreve Ezzo av Lothringen och mor till Polens drottning Richeza av Lothringen.",
      "notes": "Knyter den polska Piast-ätten direkt till den ottonska kejsardynastin och Konstantinopel.",
      "sources": [
        "Wikipedia (Matilda of Germany, Countess Palatine of Lotharingia / Richeza of Lotharingia)"
      ]
    },
    {
      "id": "kejsar-otto-ii",
      "name": "Kejsar Otto II (Tysk-romerska riket)",
      "shortName": "Kejsar Otto II",
      "initials": "O2",
      "photoUrl": "assets/images/otto-ii-theophanu.jpg",
      "branch": "fm",
      "gender": "M",
      "birthYear": 955,
      "birthDate": "955",
      "deathYear": 983,
      "deathDate": "7 december 983",
      "birthPlaceId": "magdeburg",
      "birthPlace": "Sachsen, Tysk-romerska riket",
      "fatherId": "kejsar-otto-i",
      "motherId": "adelheid-av-burgund",
      "occupation": "Tysk-romersk kejsare (973–983)",
      "summary": "Generation 34 — tysk-romersk kejsare, son till Otto I den store och kejsarinnan Adelheid! Gifte sig 972 i Rom med den bysantinska prinsessan Theophanu — ett av medeltidens mest berömda furstebröllop.",
      "notes": "Begravd i Peterskyrkan i Rom (den ende tysk-romerske kejsaren som vilar där).",
      "sources": [
        "Wikipedia (Otto II, Holy Roman Emperor & Theophanu)",
        "Vigseldiplomet från Rom 14 april 972"
      ],
      "events": [
        {
          "date": "14 april 972",
          "year": 972,
          "type": "Vigsel",
          "title": "Purpurfärgade vigselbrevet i Rom med Theophanu",
          "placeId": "magdeburg",
          "place": "Rom (bevarat i Wolfenbüttel)",
          "description": "Kejserlig vigsel i Rom den 14 april 972 med den bysantinska prinsessan Theophanu — originalpergamentet i guld och purpur är ännu bevarat.",
          "artifactId": "art-otto-theophanu-972"
        }
      ]
    },
    {
      "id": "theophanu-av-bysans",
      "name": "Kejsarinnan Theophanu av Bysans",
      "shortName": "Kejsarinnan Theophanu",
      "initials": "TB",
      "photoUrl": "assets/images/otto-ii-theophanu.jpg",
      "branch": "fm",
      "gender": "F",
      "birthYear": 955,
      "birthDate": "ca 955",
      "deathYear": 991,
      "deathDate": "15 juni 991",
      "birthPlaceId": "konstantinopel",
      "birthPlace": "Konstantinopel, Bysantinska riket",
      "fatherId": "konstantin-skleros",
      "motherId": "sofia-phokaina",
      "occupation": "Tysk-romersk kejsarinna & regent (983–991)",
      "summary": "Generation 34 — bysantinsk adelsdam från Konstantinopel som 972 gifte sig med kejsar Otto II i Rom (bevarat praktfullt purpurvigselbrev!) och efter hans död styrde hela Tysk-romerska riket som mäktig regent 983–991.",
      "notes": "Källkritik: Vigselbrevet 972 kallar henne brors-/systerdotter (neptis) till bysantinske kejsaren Johannes I Tzimiskes. Hennes föräldrar (Konstantin Skleros & Sofia Phokaina) är märkta som troliga; kejsarna Johannes Tzimiskes och Nikeforos II är endast släktingar, inte anfäder.",
      "sources": [
        "Wikipedia (Theophanu)",
        "Vigselbrevet 14 april 972 (Niedersächsisches Landesarchiv Wolfenbüttel)"
      ],
      "events": [
        {
          "date": "14 april 972",
          "year": 972,
          "type": "Vigsel",
          "title": "Purpurfärgade vigselbrevet i Rom med kejsar Otto II",
          "placeId": "konstantinopel",
          "place": "Rom (bevarat i Wolfenbüttel)",
          "description": "Morgongåvourkunden i guld på purpurpergament utfärdad i Rom den 14 april 972.",
          "artifactId": "art-otto-theophanu-972"
        }
      ]
    },
    {
      "id": "konstantin-skleros",
      "name": "Konstantin Skleros (Bysans)",
      "shortName": "Konstantin Skleros",
      "initials": "KS",
      "branch": "fm",
      "gender": "M",
      "birthYear": 920,
      "birthDate": "ca 920",
      "deathYear": 989,
      "deathDate": "efter 989",
      "birthPlaceId": "konstantinopel",
      "birthPlace": "Konstantinopel, Bysantinska riket",
      "fatherId": null,
      "motherId": null,
      "occupation": "Bysantinsk patricier (ätten Skleros)",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 35 (trolig) — bysantinsk patricier av den inflytelserika ätten Skleros, svåger till kejsar Johannes I Tzimiskes och enligt modern forskning trolig far till kejsarinnan Theophanu.",
      "notes": "Trolig förälder till kejsarinnan Theophanu enligt modern bysantinistik (Gunther Wolf m.fl.).",
      "sources": [
        "Wikipedia (Theophanu / Constantine Skleros)",
        "Begatus genealogisk sammanställning (Theophanu)"
      ]
    },
    {
      "id": "sofia-phokaina",
      "name": "Sofia Phokaina (Bysans)",
      "shortName": "Sofia Phokaina",
      "initials": "SP",
      "branch": "fm",
      "gender": "F",
      "birthYear": 935,
      "birthDate": "ca 935",
      "deathYear": null,
      "deathDate": "",
      "birthPlaceId": "konstantinopel",
      "birthPlace": "Konstantinopel, Bysantinska riket",
      "fatherId": null,
      "motherId": null,
      "occupation": "Bysantinsk adelsdam (ätten Phokas)",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 35 (trolig) — brorsdotter till bysantinske kejsaren Nikeforos II Phokas, gift med Konstantin Skleros och enligt modern forskning trolig mor till kejsarinnan Theophanu.",
      "notes": "Kejsar Nikeforos II Phokas var hennes farbror — alltså släkting, inte rak anfader.",
      "sources": [
        "Wikipedia (Theophanu)",
        "Begatus genealogisk sammanställning (Theophanu)"
      ]
    },
    {
      "id": "kejsar-otto-i",
      "name": "Kejsar Otto I den store",
      "shortName": "Otto den store",
      "initials": "O1",
      "photoUrl": "assets/images/otto-i-elfenben-968.jpg",
      "branch": "fm",
      "gender": "M",
      "birthYear": 912,
      "birthDate": "23 november 912",
      "deathYear": 973,
      "deathDate": "7 maj 973",
      "birthPlaceId": "magdeburg",
      "birthPlace": "Wallhausen / Magdeburg, Sachsen",
      "fatherId": "henrik-fagelfangaren",
      "motherId": "heliga-matilda",
      "occupation": "Tysk-romersk kejsare (962–973)",
      "summary": "Generation 35 — Tysk-romerska rikets grundare! Kröntes till kejsare i Rom 962 efter sin avgörande seger vid Lechfeld 955. Son till kung Henrik Fågelfängaren och Heliga Matilda; begravd i Magdeburgs domkyrka.",
      "notes": "En av de mest välbelagda europeiska kejsarna i ditt träd — via Valdemar Sejr → Polen → Richeza av Lothringen → Otto II (ca 90 % hela vägen).",
      "sources": [
        "Wikipedia (Otto the Great)",
        "Etablerad tysk-romersk kejsarlängd"
      ],
      "photoFit": "cover"
    },
    {
      "id": "adelheid-av-burgund",
      "name": "Kejsarinnan & Heliga Adelheid av Burgund",
      "shortName": "Adelheid av Burgund",
      "initials": "AB",
      "branch": "fm",
      "gender": "F",
      "birthYear": 931,
      "birthDate": "ca 931",
      "deathYear": 999,
      "deathDate": "16 december 999",
      "birthPlaceId": "magdeburg",
      "birthPlace": "Burgund / Seltz",
      "fatherId": null,
      "motherId": null,
      "occupation": "Tysk-romersk kejsarinna, regent & helgon",
      "summary": "Generation 35 — dotter till kung Rudolf II av Burgund och Bertha av Schwaben. Gift 951 med Otto I den store, krönt till kejsarinna 962 och regent för sonsonen Otto III. Helgonförklarad 1097.",
      "notes": "Via hennes mor Bertha av Schwaben → Regelinda finns även en av de fyra alternativa sidovägarna mot Ludvig den fromme och Karl den store.",
      "sources": [
        "Wikipedia (Adelaide of Italy & Rudolph II of Burgundy)"
      ],
      "photoUrl": "assets/images/adelheid-meissen.jpg",
      "photoFit": "cover"
    },
    {
      "id": "henrik-fagelfangaren",
      "name": "Kung Henrik I Fågelfängaren",
      "shortName": "Henrik Fågelfängaren",
      "initials": "HF",
      "branch": "fm",
      "gender": "M",
      "birthYear": 876,
      "birthDate": "ca 876",
      "deathYear": 936,
      "deathDate": "2 juli 936",
      "birthPlaceId": "magdeburg",
      "birthPlace": "Sachsen / Quedlinburg",
      "fatherId": null,
      "motherId": null,
      "occupation": "Kung av Östfrankiska riket (919–936)",
      "summary": "Generation 36 — hertig av Sachsen och grundare av den ottonska kunga- och kejsardynastin (ofta kallad det medeltida Tysklands förste kung). Gift med Heliga Matilda och far till kejsar Otto I den store.",
      "notes": "Begravd i stiftskyrkan i Quedlinburg.",
      "sources": [
        "Wikipedia (Henry the Fowler)"
      ],
      "photoUrl": "assets/images/henrik-i-sigill.jpg",
      "photoFit": "contain"
    },
    {
      "id": "heliga-matilda",
      "name": "Heliga Matilda av Ringelheim",
      "shortName": "Heliga Matilda",
      "initials": "HM",
      "branch": "fm",
      "gender": "F",
      "birthYear": 895,
      "birthDate": "ca 895",
      "deathYear": 968,
      "deathDate": "14 mars 968",
      "birthPlaceId": "magdeburg",
      "birthPlace": "Enger / Quedlinburg, Sachsen",
      "fatherId": null,
      "motherId": null,
      "occupation": "Tysk drottning & helgon",
      "summary": "Generation 36 — gift med kung Henrik I Fågelfängaren och mor till kejsar Otto I den store. Grundade det berömda klostret i Quedlinburg och vördas som helgon.",
      "notes": "Enligt medeltida tradition härstammade Matilda från sachsarnas berömde ledare Widukind (Karl den stores motståndare), men leden emellan är inte källbelagda och läggs därför inte in.",
      "sources": [
        "Deutsche Biographie (Mathilde, sfz70643)",
        "Wikipedia (Matilda of Ringelheim)"
      ]
    },
    {
      "id": "dobrawa-av-bohmen",
      "name": "Dobrawa av Böhmen",
      "shortName": "Dobrawa av Böhmen",
      "initials": "DB",
      "branch": "fm",
      "gender": "F",
      "birthYear": 940,
      "birthDate": "ca 940",
      "deathYear": 977,
      "deathDate": "977",
      "birthPlaceId": "prag",
      "birthPlace": "Prag, Böhmen",
      "fatherId": "boleslav-i-bohmen",
      "motherId": null,
      "occupation": "Böhmisk prinsessa & hertiginna av Polen",
      "summary": "Generation 34 — dotter till Böhmens hertig Boleslav I! Gifte sig 965 med Polens grundare Mieszko I och spelade en avgörande roll för Polens kristnande 966. Mor till Polens förste kung Bolesław I den tappre.",
      "notes": "Förenade de polska Piast- och böhmiska Přemyslid-dynastierna.",
      "sources": [
        "Wikipedia (Doubravka of Bohemia)",
        "Begatus (Dobrawa of Bohemia)"
      ]
    },
    {
      "id": "boleslav-i-bohmen",
      "name": "Hertig Boleslav I av Böhmen",
      "shortName": "Boleslav I",
      "initials": "BB",
      "branch": "fm",
      "gender": "M",
      "birthYear": 915,
      "birthDate": "ca 915",
      "deathYear": 972,
      "deathDate": "ca 972",
      "birthPlaceId": "prag",
      "birthPlace": "Prag, Böhmen",
      "fatherId": "vratislav-i-bohmen",
      "motherId": null,
      "occupation": "Hertig av Böhmen (935–972)",
      "summary": "Generation 35 — hertig av Böhmen (\"den grymme\"), som 935 grep makten genom att låta mörda sin äldre bror Sankt Wenzel (\"Good King Wenceslas\") och sedan byggde upp en stark böhmisk stat. Far till Dobrawa.",
      "notes": "Son till Vratislav I och sonson till Bořivoj I och Heliga Ludmila.",
      "sources": [
        "Wikipedia (Boleslaus I, Duke of Bohemia)"
      ]
    },
    {
      "id": "vratislav-i-bohmen",
      "name": "Hertig Vratislav I av Böhmen",
      "shortName": "Vratislav I",
      "initials": "VB",
      "branch": "fm",
      "gender": "M",
      "birthYear": 888,
      "birthDate": "ca 888",
      "deathYear": 921,
      "deathDate": "13 februari 921",
      "birthPlaceId": "prag",
      "birthPlace": "Prag, Böhmen",
      "fatherId": "borivoj-i-bohmen",
      "motherId": "heliga-ludmila",
      "occupation": "Hertig av Böhmen (915–921)",
      "summary": "Generation 36 — hertig av Böhmen av Přemyslid-ätten, son till Bořivoj I och Heliga Ludmila. Grundade S:t Georgsbasilikan på Pragborgen; far till både Sankt Wenzel och din anfader Boleslav I.",
      "notes": "Etablerad böhmisk furstelängd.",
      "sources": [
        "Wikipedia (Vratislaus I, Duke of Bohemia)"
      ]
    },
    {
      "id": "borivoj-i-bohmen",
      "name": "Hertig Bořivoj I av Böhmen",
      "shortName": "Bořivoj I",
      "initials": "BI",
      "branch": "fm",
      "gender": "M",
      "birthYear": 852,
      "birthDate": "ca 852",
      "deathYear": 889,
      "deathDate": "ca 889",
      "birthPlaceId": "prag",
      "birthPlace": "Prag, Böhmen",
      "fatherId": null,
      "motherId": null,
      "occupation": "Förste historiske hertigen av Böhmen",
      "summary": "Generation 37 — den allra förste historiskt belagde hertigen av Böhmen och Přemyslid-dynastins stamfar! Döptes omkring 883 av slavaposteln Methodios tillsammans med hustrun Heliga Ludmila och grundade Pragborgen.",
      "notes": "En av de äldsta väl underbyggda fursteanorna i hela släktträdet (800-talet!).",
      "sources": [
        "Wikipedia (Bořivoj I, Duke of Bohemia & Vratislaus I)"
      ]
    },
    {
      "id": "heliga-ludmila",
      "name": "Heliga Ludmila av Böhmen",
      "shortName": "Heliga Ludmila",
      "initials": "HL",
      "photoUrl": "assets/images/heliga-ludmila.jpg",
      "branch": "fm",
      "gender": "F",
      "birthYear": 860,
      "birthDate": "ca 860",
      "deathYear": 921,
      "deathDate": "15 september 921",
      "birthPlaceId": "prag",
      "birthPlace": "Mělník / Prag, Böhmen",
      "fatherId": null,
      "motherId": null,
      "occupation": "Hertiginna av Böhmen, martyr & Tjeckiens skyddshelgon",
      "summary": "Generation 37 — gift med hertig Bořivoj I, mor till Vratislav I och farmor till både Sankt Wenzel och Boleslav I. Mördades 921 på Tetín-borgen i en maktkamp med sin svärdotter och vördas i dag som Böhmens och Tjeckiens skyddshelgon!",
      "notes": "Vilar i S:t Georgsbasilikan på Pragborgen.",
      "sources": [
        "Wikipedia (Ludmila of Bohemia & Vratislaus I)"
      ]
    },
    {
      "id": "judit-av-bohmen",
      "name": "Judit av Böhmen",
      "shortName": "Judit av Böhmen",
      "initials": "JB",
      "branch": "fm",
      "gender": "F",
      "birthYear": 1056,
      "birthDate": "ca 1056",
      "deathYear": 1086,
      "deathDate": "25 december 1086",
      "birthPlaceId": "prag",
      "birthPlace": "Prag / Kraków",
      "fatherId": "vratislav-ii-bohmen",
      "motherId": null,
      "occupation": "Böhmisk prinsessa & hertiginna av Polen",
      "summary": "Generation 30 — dotter till Böhmens förste kung Vratislav II, gift med Polens hertig Władysław I Herman och mor till Bolesław III! Öppnar den troliga medeltida linjen till Karl den store via Böhmen och Vermandois.",
      "notes": "Väl belagd i polsk och böhmisk medeltidshistoria.",
      "sources": [
        "Wikipedia (Judith of Bohemia)"
      ]
    },
    {
      "id": "vratislav-ii-bohmen",
      "name": "Kung Vratislav II av Böhmen",
      "shortName": "Vratislav II",
      "initials": "V2",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1032,
      "birthDate": "ca 1032",
      "deathYear": 1092,
      "deathDate": "14 januari 1092",
      "birthPlaceId": "prag",
      "birthPlace": "Prag, Böhmen",
      "fatherId": null,
      "motherId": "judit-av-schweinfurt",
      "occupation": "Böhmens förste kung (krönt 1085)",
      "summary": "Generation 31 — son till hertig Břetislav I och Judit av Schweinfurt; Böhmens allra förste kung (krönt 1085 av kejsar Henrik IV)! Far till Judit av Böhmen.",
      "notes": "Även ättling på fädernet till Bořivoj I och Heliga Ludmila.",
      "sources": [
        "Wikipedia (Vratislaus II of Bohemia & Judith of Bohemia)"
      ],
      "photoUrl": "assets/images/vratislav-ii-znojmo.jpg",
      "photoFit": "cover"
    },
    {
      "id": "judit-av-schweinfurt",
      "name": "Judit av Schweinfurt",
      "shortName": "Judit av Schweinfurt",
      "initials": "JS",
      "branch": "fm",
      "gender": "F",
      "birthYear": 1003,
      "birthDate": "före 1003",
      "deathYear": 1058,
      "deathDate": "2 augusti 1058",
      "birthPlaceId": "prag",
      "birthPlace": "Schweinfurt, Franken",
      "fatherId": null,
      "motherId": "gerberga-av-gleiberg",
      "occupation": "Hertiginna av Böhmen (g.m. Břetislav I)",
      "summary": "Generation 32 — dotter till markgreve Henrik av Schweinfurt och Gerberga; enligt krönikorna rövad ur ett kloster av prins Břetislav I av Böhmen 1021! Mor till kung Vratislav II av Böhmen.",
      "notes": "Väl belagd i samtida tyska och böhmiska krönikor.",
      "sources": [
        "Wikipedia (Judith of Schweinfurt)",
        "Medieval Lands (Franconia)"
      ]
    },
    {
      "id": "gerberga-av-gleiberg",
      "name": "Gerberga (g.m. Henrik av Schweinfurt)",
      "shortName": "Gerberga",
      "initials": "GG",
      "branch": "fm",
      "gender": "F",
      "birthYear": 970,
      "birthDate": "ca 970",
      "deathYear": 1036,
      "deathDate": "efter 1036",
      "birthPlaceId": "aachen",
      "birthPlace": "Franken / Wetterau",
      "fatherId": "heribert-av-kinziggau",
      "motherId": null,
      "occupation": "Markgrevinna av Nordgau (Schweinfurt)",
      "summary": "Generation 33 — gift med markgreve Henrik av Schweinfurt och mor till Judit av Schweinfurt. Nyckelpersonen i den nya vägen mot Karl den store.",
      "notes": "Källkritik: Gerbergas far är omstridd i forskningen. Medieval Lands och Hlawitschka knyter henne till greve Heribert i Kinziggau (eftersom krönikören Thietmar av Merseburg nämner hennes bror Otto = Otto av Hammerstein), medan en äldre teori anger greve Otto II i Grabfeld/Henneberg. Därför märks leden bakom henne som troliga.",
      "sources": [
        "Medieval Lands (FRANCONIA.htm)",
        "Tyska Wikipedia (Heinrich von Schweinfurt)",
        "Thietmar av Merseburgs krönika"
      ]
    },
    {
      "id": "heribert-av-kinziggau",
      "name": "Greve Heribert i Kinziggau (Wetterau)",
      "shortName": "Heribert i Kinziggau",
      "initials": "HK",
      "branch": "fm",
      "gender": "M",
      "birthYear": 930,
      "birthDate": "ca 930",
      "deathYear": 992,
      "deathDate": "992",
      "birthPlaceId": "aachen",
      "birthPlace": "Wetterau / Kinziggau, Franken",
      "fatherId": null,
      "motherId": "nn-av-vermandois",
      "occupation": "Greve i Kinziggau & Wetterau (Konradiner)",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 34 (mycket trolig) — konradinsk greve i Kinziggau och Gleiberg, gift med Irmintrud (Imiza) och enligt MedLands/Hlawitschka far till Gerberga av Schweinfurt.",
      "notes": "Omstridd i tysk medeltidsforskning: son till greve Udo i Wetterau (Hlawitschka), barnbarn till Udo (Heinzelmann) eller från en närstående gren (Jackman). Därför märkt som trolig.",
      "sources": [
        "Medieval Lands (FRANCONIA.htm)",
        "Manfred Hiebl (Heinzelmann) & ZRG recension av Hlawitschka"
      ]
    },
    {
      "id": "nn-av-vermandois",
      "name": "Dotter av Vermandois (g.m. Udo i Wetterau)",
      "shortName": "N.N. av Vermandois",
      "initials": "NV",
      "branch": "fm",
      "gender": "F",
      "birthYear": 895,
      "birthDate": "ca 895",
      "deathYear": 949,
      "deathDate": "efter 946",
      "birthPlaceId": "aachen",
      "birthPlace": "Vermandois / Wetterau",
      "fatherId": "heribert-i-vermandois",
      "motherId": null,
      "occupation": "Grevinna i Wetterau (karolingisk ättling)",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 35 (mycket trolig) — namnlös dotter till greve Heribert I av Vermandois, gift med konradinergreven Udo i Wetterau (dokumenterat i Flodoards annaler för år 946)!",
      "notes": "Flodoards annaler år 946 kallar Udos hustru faster/moster till Vermandois-bröderna; en av de starkaste broarna från Tyskland till Karl den stores ätt.",
      "sources": [
        "Henry Project (herib001.htm, Flodoards annaler 946)",
        "Medieval Lands (FRANCONIA.htm)"
      ]
    },
    {
      "id": "heribert-i-vermandois",
      "name": "Greve Heribert I av Vermandois",
      "shortName": "Heribert I",
      "initials": "HV",
      "branch": "fm",
      "gender": "M",
      "birthYear": 850,
      "birthDate": "ca 850",
      "deathYear": 907,
      "deathDate": "907",
      "birthPlaceId": "aachen",
      "birthPlace": "Vermandois, Frankrike",
      "fatherId": "pippin-av-vermandois",
      "motherId": null,
      "occupation": "Greve av Vermandois (karolingisk furste)",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 36 (mycket trolig) — mäktig västfrankisk greve av Vermandois och stamfar för den karolingiska Heribertin-ätten (ättling på raka manslinjen till Karl den store).",
      "notes": "Led 36–40 (Heribert I → Karl den store) är allmänt godtagna i medeltidsforskningen (Henry Project); märks trolig här p.g.a. de omstridda mellanleden vid Gerberga/Heribert i Kinziggau.",
      "sources": [
        "Henry Project (herib001.htm)",
        "Medieval Lands (Northern France)"
      ]
    },
    {
      "id": "pippin-av-vermandois",
      "name": "Greve Pippin av Vermandois",
      "shortName": "Pippin av Vermandois",
      "initials": "PV",
      "branch": "fm",
      "gender": "M",
      "birthYear": 815,
      "birthDate": "ca 815",
      "deathYear": 850,
      "deathDate": "efter 850",
      "birthPlaceId": "aachen",
      "birthPlace": "Vermandois, Frankerriket",
      "fatherId": "bernhard-av-italien",
      "motherId": null,
      "occupation": "Greve i Vermandois (Péronne & Saint-Quentin)",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 37 (mycket trolig) — ende son till kung Bernhard av Italien och sonsons son till Karl den store; far till greve Heribert I av Vermandois.",
      "notes": "Allmänt godtagen karolingisk länk (Henry Project).",
      "sources": [
        "Henry Project (herib001.htm)"
      ]
    },
    {
      "id": "bernhard-av-italien",
      "name": "Kung Bernhard av Italien",
      "shortName": "Bernhard av Italien",
      "initials": "BI",
      "branch": "fm",
      "gender": "M",
      "birthYear": 797,
      "birthDate": "ca 797",
      "deathYear": 818,
      "deathDate": "17 april 818",
      "birthPlaceId": "aachen",
      "birthPlace": "Italien / Aachen, Frankerriket",
      "fatherId": "pippin-av-italien",
      "motherId": null,
      "occupation": "Kung av Italien (810–818)",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 38 (mycket trolig) — kung av Italien och sonson till Karl den store! Efter ett uppror mot sin farbror kejsar Ludvig den fromme bländades han 818 och avled av skadorna.",
      "notes": "Allmänt godtagen karolingisk länk (Henry Project).",
      "sources": [
        "Henry Project & etablerad karolingisk kungalängd"
      ]
    },
    {
      "id": "pippin-av-italien",
      "name": "Kung Pippin av Italien (Karlmann)",
      "shortName": "Pippin av Italien",
      "initials": "PI",
      "branch": "fm",
      "gender": "M",
      "birthYear": 777,
      "birthDate": "777",
      "deathYear": 810,
      "deathDate": "8 juli 810",
      "birthPlaceId": "aachen",
      "birthPlace": "Frankerriket / Milano",
      "fatherId": "karl-den-store",
      "motherId": null,
      "occupation": "Kung av Italien (781–810)",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 39 (mycket trolig) — son till kejsar Karl den store och drottning Hildegard, krönt till kung av Italien redan som fyraåring av påven Hadrianus I år 781!",
      "notes": "Allmänt godtagen son till Karl den store.",
      "sources": [
        "Henry Project & etablerad karolingisk kungalängd"
      ]
    },
    {
      "id": "kristina-magnusdotter-krumme",
      "name": "Kristina Magnusdotter",
      "shortName": "Kristina Magnusdotter",
      "initials": "KM",
      "branch": "fm",
      "gender": "F",
      "birthYear": 1350,
      "birthDate": "ca 1350",
      "deathYear": null,
      "deathDate": "",
      "birthPlaceId": "finnveden",
      "birthPlace": "Småland, Sverige",
      "fatherId": "magnus-gislesson",
      "motherId": null,
      "occupation": "Frälsedam (g.m. Jöns Abjörnsson)",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 20 (trolig) — dotter till Magnus Gislesson och gift med väpnaren Jöns Abjörnsson (Abjörnssönernas ätt / Bagge af Berga).",
      "notes": "Källa: Tjörns släktforskares antavla (bygger främst på litteratur; märkt trolig från gen 20).",
      "sources": [
        "Tjörns släktforskares antavla (tjsf.se)",
        "Äldre svenska frälsesläkter (i referat)"
      ]
    },
    {
      "id": "magnus-gislesson",
      "name": "Magnus Gislesson",
      "shortName": "Magnus Gislesson",
      "initials": "MG",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1320,
      "birthDate": "ca 1320",
      "deathYear": 1369,
      "deathDate": "före 1370",
      "birthPlaceId": "finnveden",
      "birthPlace": "Tovaryd, Småland",
      "fatherId": "gisle-i-vallersten",
      "motherId": null,
      "occupation": "Frälseman i Småland",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 21 (trolig) — småländsk frälseman, död före 1370, son till Gisle i Vällersten och far till Kristina Magnusdotter.",
      "notes": "Källa: Tjörns släktforskares antavla (bygger främst på litteratur; märkt trolig).",
      "sources": [
        "Tjörns släktforskares antavla (tjsf.se)"
      ]
    },
    {
      "id": "gisle-i-vallersten",
      "name": "Gisle i Vällersten",
      "shortName": "Gisle i Vällersten",
      "initials": "GV",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1280,
      "birthDate": "nämnd 1310",
      "deathYear": null,
      "deathDate": "",
      "birthPlaceId": "finnveden",
      "birthPlace": "Vällersten (Värnamo), Småland",
      "fatherId": null,
      "motherId": null,
      "occupation": "Frälseman i Vällersten (nämnd 1310)",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 22 (trolig) — småländsk frälseman i Vällersten (Värnamo), nämnd redan år 1310! Far till Magnus Gislesson — ett av de äldsta svenska namnen i trädet.",
      "notes": "Källa: Tjörns släktforskares antavla (bygger på litteratur, ej originaldiplom; märkt trolig).",
      "sources": [
        "Tjörns släktforskares antavla (tjsf.se)"
      ]
    },
    {
      "id": "elin-lindormsdotter",
      "name": "Elin Lindormsdotter",
      "shortName": "Elin Lindormsdotter",
      "initials": "EL",
      "branch": "fm",
      "gender": "F",
      "birthYear": 1410,
      "birthDate": "ca 1410",
      "deathYear": null,
      "deathDate": "",
      "birthPlaceId": "forstena",
      "birthPlace": "Västergötland, Sverige",
      "fatherId": "lindorm-jonsson",
      "motherId": null,
      "occupation": "Frälsedam (g.m. Sven Brynjulfsson)",
      "summary": "Generation 20 — dotter till Lindorm Jönsson, gift med Sven Brynjulfsson (Forstenasläkten nr 2). Genom henne övertog Forstenasläkten vapnet sparre över blad!",
      "notes": "Väl belagd i Tjörns släktforskares antavla och svensk medeltidsgenealogi.",
      "sources": [
        "Tjörns släktforskares antavla (tjsf.se)",
        "Riddarhuset / Forstenasläkten nr 2"
      ]
    },
    {
      "id": "lindorm-jonsson",
      "name": "Lindorm Jönsson (Saleby)",
      "shortName": "Lindorm Jönsson",
      "initials": "LJ",
      "branch": "fm",
      "gender": "M",
      "birthYear": 1355,
      "birthDate": "nämnd 1377–1415",
      "deathYear": 1415,
      "deathDate": "efter 1415",
      "birthPlaceId": "forstena",
      "birthPlace": "Saleby, Västergötland",
      "fatherId": "jons-abjornsson",
      "motherId": null,
      "occupation": "Väpnare till Saleby (sparre över blad)",
      "summary": "Generation 21 — väpnare till Saleby i Västergötland, nämnd 1377–1415, far till Elin Lindormsdotter. Via hans trolige far Jöns Abjörnsson möts Forstenagrenen och Krummegrenen i en gemensam medeltida anförlust!",
      "notes": "Kopplingen vidare till Jöns Abjörnsson är märkt trolig (forskaren Öberg varnar för att två Jöns Abjörnsson kan ha blandats ihop).",
      "sources": [
        "Tjörns släktforskares antavla (tjsf.se)",
        "Elgenstierna / ÄSF (i referat)"
      ]
    },
    {
      "id": "august-wilhelm-holmstrom",
      "name": "August Wilhelm Holmström (Västanfjärd)",
      "shortName": "August W. Holmström",
      "initials": "AH",
      "gender": "M",
      "birthYear": null,
      "birthDate": "1800-talets slut",
      "birthPlace": "Åboland, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "julia-augusta-henriksdotter"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "secondary",
      "summary": "Enligt Geni (Jari Henriksson) far till Väini Juliana Holmström (f. 5 sep 1900 i Västanfjärd), gift med Julia Augusta Henriksdotter. (Obs: Ej att förväxla med den kände Fabergé-guldsmeden med samma namn i S:t Petersburg!)",
      "notes": "Trolig sekundärkälla (Geni). Föräldrarna till August Wilhelm Holmström är ännu okända och behöver kontrolleras mot Västanfjärds/Kimitos kyrkböcker.",
      "sources": [
        "Geni.com (profil 6000000041091640660, ej ännu verifierad i originalkyrkbok)"
      ],
      "events": []
    },
    {
      "id": "julia-augusta-henriksdotter",
      "name": "Julia Augusta Henriksdotter (Pusulin / Holmström)",
      "shortName": "Julia Augusta",
      "initials": "JH",
      "gender": "F",
      "birthYear": null,
      "birthDate": "1860–1870-tal",
      "birthPlace": "Västanfjärd / Åboland, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "henrik-johan-pusulin",
      "motherId": "eva-laxell",
      "spouses": [
        "august-wilhelm-holmstrom"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "secondary",
      "summary": "Enligt Geni mor till Väini Juliana Holmström (1900–1969) och dotter till Henrik Johan Henriksson (Pusulin) och Eva Laxell från Vänoxa i Hitis.",
      "notes": "Trolig sekundärkälla (Geni); behöver kontrolleras mot Västanfjärds födelsebok 1900 och husförhörslängder (SSHY).",
      "sources": [
        "Geni.com (profiler 6000000041091640660 & 6000000032973781022, ej verifierad i originalkyrkbok)"
      ],
      "events": []
    },
    {
      "id": "henrik-johan-pusulin",
      "name": "Henrik Johan Henriksson (Pusulin)",
      "shortName": "Henrik Johan Pusulin",
      "initials": "HP",
      "gender": "M",
      "birthYear": 1838,
      "birthDate": "1838",
      "birthPlace": "Pusula, Nyland, Finland",
      "deathYear": 1887,
      "deathDate": "1887",
      "deathPlace": "Åboland, Finland",
      "fatherId": "henrik-henriksson-pusula",
      "motherId": "margareta-pusulin",
      "spouses": [
        "eva-laxell"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "secondary",
      "summary": "Generation 6 på mormors sida (trolig sekundärkälla via Geni)! Född 1838 i Pusula-släkten Pusulin, gift med Eva Laxell från Vänoxa i Hitis, död 1887.",
      "notes": "Enligt Geni son till Henrik Henriksson och Margareta Mariasdotter Pusulin (1808–1857). Ej ännu direkt kontrollerad i SSHY/HisKi.",
      "sources": [
        "Geni.com (profil 6000000032973781022, ej verifierad i originalkyrkbok)"
      ],
      "events": []
    },
    {
      "id": "eva-laxell",
      "name": "Eva Stinasdotter (Laxell · Vänoxa, Hitis)",
      "shortName": "Eva Stinasdotter (1839)",
      "initials": "ES",
      "gender": "F",
      "birthYear": 1839,
      "birthDate": "17 juli 1839",
      "birthPlaceId": "hitis",
      "birthPlace": "Vänoxa, Hitis, Åboland, Finland",
      "deathYear": 1920,
      "deathDate": "11 juli 1920",
      "deathPlace": "Västanfjärd, Kimitoön, Finland",
      "fatherId": null,
      "motherId": "hedvig-christina-hoglund",
      "spouses": [
        "henrik-johan-pusulin"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "secondary",
      "summary": "Generation 6 på mormors sida (kopplingen från Väini 1900 via Julia Augusta vilar på Geni, men Evas egen födelse och uppväxt är nu primärkällbelagda i kyrkböckerna!). Född utom äktenskapet 17 juli 1839 på Vänoxa Mellangård i Hitis av ogifta pigan Hedda Stina Höglund (ingen far nämnd). Växte upp i styvfadern Gustaf Adolf Laxells hushåll i Västanfjärd och bar hans efternamn Laxell vid konfirmationen 1855.",
      "notes": "Kyrkbokskontrollerad på SSHY: Hitis födelsebok 1839 (bild 53) anger 'Vänoxa: Mellangårds Pigan Hedda Stinas oägta barn Eva föddes den 17 och döptes den 21 Juli' — ingen far angiven. Modern gifte sig först 15 april 1841 med sjömannen Gustaf Adolf Laxell (Västanfjärd vigda 1841, bild 83). I fyra raka husförhörslängder i Västanfjärd (1837–1857, ända till 16 år efter vigseln) står Eva kvar som 'oäkta' / 'Notha', medan parets gemensamma dotter Gustafva (f. 1846) står som äkta. Gustaf Adolf Laxell har därför tagits bort som biologisk far (och Ullner-grenen bakom honom har inte lagts in). Kopplingen nedåt till Väini (f. 1900) väntar fortfarande på kontroll i Västanfjärds födelsebok 1900.",
      "sources": [
        "SSHY Hiittinen syntyneet-vihityt-kuolleet 1807–1859, bild 53 (17 juli 1839, Vänoxa)",
        "SSHY Västanfjärd rippikirja 1837–1850 s. 67 (bild 71) & s. 190 (bild 196); 1851–1857 s. 88 (bild 91) & s. 128 (bild 131)",
        "SSHY Västanfjärd rippilapset 1845–1885, bild 19 (konfirmerad 10 juni 1855 som 'Drengdottern Eva Laxell')",
        "Geni.com (profil 6000000032973678111 — kopplingen till Julia Augusta & Väini ej kyrkbokskontrollerad)"
      ],
      "events": [
        {
          "year": 1839,
          "date": "17 jul 1839",
          "type": "Födelse",
          "title": "Född utom äktenskapet på Vänoxa, Hitis",
          "placeId": "hitis",
          "place": "Vänoxa Mellangård, Hitis",
          "description": "Född 17 och döpt 21 juli 1839 som 'Mellangårds Pigan Hedda Stinas oägta barn Eva' (ingen far nämnd).",
          "artifactId": "art-eva-dop-1839"
        },
        {
          "year": 1840,
          "date": "1840",
          "type": "Flytt",
          "title": "Flyttade med modern till Västanfjärd",
          "placeId": "vastanfjard",
          "place": "Lammala Östergård, Västanfjärd",
          "description": "Modern Hedda Stina Höglund flyttade från Hitis till Västanfjärd och gifte sig 15 april 1841 med Gustaf Adolf Laxell."
        },
        {
          "year": 1855,
          "date": "10 jun 1855",
          "type": "Konfirmation",
          "title": "Konfirmerad i Västanfjärd som Eva Laxell",
          "placeId": "vastanfjard",
          "place": "Gräggnäs, Västanfjärd",
          "description": "Konfirmerades 10 juni 1855 som 'Drengdottern Eva Laxell 17/7 1839' (SSHY rippilapset bild 19)."
        }
      ],
      "photoUrl": "assets/images/eva-laxell-dop-1839.jpg",
      "photoFit": "cover"
    },
    {
      "id": "gustaf-adolf-laxell",
      "name": "Gustaf Adolf Klasson Laxell (Styvfar · Hitis/Västanfjärd)",
      "shortName": "Gustaf A. Laxell",
      "initials": "GL",
      "gender": "M",
      "birthYear": 1809,
      "birthDate": "18 december 1809",
      "birthPlaceId": "vastanfjard",
      "birthPlace": "Lammala Östergård, Västanfjärd, Finland",
      "deathYear": 1863,
      "deathDate": "14 april 1863",
      "deathPlace": "Västanfjärd, Finland",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "hedvig-christina-hoglund"
      ],
      "branch": "mm",
      "relationOverride": "Styvfar till Eva (biologiskt faderskap obevisat)",
      "isProbable": true,
      "certainty": "hypothetical",
      "summary": "Sjöman och dräng i Lammala och Gräggnäs i Västanfjärd (1809–1863), gift 15 april 1841 med Hedda Stina Höglund — nästan två år efter att hennes oäkta dotter Eva (f. 17/7 1839 i Hitis) föddes. Eva växte upp i hans hem och kallades Laxell, men fyra husförhörslängder i rad behåller 'oäkta/Notha' vid Evas namn. Han var därför sannolikt styvfar, inte biologisk far.",
      "notes": "Kyrkbokskontrollerad på SSHY: Född 18 dec 1809 i Lammala Östergård som son till bondesonen Claes Claesson (1784–1848) och Vendla Carolina Ullner (f. 14 dec 1782 i Västanfjärds Östergård, d. 25 apr 1847 — dotter till Erik Fredrik Ullner & Eva Cajsa Wichtman; Ullner-släkten belagd bakåt till Kyynärä i Perniö i Ylioppilasmatrikkeli nr 5954 & 2779). Vigd 15 april 1841 med Hedvig Christina Höglund ('utan skrud', bild 83). Avled 14 april 1863 i Västanfjärd (bild 160). Eftersom biologiskt faderskap till Eva (1839) saknar stöd i kyrkböckerna är han bortkopplad som Evas biologiske far, och Ullner-grenen bakom honom har inte lagts in som anfäder.",
      "sources": [
        "SSHY Västanfjärd syntyneet-vihityt-kuolleet 1780–1819, bild 60 (f. 18 dec 1809) & bild 10 (mor Vendla Carolina Ullner f. 14 dec 1782)",
        "SSHY Västanfjärd syntyneet-vihityt-kuolleet 1820–1864, bild 83 (vigd 15 apr 1841) & bild 160 (d. 14 apr 1863)",
        "Ylioppilasmatrikkeli 1640–1852 nr 5954 & 2779 (släkten Ullner, Kyynärä i Perniö — ej inlagd som biologisk anlinje)"
      ],
      "events": [
        {
          "year": 1809,
          "date": "18 dec 1809",
          "type": "Födelse",
          "title": "Född på Lammala Östergård",
          "placeId": "vastanfjard",
          "place": "Lammala Östergård, Västanfjärd",
          "description": "Son till Claes Claesson och Vendla Carolina Ullner (SSHY bild 60)."
        },
        {
          "year": 1841,
          "date": "15 apr 1841",
          "type": "Vigsel",
          "title": "Gift med Hedvig Christina Höglund",
          "placeId": "vastanfjard",
          "place": "Lammala Östergård, Västanfjärd",
          "description": "Sjömannen Gustaf Adolf Laxell vigdes 'utan skrud' med Hedda Stina Höglund (SSHY bild 83)."
        },
        {
          "year": 1863,
          "date": "14 apr 1863",
          "type": "Död",
          "title": "Avled i Västanfjärd",
          "placeId": "vastanfjard",
          "place": "Västanfjärd",
          "description": "Avled 53 år, 3 månader och 24 dagar gammal (SSHY bild 160)."
        }
      ]
    },
    {
      "id": "hedvig-christina-hoglund",
      "name": "Hedvig Christina (Hedda Stina) Höglund",
      "shortName": "Hedda Stina Höglund",
      "initials": "HH",
      "gender": "F",
      "birthYear": 1812,
      "birthDate": "9 september 1812",
      "birthPlaceId": "dragsfjard",
      "birthPlace": "Purunpää Östergård, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "johan-ersson-rosendal",
      "motherId": "maria-eriksdotter-stusnas",
      "spouses": [
        "gustaf-adolf-laxell"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 7 på mormors sida (kyrkboksbekräftad som Evas biologiska mor — rättat födelseår 1812 i stället för Genis felaktiga 1809!). Född 9 september 1812 på Purunpää Östergård i Dragsfjärd som dotter till Johan Ersson (från Rosendal) och Maria Eriksdotter (från Stusnäs). Tjänade som piga på Vänoxa Mellangård i Hitis 1831–1839 där dottern Eva föddes, och gifte sig 15 april 1841 i Västanfjärd med Gustaf Adolf Laxell.",
      "notes": "Kyrkbokskontrollerad i original på SSHY: Född 9 och döpt 10 september 1812 i Purunpää Östergård, Dragsfjärd (nr 24, bild 156); bekräftad i Dragsfjärd RK 1812–1822 s. 99 & 130 samt Hitis RK 1826–1840 s. 24–25 (bild 26–27) och Västanfjärd RK 1837–1857. Oklar detalj: varifrån efternamnet Höglund togs framgår inte direkt i 1812–1822 års längd. Märkt 'Trolig linje' endast eftersom kopplingen längst ner mellan Väini (f. 1900) och Eva ännu vilar på Geni.",
      "sources": [
        "SSHY Dragsfjärd syntyneet-vihityt-kuolleet 1783–1819, bild 156 nr 24 (f. 9 sep 1812, Purunpää Östergård)",
        "SSHY Dragsfjärd rippikirja 1812–1822, s. 99 (bild 102) & s. 130 (bild 133)",
        "SSHY Hiittinen rippikirja 1826–1840, s. 24–25 (bild 26–27, Vänoxa Mellangård)",
        "SSHY Västanfjärd SVK 1820–1864 bild 83 (vigd 15 apr 1841) & RK 1837–1857"
      ],
      "events": [
        {
          "year": 1812,
          "date": "9 sep 1812",
          "type": "Födelse",
          "title": "Född i Purunpää Östergård, Dragsfjärd",
          "placeId": "dragsfjard",
          "place": "Purunpää Östergård, Dragsfjärd",
          "description": "Dotter till drängen Johan Ersson och Maria Eriksdotter (döpt 10 sep 1812, nr 24).",
          "artifactId": "art-hedda-stina-dop-1812"
        },
        {
          "year": 1831,
          "date": "1831–1839",
          "type": "Arbete",
          "title": "Piga på Vänoxa Mellangård i Hitis",
          "placeId": "hitis",
          "place": "Vänoxa Mellangård, Hitis",
          "description": "Kom 1831 från Västanfjärd; födde dottern Eva 17 juli 1839 och flyttade tillbaka till Västanfjärd 1840."
        },
        {
          "year": 1841,
          "date": "15 apr 1841",
          "type": "Vigsel",
          "title": "Gift med Gustaf Adolf Laxell i Västanfjärd",
          "placeId": "vastanfjard",
          "place": "Lammala Östergård, Västanfjärd",
          "description": "Vigd med sjömannen Gustaf Adolf Laxell; paret fick dottern Gustafva 1846."
        }
      ],
      "photoUrl": "assets/images/dragsfjard-kyrka.jpg",
      "photoFit": "cover"
    },
    {
      "id": "johan-ersson-rosendal",
      "name": "Johan Ersson (Rosendal / Purunpää)",
      "shortName": "Johan Ersson (1783)",
      "initials": "JE",
      "gender": "M",
      "birthYear": 1783,
      "birthDate": "29 september 1783",
      "birthPlaceId": "dragsfjard",
      "birthPlace": "Rosendal, Dragsfjärd, Kimitoön, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "eric-isacsson-rosendal",
      "motherId": "lisa-mattsdotter-rosendal",
      "spouses": [
        "maria-eriksdotter-stusnas"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 8 på mormors sida (kyrkboksbekräftad i Dragsfjärd; märkt trolig tills Väinis dop 1900 är kontrollerat). Född 29 september 1783 i Rosendal i Dragsfjärd som son till bonden Eric Isacsson och Lisa Mattsdotter. Dräng på Purunpää Östergård och Nordanå Bergas; vigd 2 augusti 1812 med Maria Eriksdotter från Stusnäs och far till Hedvig Christina (Hedda Stina) Höglund.",
      "notes": "Kyrkbokskontrollerad i original på SSHY: Född 29 sep och döpt 1 okt 1783 i Rosendal (Dragsfjärd SVK 1783–1819 bild 25 nr 25). Datum och födelseort (29/9 1783 Rosendal) stämmer på dagen med Dragsfjärds husförhörslängd 1812–1822 s. 99 (Purunpää Östergård, 'vigde 1812') och s. 130 (Nordanå Bergas, där döttrarna Hedda Stina och Eva Cajsa står upptagna).",
      "sources": [
        "SSHY Dragsfjärd syntyneet-vihityt-kuolleet 1783–1819, bild 25 nr 25 (f. 29 sep 1783, Rosendal)",
        "SSHY Dragsfjärd rippikirja 1812–1822, s. 99 (bild 102, Purunpää) & s. 130 (bild 133, Nordanå Bergas)"
      ],
      "events": [
        {
          "year": 1783,
          "date": "29 sep 1783",
          "type": "Födelse",
          "title": "Född i Rosendal, Dragsfjärd",
          "placeId": "dragsfjard",
          "place": "Rosendal, Dragsfjärd",
          "description": "Son till bonden Eric Isacsson och Lisa Mattsdotter (döpt 1 okt 1783, nr 25)."
        },
        {
          "year": 1812,
          "date": "2 aug 1812",
          "type": "Vigsel",
          "title": "Gift med Maria Eriksdotter i Dragsfjärd",
          "placeId": "dragsfjard",
          "place": "Purunpää Östergård, Dragsfjärd",
          "description": "Vigd fem veckor före dottern Hedvig Christinas födelse i Purunpää."
        },
        {
          "date": "1812–1819",
          "year": 1815,
          "type": "Kyrkbok",
          "title": "Familjen på Nordanå s. 130 (Dragsfjärd HFL)",
          "placeId": "dragsfjard",
          "place": "Nordanå, Dragsfjärd",
          "description": "Kommunionboken 1812–1819 s. 130 redovisar Johan (f. 1783, Rosendal), hustrun Maria (f. 1790, Stusnäs) och dottern Hedda Stina (f. 1812, Purunpää).",
          "artifactId": "art-dragsfjard-hfl-1812"
        }
      ],
      "photoUrl": "assets/images/dragsfjard-hfl-1812-s130.jpg",
      "photoFit": "cover"
    },
    {
      "id": "maria-eriksdotter-stusnas",
      "name": "Maria Eriksdotter (Stusnäs / Purunpää)",
      "shortName": "Maria Eriksdotter (1790)",
      "initials": "ME",
      "gender": "F",
      "birthYear": 1790,
      "birthDate": "30 april 1790",
      "birthPlaceId": "dragsfjard",
      "birthPlace": "Stusnäs Västergård, Dragsfjärd, Kimitoön, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "eric-henricsson-stusnas",
      "motherId": "gretha-ericsdotter-stusnas",
      "spouses": [
        "johan-ersson-rosendal"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 8 på mormors sida (kyrkboksbekräftad i Dragsfjärd; märkt trolig tills Väinis dop 1900 är kontrollerat). Född 30 april 1790 på Stusnäs Västergård i Dragsfjärd som dotter till bonden Eric Henricsson och Gretha Ericsdotter. Gift 2 augusti 1812 med Johan Ersson på Purunpää Östergård och mor till Hedvig Christina (Hedda Stina) Höglund.",
      "notes": "Kyrkbokskontrollerad i original på SSHY: Född 30 april och döpt 1 maj 1790 i Dragsfjärds kyrka (Dragsfjärd SVK 1783–1819 bild 44 nr 13, Stusnäs Wästergård). Bekräftad i Dragsfjärd RK 1812–1822 s. 99 (Purunpää Östergård, födelseort Stusnäs, 'vigde 1812') & s. 130 (Nordanå Bergas).",
      "sources": [
        "SSHY Dragsfjärd syntyneet-vihityt-kuolleet 1783–1819, bild 44 nr 13 (f. 30 apr 1790, Stusnäs Västergård)",
        "SSHY Dragsfjärd rippikirja 1812–1822, s. 99 (bild 102) & s. 130 (bild 133)"
      ],
      "events": [
        {
          "year": 1790,
          "date": "30 apr 1790",
          "type": "Födelse",
          "title": "Född på Stusnäs Västergård",
          "placeId": "dragsfjard",
          "place": "Stusnäs Västergård, Dragsfjärd",
          "description": "Dotter till bonden Eric Henricsson och Gretha Ericsdotter (döpt 1 maj 1790, nr 13)."
        }
      ],
      "photoUrl": "assets/images/hedda-stina-dop-1812.jpg",
      "photoFit": "cover"
    },
    {
      "id": "eric-isacsson-rosendal",
      "name": "Eric Isacsson (Rosendal Mellangård)",
      "shortName": "Eric Isacsson (1755)",
      "initials": "EI",
      "gender": "M",
      "birthYear": 1755,
      "birthDate": "17 januari 1755",
      "birthPlaceId": "dragsfjard",
      "birthPlace": "Rosendal Mellangård, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "isac-henricsson-rosendal",
      "motherId": "maria-ericsdotter-rosendal",
      "spouses": [
        "lisa-mattsdotter-rosendal"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 9 på mormors sida (kyrkboksbekräftad i Dragsfjärd; märkt trolig tills Väinis dop 1900 är kontrollerat). Född 17 januari 1755 på Rosendal Mellangård i Dragsfjärd som son till mågen Isac Henricsson och Maria Eriksdotter. Bonde på Rosendal Mellangård, gift 1:a med Lisa Mattsdotter (1755–1790) och far till Johan Ersson (f. 29 sep 1783).",
      "notes": "Kyrkbokskontrollerad i original på SSHY: Född 17 och döpt 18 januari 1755 ('Rosendahl Mellangd Mågens Isac Henricssons och Maria Ersdrs B. Eric', Dragsfjärd SVK 1730–1782 bild 56). Exakt datum 17/1 1755 bekräftas i Dragsfjärd RK 1763–1768 s. 55 (bild 131), 1786–1790 s. 42 (bild 204) och 1791–1796 s. 53 (bild 56, där han efter Lisas död 1790 gifter om sig med Lisa Johansdotter f. 1760).",
      "sources": [
        "SSHY Dragsfjärd syntyneet-vihityt-kuolleet 1730–1782, bild 56 (f. 17 jan 1755, Rosendal Mellangård)",
        "SSHY Dragsfjärd SVK 1783–1819, bild 25 nr 25 (sonen Johan f. 29 sep 1783)",
        "SSHY Dragsfjärd rippikirja 1763–1768 bild 131, 1786–1790 bild 204 & 1791–1796 bild 56"
      ],
      "events": [
        {
          "year": 1755,
          "date": "17 jan 1755",
          "type": "Födelse",
          "title": "Född på Rosendal Mellangård",
          "placeId": "dragsfjard",
          "place": "Rosendal Mellangård, Dragsfjärd",
          "description": "Son till Isac Henricsson och Maria Eriksdotter (döpt 18 jan 1755)."
        }
      ]
    },
    {
      "id": "lisa-mattsdotter-rosendal",
      "name": "Lisa Mattsdotter (Rosendal Mellangård)",
      "shortName": "Lisa Mattsdotter (1755)",
      "initials": "LM",
      "gender": "F",
      "birthYear": 1755,
      "birthDate": "24 februari 1755",
      "birthPlaceId": "dragsfjard",
      "birthPlace": "Rosendal Mellangård, Dragsfjärd, Finland",
      "deathYear": 1790,
      "deathDate": "26 februari 1790",
      "deathPlace": "Rosendal Mellangård, Dragsfjärd, Finland",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "eric-isacsson-rosendal"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 9 på mormors sida (kyrkboksbekräftad i Dragsfjärd; märkt trolig tills Väinis dop 1900 är kontrollerat). Född 24 februari 1755, gift med bonden Eric Isacsson på Rosendal Mellangård och mor till bl.a. Johan Ersson (f. 29 sep 1783). Avled bara två dagar efter sin 35-årsdag den 26 februari 1790.",
      "notes": "Födelse- och dödsdatum (24/2 1755 – 26/2 1790) direkt lästa i Dragsfjärds husförhörslängd 1786–1790 s. 42 (SSHY bild 204) samt belagd i sonen Johans dopnotis 1783 (bild 25 nr 25).",
      "sources": [
        "SSHY Dragsfjärd rippikirja 1786–1790, s. 42 (bild 204, Rosendal Mellangård)",
        "SSHY Dragsfjärd SVK 1783–1819, bild 25 nr 25 (Rosendal 1783)",
        "SSHY: Dragsfjärd Rippikirja 1780–1790 (JK623–624), Kuva 204 (Rosendal Mellangård: Obiit 26/2 1790)",
        "SSHY: Dragsfjärd Kuolleet 1783–1819 (JK626), Kuva 184 (begr. 14 mar 1790: Rosendahl Mellangårds Bonde Hustrun Lisa Mattsdr, frossa, 35 år)"
      ],
      "events": [
        {
          "date": "14 mars 1790",
          "year": 1790,
          "type": "Död",
          "title": "Begravs i Dragsfjärd efter död i frossa (35 år)",
          "placeId": "dragsfjard",
          "place": "Rosendal Mellangård, Dragsfjärd",
          "description": "Rosendahl Mellangårds bondehustru Lisa Mattsdotter, död 26 feb 1790 av frossa, begravdes 14 mars 1790 (35 år gammal)."
        }
      ]
    },
    {
      "id": "eric-henricsson-stusnas",
      "name": "Eric Henricsson (Stusnäs Västergård)",
      "shortName": "Eric Henricsson (1751)",
      "initials": "EH",
      "gender": "M",
      "birthYear": 1751,
      "birthDate": "30 september 1751",
      "birthPlaceId": "dragsfjard",
      "birthPlace": "Stusnäs Västergård, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "henric-ersson-stusnas",
      "motherId": "anna-mattsdotter-stusnas",
      "spouses": [
        "gretha-ericsdotter-stusnas"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 9 på mormors sida (kyrkboksbekräftad i Dragsfjärd; märkt trolig tills Väinis dop 1900 är kontrollerat). Född 30 september 1751 på Stusnäs Västergård i Dragsfjärd som son till bonden Henric Ersson och Anna Mattsdotter. Övertog värdskapet på Stusnäs Västergård efter sin far 1788, gift med Gretha Ericsdotter och far till Maria Eriksdotter (f. 30 apr 1790).",
      "notes": "Kyrkbokskontrollerad i original på SSHY: Född 30/9 1751 enligt tre raka husförhörslängder på Stusnäs Västergård — RK 1763–1768 s. 69 (bild 145, som son till Henric Ersson & Anna Mattsdotter), RK 1786–1790 s. 53 (bild 215, anteckning 'afträtt wärdskapet till Son Eric 1788') och RK 1791–1796 s. 65 (bild 68).",
      "sources": [
        "SSHY Dragsfjärd rippikirja 1763–1768 s. 69 (bild 145), 1786–1790 s. 53 (bild 215) & 1791–1796 s. 65 (bild 68)",
        "SSHY Dragsfjärd SVK 1783–1819, bild 44 nr 13 (dottern Maria f. 30 apr 1790)"
      ],
      "events": [
        {
          "year": 1751,
          "date": "30 sep 1751",
          "type": "Födelse",
          "title": "Född på Stusnäs Västergård",
          "placeId": "dragsfjard",
          "place": "Stusnäs Västergård, Dragsfjärd",
          "description": "Son till bonden Henric Ersson (f. 1727) och Anna Mattsdotter (f. 1727)."
        },
        {
          "year": 1788,
          "date": "1788",
          "type": "Gård",
          "title": "Övertog Stusnäs Västergård",
          "placeId": "dragsfjard",
          "place": "Stusnäs Västergård, Dragsfjärd",
          "description": "Fadern Henric Ersson avträdde värdskapet till sonen Eric 1788 (RK s. 53)."
        }
      ]
    },
    {
      "id": "gretha-ericsdotter-stusnas",
      "name": "Gretha Ericsdotter (Stusnäs Västergård)",
      "shortName": "Gretha Ericsdotter (1761)",
      "initials": "GE",
      "gender": "F",
      "birthYear": 1761,
      "birthDate": "30 juli 1761",
      "birthPlaceId": "dragsfjard",
      "birthPlace": "Öfver Ölmos, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": "eric-andersson-olmos",
      "motherId": "anna-mattsdotter-olmos",
      "spouses": [
        "eric-henricsson-stusnas"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 9 på mormors sida (kyrkboksbekräftad i Dragsfjärd; märkt trolig i trädet tills Väinis dop 1900 är kontrollerat). Rättat födelsedatum: född 30 juli och döpt 2 augusti 1761 på Öfver Ölmos i Dragsfjärd (inte 30 nov) som dotter till bonden Eric Andersson och Anna Mattsdotter. Vigd 17 november 1782 i Dragsfjärd med Eric Henricsson i Stusnäs Västergård och mor till Maria Eriksdotter (f. 1790).",
      "notes": "Födelsedatum 30/11 1761 direkt läst i Dragsfjärd RK 1786–1790 s. 53 (SSHY bild 215) och RK 1791–1796 s. 65 (bild 68).",
      "sources": [
        "SSHY Dragsfjärd rippikirja 1786–1790 s. 53 (bild 215) & 1791–1796 s. 65 (bild 68)",
        "SSHY Dragsfjärd SVK 1783–1819, bild 44 nr 13 (Stusnäs Västergård 1790)",
        "SSHY: Dragsfjärd Syntyneet 1730–1782 (JK626), Kuva 68 (30 jul 1761) & Vigda Kuva 104 (17 nov 1782)"
      ],
      "events": [
        {
          "date": "30 juli 1761",
          "year": 1761,
          "type": "Födelse",
          "title": "Född på Öfver Ölmos (Dragsfjärd dopbok Kuva 68)",
          "placeId": "dragsfjard",
          "place": "Öfver Ölmos, Dragsfjärd",
          "description": "Född 30 juli och döpt 2 augusti 1761 som dotter till bonden Eric Andersson och Anna Mattsdotter.",
          "artifactId": "art-fi-olmos-1761"
        }
      ]
    },
    {
      "id": "isac-henricsson-rosendal",
      "name": "Isac Henricsson (Rosendal Mellangård)",
      "shortName": "Isac Henricsson (1729)",
      "initials": "IH",
      "gender": "M",
      "birthYear": 1729,
      "birthDate": "25 februari 1729",
      "birthPlaceId": "dragsfjard",
      "birthPlace": "Dragsfjärd (Rosendal Mellangård), Finland",
      "deathYear": 1794,
      "deathDate": "16 januari 1794",
      "deathPlace": "Rosendal Mellangård, Dragsfjärd",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "maria-ericsdotter-rosendal"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 10 på mormors sida (kyrkboksbekräftad i Dragsfjärd; märkt trolig tills Väinis dop 1900 är kontrollerat). Född 25 februari 1729, kom som måg till Rosendal Mellangård genom äktenskapet med bonddottern Maria Eriksdotter (1730–1767) och övertog gården. Far till Eric Isacsson (f. 17 jan 1755); avled 16 januari 1794.",
      "notes": "Kyrkbokskontrollerad på SSHY: Kallas uttryckligen 'Rosendahl Mellangd Mågen Isac Henricsson' i sonen Erics dopnotis 17 jan 1755 (bild 56) och i RK 1753–1759 (bild 59), sedan 'Bde Isac Henricsson' i RK 1763–1768 s. 55 (bild 131), RK 1786–1790 s. 42 (bild 204) och RK 1791–1796 s. 53 (bild 56, 'Obiit 16/1 1794'). Öppet spår: I Dragsfjärds dopbok 23 feb 1729 (bild 87) föds en 'Isaac' i Kärra som son till Hindrich Hindrichsson och Ingeborg — mycket trolig kandidat men ej inlagd förrän vigseln bekräftats.",
      "sources": [
        "SSHY Dragsfjärd SVK 1730–1782, bild 56 (17 jan 1755)",
        "SSHY Dragsfjärd rippikirja 1753–1759 bild 59, 1763–1768 bild 131, 1786–1790 bild 204 & 1791–1796 bild 56"
      ],
      "events": [
        {
          "year": 1755,
          "date": "17 jan 1755",
          "type": "Familj",
          "title": "Måg på Rosendal Mellangård",
          "placeId": "dragsfjard",
          "place": "Rosendal Mellangård, Dragsfjärd",
          "description": "Sonen Eric föds på svärföräldrarnas gård Rosendal Mellangård."
        },
        {
          "year": 1794,
          "date": "16 jan 1794",
          "type": "Död",
          "title": "Avled på Rosendal Mellangård",
          "placeId": "dragsfjard",
          "place": "Rosendal Mellangård, Dragsfjärd",
          "description": "Gamle bonden Isac Henricsson avled 64 år gammal (RK 1791–1796 s. 53)."
        }
      ]
    },
    {
      "id": "maria-ericsdotter-rosendal",
      "name": "Maria Eriksdotter (Rosendal Mellangård)",
      "shortName": "Maria Eriksdotter (1730)",
      "initials": "ME",
      "gender": "F",
      "birthYear": 1730,
      "birthDate": "14 februari 1730",
      "birthPlaceId": "dragsfjard",
      "birthPlace": "Rosendal Mellangård, Dragsfjärd, Finland",
      "deathYear": 1767,
      "deathDate": "18 februari 1767",
      "deathPlace": "Rosendal Mellangård, Dragsfjärd",
      "fatherId": "eric-johansson-rosendal",
      "motherId": "margeta-henricsdotter-rosendal",
      "spouses": [
        "isac-henricsson-rosendal"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 10 på mormors sida (kyrkboksbekräftad i Dragsfjärd; märkt trolig tills Väinis dop 1900 är kontrollerat). Född 14 februari 1730 på Rosendal Mellangård som dotter till bonden Eric Johansson och Margeta Henricsdotter. Gift med Isac Henricsson och mor till Eric Isacsson (f. 1755); avled 18 februari 1767, nyss fyllda 37 år.",
      "notes": "Kyrkbokskontrollerad på SSHY: Datum 14/2 1730 – 18/2 1767 direkt lästa i Dragsfjärd RK 1763–1768 s. 55 (bild 131), där både maken 'Isac Henricsson' och hennes föräldrar 'Fadr. Eric Johansson' & 'Modr. Margeta Henricsdr' bor i samma hushåll på Rosendal Mellangård (liksom i RK 1753–1759 bild 59).",
      "sources": [
        "SSHY Dragsfjärd rippikirja 1753–1759 bild 59 & 1763–1768 s. 55 (bild 131)",
        "SSHY Dragsfjärd SVK 1730–1782, bild 56 (sonen Eric f. 17 jan 1755)"
      ],
      "events": []
    },
    {
      "id": "eric-johansson-rosendal",
      "name": "Eric Johansson (Rosendal Mellangård)",
      "shortName": "Eric Johansson (1700)",
      "initials": "EJ",
      "gender": "M",
      "birthYear": 1700,
      "birthDate": "7 februari 1700",
      "birthPlaceId": "dragsfjard",
      "birthPlace": "Rosendal Mellangård, Dragsfjärd, Finland",
      "deathYear": 1771,
      "deathDate": "18 april 1771",
      "deathPlace": "Rosendal Mellangård, Dragsfjärd",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "margeta-henricsdotter-rosendal"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 11 på mormors sida (kyrkboksbekräftad i Dragsfjärd; märkt trolig tills Väinis dop 1900 är kontrollerat). Född 7 februari 1700 — mitt vid utbrottet av Stora nordiska kriget! Bonde på Rosendal Mellangård i Dragsfjärd, gift med Margeta Henricsdotter och far till Maria Eriksdotter (1730–1767). Avled 18 april 1771.",
      "notes": "Kyrkbokskontrollerad på SSHY: Införd som 'Bde Eric Johansson' i RK 1753–1759 (bild 59) och som 'Fadr. Eric Johansson, f. 7/2 1700, d. 18/4 1771' i mågen Isac Henricssons hushåll på Rosendal Mellangård i RK 1763–1768 s. 55 (bild 131).",
      "sources": [
        "SSHY Dragsfjärd rippikirja 1753–1759 bild 59 & 1763–1768 s. 55 (bild 131, Rosendal Mellangård)"
      ],
      "events": [
        {
          "year": 1700,
          "date": "7 feb 1700",
          "type": "Födelse",
          "title": "Född under Stora nordiska krigets utbrott",
          "placeId": "dragsfjard",
          "place": "Rosendal Mellangård, Dragsfjärd",
          "description": "Födelse- och dödsdatum (7/2 1700 – 18/4 1771) bevarade i Dragsfjärds husförhörslängd 1763–1768."
        }
      ]
    },
    {
      "id": "margeta-henricsdotter-rosendal",
      "name": "Margeta Henricsdotter (Rosendal Mellangård)",
      "shortName": "Margeta Henricsdotter (1708)",
      "initials": "MH",
      "gender": "F",
      "birthYear": 1708,
      "birthDate": "1708",
      "birthPlaceId": "dragsfjard",
      "birthPlace": "Rosendal Mellangård, Dragsfjärd, Finland",
      "deathYear": 1769,
      "deathDate": "6 november 1769",
      "deathPlace": "Rosendal Mellangård, Dragsfjärd",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "eric-johansson-rosendal"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 11 på mormors sida (kyrkboksbekräftad i Dragsfjärd; märkt trolig tills Väinis dop 1900 är kontrollerat). Född 1708, gift med bonden Eric Johansson på Rosendal Mellangård i Dragsfjärd och mor till Maria Eriksdotter (1730–1767). Avled 6 november 1769.",
      "notes": "Kyrkbokskontrollerad på SSHY: 'Modr. Margeta Henricsdr, f. 1708, d. 6/11 1769' i Dragsfjärd RK 1763–1768 s. 55 (bild 131) samt RK 1753–1759 (bild 59).",
      "sources": [
        "SSHY Dragsfjärd rippikirja 1753–1759 bild 59 & 1763–1768 s. 55 (bild 131, Rosendal Mellangård)"
      ],
      "events": []
    },
    {
      "id": "henric-ersson-stusnas",
      "name": "Henric Ersson (Stusnäs Västergård)",
      "shortName": "Henric Ersson (1727)",
      "initials": "HE",
      "gender": "M",
      "birthYear": 1727,
      "birthDate": "22 januari 1727",
      "birthPlaceId": "dragsfjard",
      "birthPlace": "Stusnäs Västergård, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "efter 1796",
      "fatherId": "eric-hindrichsson-stusnas",
      "motherId": "carin-carlsdotter-stusnas",
      "spouses": [
        "anna-mattsdotter-stusnas"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 10 på mormors sida (kyrkboksbekräftad i Dragsfjärd; märkt trolig tills Väinis dop 1900 är kontrollerat). Född 22 januari 1727 på Stusnäs Västergård som son till Eric Hindrichsson och Carin Carlsdotter. Brukade Stusnäs Västergård tills han 1788 överlät gården till sonen Eric Henricsson (f. 1751).",
      "notes": "Kyrkbokskontrollerad i fyra raka husförhörslängder på SSHY: RK 1753–1759 (bild 67, 'Son Henric Ersson' under fadern Eric Hindrichsson), RK 1763–1768 s. 69 (bild 145, f. 22/1 1727, med modern Carin Carlsdotter), RK 1786–1790 s. 53 (bild 215, 'afträtt wärdskapet till Son Eric 1788') & RK 1791–1796 s. 65 (bild 68, gick ännu till nattvarden 1797).",
      "sources": [
        "SSHY Dragsfjärd rippikirja 1753–1759 bild 67, 1763–1768 bild 145, 1786–1790 bild 215 & 1791–1796 bild 68"
      ],
      "events": [
        {
          "year": 1727,
          "date": "22 jan 1727",
          "type": "Födelse",
          "title": "Född på Stusnäs Västergård",
          "placeId": "dragsfjard",
          "place": "Stusnäs Västergård, Dragsfjärd",
          "description": "Son till bonden Eric Hindrichsson och Carin Carlsdotter (f. 1687)."
        }
      ]
    },
    {
      "id": "anna-mattsdotter-stusnas",
      "name": "Anna Mattsdotter (Stusnäs Västergård)",
      "shortName": "Anna Mattsdotter (1727)",
      "initials": "AM",
      "gender": "F",
      "birthYear": 1727,
      "birthDate": "3 september 1727",
      "birthPlaceId": "dragsfjard",
      "birthPlace": "Stusnäs Västergård, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "efter 1796",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "henric-ersson-stusnas"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 10 på mormors sida (kyrkboksbekräftad i Dragsfjärd; märkt trolig tills Väinis dop 1900 är kontrollerat). Född 3 september 1727, gift med bonden Henric Ersson på Stusnäs Västergård och mor till sju barn, däribland Eric Henricsson (f. 1751).",
      "notes": "Kyrkbokskontrollerad i fyra raka husförhörslängder på SSHY (1753–1797): RK 1753–1759 bild 67, 1763–1768 bild 145 (f. 3/9 1727), 1786–1790 bild 215 & 1791–1796 bild 68.",
      "sources": [
        "SSHY Dragsfjärd rippikirja 1753–1759 bild 67, 1763–1768 bild 145, 1786–1790 bild 215 & 1791–1796 bild 68"
      ],
      "events": []
    },
    {
      "id": "eric-hindrichsson-stusnas",
      "name": "Eric Hindrichsson (Stusnäs Västergård)",
      "shortName": "Eric Hindrichsson (d. 1754)",
      "initials": "EH",
      "gender": "M",
      "birthYear": null,
      "birthDate": "ca 1680-tal",
      "birthPlaceId": "dragsfjard",
      "birthPlace": "Stusnäs Västergård, Dragsfjärd, Finland",
      "deathYear": 1754,
      "deathDate": "9 december 1754",
      "deathPlace": "Stusnäs Västergård, Dragsfjärd",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "carin-carlsdotter-stusnas"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 11 på mormors sida (kyrkboksbekräftad i Dragsfjärd; märkt trolig tills Väinis dop 1900 är kontrollerat). Bonde på Stusnäs Västergård i Dragsfjärd, gift med Carin Carlsdotter (1687–1765) och far till Henric Ersson (f. 1727). Avled den 9 december 1754.",
      "notes": "Kyrkbokskontrollerad på SSHY: 'Bde Eric Hindrichsson, död d. 9 Dec 1754' överst på Stusnäs Wästergård i Dragsfjärd RK 1753–1759 (bild 67), med hustrun Carin Carlsdotter och sonen Henric Ersson.",
      "sources": [
        "SSHY Dragsfjärd rippikirja 1753–1759, bild 67 (Stusnäs Wästergård)"
      ],
      "events": [
        {
          "year": 1754,
          "date": "9 dec 1754",
          "type": "Död",
          "title": "Avled på Stusnäs Västergård",
          "placeId": "dragsfjard",
          "place": "Stusnäs Västergård, Dragsfjärd",
          "description": "Sonen Henric Ersson (f. 1727) övertog gården efter faderns bortgång."
        }
      ]
    },
    {
      "id": "carin-carlsdotter-stusnas",
      "name": "Carin (Cajsa) Carlsdotter (Stusnäs Västergård)",
      "shortName": "Carin Carlsdotter (1687)",
      "initials": "CC",
      "gender": "F",
      "birthYear": 1687,
      "birthDate": "10 april 1687",
      "birthPlaceId": "dragsfjard",
      "birthPlace": "Stusnäs Västergård, Dragsfjärd, Finland",
      "deathYear": 1765,
      "deathDate": "25 november 1765",
      "deathPlace": "Stusnäs Västergård, Dragsfjärd",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "eric-hindrichsson-stusnas"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Generation 11 på mormors sida (kyrkboksbekräftad i Dragsfjärd; märkt trolig tills Väinis dop 1900 är kontrollerat). Född 10 april 1687 — under Karl XI:s regeringstid! Gift med bonden Eric Hindrichsson på Stusnäs Västergård och mor till Henric Ersson (f. 1727). Avled 25 november 1765, 78 år gammal.",
      "notes": "Kyrkbokskontrollerad på SSHY: Införd som 'H. Cajsa Carlsdr' i RK 1753–1759 (bild 67) och som 'Mod. Carin Carlsdr, f. 10/4 1687, d. 25/11 1765' hos sonen Henric Ersson på Stusnäs Wästergård i RK 1763–1768 s. 69 (bild 145).",
      "sources": [
        "SSHY Dragsfjärd rippikirja 1753–1759 bild 67 & 1763–1768 s. 69 (bild 145, Stusnäs Wästergård)"
      ],
      "events": [
        {
          "year": 1687,
          "date": "10 apr 1687",
          "type": "Födelse",
          "title": "Född under stormaktstiden (1687)",
          "placeId": "dragsfjard",
          "place": "Stusnäs Västergård, Dragsfjärd",
          "description": "Födelse- och dödsdatum (10/4 1687 – 25/11 1765) bevarade i Dragsfjärds husförhörslängd 1763–1768 s. 69."
        }
      ]
    },
    {
      "id": "henrik-henriksson-pusula",
      "name": "Henrik Henriksson (Pusula)",
      "shortName": "Henrik (Pusula)",
      "initials": "HH",
      "gender": "M",
      "birthYear": 1805,
      "birthDate": "ca 1805",
      "birthPlace": "Pusula, Nyland, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "margareta-pusulin"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "secondary",
      "summary": "Generation 7 på mormors sida (trolig sekundärkälla via Geni)! Gift med Margareta Mariasdotter Pusulin (1808–1857) och far till bl.a. Henrik Johan Henriksson (1838–1887).",
      "notes": "Källkritik: På vissa Geni-profiler kallas han 'Henrik Henriksson Storm' och på andra 'Karl Henrik Henriksson' — tillnamnet Storm bör kontrolleras direkt i Pusula kyrkbok innan det antas som säkert.",
      "sources": [
        "Geni.com (profil 6000000032973862919, ej verifierad i originalkyrkbok)"
      ],
      "events": []
    },
    {
      "id": "margareta-pusulin",
      "name": "Margareta (Reetta) Mariasdotter Pusulin",
      "shortName": "Margareta Pusulin",
      "initials": "MP",
      "gender": "F",
      "birthYear": 1808,
      "birthDate": "2 juni 1808",
      "birthPlace": "Hirvijoki / Hyrkölä, Pusula, Finland",
      "deathYear": 1857,
      "deathDate": "9 februari 1857",
      "deathPlace": "Öysti, Pusula, Finland",
      "fatherId": null,
      "motherId": "maria-simonsdotter-pusulin",
      "spouses": [
        "henrik-henriksson-pusula"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "secondary",
      "summary": "Generation 7 på mormors sida (trolig sekundärkälla via Geni)! Född 2 juni 1808 i Pusula som dotter till Maria Simonsdotter Pusulin (f. Händell) och avled 9 februari 1857 på Öysti i Pusula.",
      "notes": "Sekundärkälla (Geni); behöver verifieras mot Pusula födelse- och dödbok i SSHY/HisKi.",
      "sources": [
        "Geni.com (profil 6000000032973862919, ej verifierad i originalkyrkbok)"
      ],
      "events": []
    },
    {
      "id": "maria-simonsdotter-pusulin",
      "name": "Maria Simonsdotter Pusulin (f. Händell)",
      "shortName": "Maria Händell (1785)",
      "initials": "MH",
      "gender": "F",
      "birthYear": 1785,
      "birthDate": "1785",
      "birthPlace": "Hirvijoki Knapi, Pusula, Finland",
      "deathYear": 1840,
      "deathDate": "1840",
      "deathPlace": "Pusula, Finland",
      "fatherId": "simon-jacobsson-handell",
      "motherId": "anna-ericsdotter-knapi",
      "spouses": [],
      "branch": "mm",
      "isProbable": true,
      "certainty": "secondary",
      "summary": "Generation 8 på mormors sida (trolig sekundärkälla via Geni & Pusula rippikirja-referenser)! Född 1785 i Pusula (kopplad till rusthållet/torpet Hirvijoki Knapi i Pusula rippikirja 1788–1804) och död 1840; mor till Margareta Pusulin (1808–1857).",
      "notes": "Geni hänvisar till Pusula rippikirja 1788–1793 och 1788–1804 (Hirvijoki Knapi, Händell); originalbild ännu ej personligen kontrollerad.",
      "sources": [
        "Geni.com (profil 6000000032973344619, refererar till Pusula rippikirja 1788–1804)"
      ],
      "events": []
    },
    {
      "id": "simon-jacobsson-handell",
      "name": "Simon Jacobsson Händell (Hirvijoki Knapi, Pusula)",
      "shortName": "Simon Händell",
      "initials": "SH",
      "gender": "M",
      "birthYear": 1755,
      "birthDate": "1750-tal",
      "birthPlace": "Pusula, Nyland, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "anna-ericsdotter-knapi"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "secondary",
      "summary": "Generation 9 på mormors sida (trolig sekundärkälla via Geni)! Kopplad till Hirvijoki Knapi i Pusula socken, gift med Anna Ericsdotter Knapi och far till Maria Simonsdotter Händell/Pusulin (1785–1840).",
      "notes": "Källkritik: Ett ännu osäkrare Geni-spår (profil 6000000132435276869) anger hans föräldrar som Jakob Josephsson Seppä och Walborg — det ledet är ännu för osäkert för att läggas in som nod utan kontroll i Pusula födelsebok.",
      "sources": [
        "Geni.com (profiler 6000000032973344619 & 6000000132435276869, ej verifierade i originalkyrkbok)"
      ],
      "events": []
    },
    {
      "id": "anna-ericsdotter-knapi",
      "name": "Anna Ericsdotter Knapi (Hirvijoki, Pusula)",
      "shortName": "Anna Knapi",
      "initials": "AK",
      "gender": "F",
      "birthYear": 1755,
      "birthDate": "1750-tal",
      "birthPlace": "Hirvijoki Knapi, Pusula, Finland",
      "deathYear": null,
      "deathDate": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "simon-jacobsson-handell"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "secondary",
      "summary": "Generation 9 på mormors sida (trolig sekundärkälla via Geni)! Gift med Simon Jacobsson Händell på Hirvijoki Knapi i Pusula och mor till Maria Simonsdotter Pusulin (1785–1840).",
      "notes": "Sekundärkälla (Geni); behöver verifieras i Pusula kyrkböcker (SSHY/HisKi).",
      "sources": [
        "Geni.com (profil 6000000032973344619, ej verifierad i originalkyrkbok)"
      ],
      "events": []
    },
    {
      "id": "maren-jeppesdatter-kettrup",
      "name": "Maren Jeppesdatter (Kettrup)",
      "shortName": "Maren Jeppesdatter",
      "initials": "MJ",
      "gender": "F",
      "birthYear": 1781,
      "birthDate": "ca 1781",
      "birthPlace": "Øster Kjeldgaard, Kettrup sogn, Thisted amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": "jeppe-iversen-kettrup",
      "motherId": "inger-nielsdatter-kettrup",
      "spouses": [
        "lars-christensen-kettrup"
      ],
      "branch": "mf",
      "summary": "Generation 6 på morfars raka fäderne! Gift med fästebonden Lars Christensen i Kettrup (Vester Han herred, Thisted amt) och mor till Niels Christian Larsen Kjeldgaard (f. 25 dec 1813). Det är troligen efter hennes far Jeppe som sonsonen Jeppe Larsen Nielsen (f. 1847 i Fjerritslev) fick sitt namn!",
      "notes": "Bekräftad både vid sonen Niels Christians konfirmation i Kettrup 1828 och i FT 1834 för Kettrup sogn.",
      "sources": [
        "Rigsarkivet / Link-Lives: FT 1834 Kettrup sogn (https://link-lives.dk/en/#/pa/2-904958/related-people)",
        "Kettrup kyrkbok, konfirmation 1828 (https://link-lives.dk/en/#/pa/14-7127171/related-people)",
        "Rigsarkivet: FT 1787 Kettrup, Øster Kieldgaard (post 9579028)"
      ],
      "events": [
        {
          "date": "1834",
          "year": 1834,
          "type": "Folkräkning",
          "title": "Fästebondehustru i Kettrup (FT 1834)",
          "placeId": "fjerritslev",
          "place": "Kettrup sogn, Thisted amt",
          "description": "Bosatt med maken, fästebonden Lars Christensen (f. ca 1773), och sonen Niels Christian Larsen (f. 25 dec 1813)."
        }
      ]
    },
    {
      "id": "kirsten-nielsdatter-kollerup",
      "name": "Kirsten Nielsdatter (Fjerritslev, Kollerup)",
      "shortName": "Kirsten Nielsdatter",
      "initials": "KN",
      "gender": "F",
      "birthYear": 1775,
      "birthDate": "ca 1775–1780",
      "birthPlace": "Kollerup sogn, Thisted amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "jens-christensen-kollerup"
      ],
      "branch": "mf",
      "summary": "Generation 6 på morfars danska sida! Gift med gårdmannen Jens Christensen i Fjerritslev (Kollerup sogn) och mor till Ane Jensdatter (f. ca 1813–1814). I 1845 års folkräkning bodde både Kirsten och Jens kvar på undantag ('aftægtsfolk') i dotterns och mågen Niels Christian Larsens gårdshushåll i Fjerritslev!",
      "notes": "Åldersuppgiften skiftar något mellan FT 1834 (59 år -> f. ca 1775) och FT 1845 (65 år -> f. ca 1780), vanligt i äldre danska folkräkningar.",
      "sources": [
        "Rigsarkivet / Link-Lives: FT 1834 Fjerritslev, Kollerup sogn (https://link-lives.dk/en/#/pa/2-905353/related-people)",
        "Rigsarkivet / Link-Lives: FT 1845 Fjerritslev husstand 36, Kollerup sogn (https://link-lives.dk/en/#/pa/4-1163765/related-people)"
      ],
      "events": [
        {
          "date": "1834–1845",
          "year": 1845,
          "type": "Folkräkning",
          "title": "Gårdmanshustru & undantagsfolk i Fjerritslev",
          "placeId": "fjerritslev",
          "place": "Fjerritslev, Kollerup sogn",
          "description": "Överlät gården i Fjerritslev till dottern Ane Jensdatter och mågen Niels Christian Larsen, hos vilka hon och maken Jens bodde på undantag 1845."
        }
      ]
    },
    {
      "id": "karen-larsdatter-hals",
      "name": "Karen Larsdatter (Hals Bye)",
      "shortName": "Karen Larsdatter",
      "initials": "KL",
      "gender": "F",
      "birthYear": 1757,
      "birthDate": "ca 1757",
      "birthPlace": "Hals-trakten, Kær herred, Ålborg amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [],
      "branch": "mf",
      "summary": "Generation 7 på morfars danska sida! I 1801 års folkräkning för Hals Bye vid Limfjordens mynning antecknad som 'Jordløs huuskone' (f. ca 1757) med de tre barnen Peder Madsen (1788), Niels Madsen (1796) och din anmoder Ingeborg Madsdatter (3 år, f. ca 1798).",
      "notes": "Makens förnamn var Mads (enligt barnens patronymikon), men han är ej upptagen i hushållet 1801.",
      "sources": [
        "Rigsarkivet / Link-Lives: FT 1801 Hals Bye, Kær herred (https://link-lives.dk/en/#/pa/1-884151/related-people)",
        "Rigsarkivet: FT 1801 Hals bildpost 22820133 (https://cs.rigsarkivet.dk/picture/view-values/9844351?highlight_post_id=22820133)"
      ],
      "events": [
        {
          "date": "1801",
          "year": 1801,
          "type": "Folkräkning",
          "title": "Jordlös huskvinna i Hals Bye (FT 1801)",
          "placeId": "hals",
          "place": "Hals Bye, Ålborg amt",
          "description": "Antecknad i Hals Bye med barnen Peder (13), Niels (5) och Ingeborg Madsdatter (3)."
        }
      ]
    },
    {
      "id": "jeppe-iversen-kettrup",
      "name": "Jeppe Iversen (Øster Kjeldgaard, Kettrup)",
      "shortName": "Jeppe Iversen",
      "initials": "JI",
      "gender": "M",
      "birthYear": 1730,
      "birthDate": "ca 1730",
      "birthPlace": "Kettrup sogn, Vester Han herred, Thisted amt, Danmark",
      "deathYear": 1814,
      "deathDate": "troligen 1801–1814",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "inger-nielsdatter-kettrup"
      ],
      "branch": "mf",
      "summary": "Generation 7 på morfars raka fäderne! Gårdman på gården Øster Kjeldgaard ('Øster Kieldgaard' / 'Østen Kiældgaard') i Kettrup sogn, född ca 1730 (57 år i FT 1787, 71 år i FT 1801) och gift med Inger Nielsdatter (f. ca 1740). Far till Niels Jepsen (1771), Anna Jepsdatter (1773) och din anmoder Maren Jeppesdatter (f. ca 1780) — ursprunget till både släktnamnet Kjeldgaard och namnet Jeppe på morfars fädernelinje! Båda levde 1801 men saknas i Kettrups begravningsbok från 1814, så de avled troligen 1801–1814.",
      "notes": "I FT 1787 för hela Thisted amt är Maren Jepsdatter på Øster Kieldgaard (7 år) den enda Maren Jeppesdatter född ca 1779–1782 — och gårdsnamnet Kjeldgaard bekräftar kopplingen.",
      "sources": [
        "Rigsarkivet: FT 1787 Kettrup sogn, Øster Kieldgaard (post 9579028, soeg.rigsarkivet.dk)",
        "Rigsarkivet / Link-Lives: FT 1787 (0-680205, originalscan s. 176) & FT 1801 Kettrup (1-762532)",
        "Rigsarkivet Arkivalieronline: Kettrup Enesteministerialbog 1682–1814, opslag 70/73 (vigsel 10 nov 1769)"
      ],
      "events": [
        {
          "date": "10 november 1769",
          "year": 1769,
          "type": "Vigsel",
          "title": "Vigsel i Kettrup med Inger Nielsdatter (originalkyrkbok)",
          "placeId": "fjerritslev",
          "place": "Kettrup sogn, Thisted amt",
          "description": "Trolovad 26 september och vigd 10 november 1769 med Inger Nielsdatter (Graver).",
          "artifactId": "art-dk-kettrup-1769"
        },
        {
          "date": "1787",
          "year": 1787,
          "type": "Folkräkning",
          "title": "Gårdman på Øster Kjeldgaard i Kettrup (FT 1787)",
          "placeId": "fjerritslev",
          "place": "Øster Kjeldgaard, Kettrup sogn",
          "description": "57-årig gårdman på Øster Kjeldgaard med hustrun Inger Nielsdatter (47) och dottern Maren Jepsdatter (7).",
          "artifactId": "art-dk-ft1787-kettrup"
        }
      ],
      "photoUrl": "assets/images/dk-ft1787-kettrup-kjeldgaard.jpg",
      "photoFit": "cover"
    },
    {
      "id": "inger-nielsdatter-kettrup",
      "name": "Inger Nielsdatter (Øster Kjeldgaard, Kettrup)",
      "shortName": "Inger Nielsdatter",
      "initials": "IN",
      "gender": "F",
      "birthYear": 1740,
      "birthDate": "döpt 6 november 1740",
      "birthPlace": "Vester Han herred, Thisted amt, Danmark",
      "deathYear": 1814,
      "deathDate": "troligen 1801–1814",
      "deathPlace": "",
      "fatherId": "niels-jepsen-graver",
      "motherId": "maren-poulsdatter-kettrup",
      "spouses": [
        "jeppe-iversen-kettrup"
      ],
      "branch": "mf",
      "summary": "Generation 7 på morfars raka fädernelinje — nu 100 % kyrkboksbevisad i Kettrups originalkyrkbok! Döpt den 6 november 1740 (Dom. 21 p. Trinit.) i Kettrup som dotter till Niels Jepsen Graver och Maren Poulsdatter. Trolovad 26 september och vigd 10 november 1769 i Kettrup med gårdmannen Jeppe Iversen på Øster Kjeldgaard (kallad 'Inger Gravers' vid dottern Annas dop 1772), och mor till Maren Jeppesdatter (f. ca 1780).",
      "notes": "Nu helt bekräftad i Kettrup Enesteministerialbog 1682–1814: dop 6 nov 1740 (opslag 26/73), vigsel 10 nov 1769 (opslag 70/73) och dottern Annas dop 26 feb 1772 (opslag 67/73).",
      "sources": [
        "Rigsarkivet: FT 1787 Kettrup sogn, Øster Kieldgaard (post 9579028, soeg.rigsarkivet.dk)",
        "Rigsarkivet / Link-Lives: FT 1787 (0-680205) & FT 1801 Kettrup (1-762532)",
        "Rigsarkivet Arkivalieronline: Kettrup Enesteministerialbog 1682–1814, opslag 26/73 (dop 6 nov 1740) & 70/73 (vigsel 10 nov 1769)"
      ],
      "events": [
        {
          "date": "10 november 1769",
          "year": 1769,
          "type": "Vigsel",
          "title": "Vigsel i Kettrup med Jeppe Iversen (originalkyrkbok)",
          "placeId": "fjerritslev",
          "place": "Kettrup sogn, Thisted amt",
          "description": "Trolovad 26 september och vigd 10 november 1769 med Jeppe Iversen.",
          "artifactId": "art-dk-kettrup-1769"
        }
      ]
    },
    {
      "id": "jens-jacobsen-bronderslev",
      "name": "Jens Jacobsen (Øster Brønderslev)",
      "shortName": "Jens Jacobsen",
      "initials": "JJ",
      "gender": "M",
      "birthYear": 1774,
      "birthDate": "ca 1774",
      "birthPlace": "Hallund sogn, Dronninglund herred, Hjørring amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "zidsel-marianne-hansdatter"
      ],
      "branch": "mf",
      "summary": "Generation 6 på morfars danska sida! Född ca 1774–1775 i Hallund sogn (bekräftat i FT 1845), husman ('Huusmand, lever af sin Jordlod') i Øster Brønderslev, gift med Zidsel Marianne Hansdatter (d. 1836). Far till bl.a. Jens Christian (1819), Birthe Mette Johanne (1822), din anmoder Marie Jensdatter (f. 16 jun 1826) och Mette Marie (1830). I FT 1845 bodde han som 70-årig änkling på undantag hos sonen Jens Christian och levde ännu 1855 (81 år).",
      "notes": "Bekräftad genom exakt överensstämmande födelsedatum 16 juni 1826 mellan Øster Brønderslevs födelsebok (12-11259984) och Hellevads FT 1901 (9-167626).",
      "sources": [
        "Rigsarkivet / Link-Lives: Øster Brønderslev födelsebok 16 jun 1826 (12-11259984)",
        "Rigsarkivet / Link-Lives: FT 1834 Øster Brønderslev (https://link-lives.dk/en/#/pa/2-151410/related-people)",
        "Rigsarkivet / Link-Lives: FT 1840 & FT 1845 Øster Brønderslev (https://link-lives.dk/en/#/pa/4-178518/related-people)"
      ],
      "events": [
        {
          "date": "1834",
          "year": 1834,
          "type": "Folkräkning",
          "title": "Husman i Øster Brønderslev (FT 1834)",
          "placeId": "hellevad",
          "place": "Øster Brønderslev, Hjørring amt",
          "description": "Huusmand med egen jordlott, gift med Zidsel Marianne Hansdatter; fyra barn i hushållet, bl.a. Marie (f. 16 jun 1826)."
        }
      ],
      "photoUrl": "assets/images/hellevad-kirke.jpg",
      "photoFit": "cover"
    },
    {
      "id": "zidsel-marianne-hansdatter",
      "name": "Zidsel Marianne Hansdatter (Øster Brønderslev)",
      "shortName": "Zidsel Hansdatter",
      "initials": "ZH",
      "gender": "F",
      "birthYear": 1788,
      "birthDate": "döpt 6 juli 1788",
      "birthPlace": "Hollensted, Hallund sogn, Hjørring amt, Danmark",
      "deathYear": 1836,
      "deathDate": "5 juni 1836",
      "deathPlace": "Øster Brønderslev sogn, Hjørring amt, Danmark",
      "fatherId": "hans-jensen-hvilshojgaard",
      "motherId": "birgithe-lausdatter-hvilshojgaard",
      "spouses": [
        "jens-jacobsen-bronderslev"
      ],
      "branch": "mf",
      "summary": "Generation 6 på morfars danska sida — nu 100 % kyrkboksbevisad! Döpt den 6 juli 1788 i Hallund sogn (annex till Øster Brønderslev) som dotter till Hans Jensen och Birthe Larsdatter/Lausdatter i Hollensted (med 'Madame paa Hvilshøjgaard' som fadder!). Gift med husmannen Jens Jacobsen (f. i Hallund), bosatt i Øster Brønderslev och mor till bl.a. Marie Jensdatter (f. 16 juni 1826). Avled 5 juni 1836 vid 48 års ålder.",
      "notes": "Bekräftad via dopnotisen 16 juni 1826 i Øster Brønderslev och FT 1834.",
      "sources": [
        "Rigsarkivet / Link-Lives: Øster Brønderslev födelsebok 16 jun 1826 (12-11259984)",
        "Rigsarkivet / Link-Lives: FT 1834 Øster Brønderslev (https://link-lives.dk/en/#/pa/2-151410/related-people)",
        "Rigsarkivet / Link-Lives: Dödsnotis 5 jun 1836 Øster Brønderslev (11-5464325)",
        "Rigsarkivet Arkivalieronline: Øster Brønderslev–Hallund Enesteministerialbog 1666–1824, opslag 24/301 (dop 6 jul 1788, bild 99990035)"
      ],
      "events": [
        {
          "date": "6 juli 1788",
          "year": 1788,
          "type": "Dop",
          "title": "Döpt i Hallund (fadder från Hvilshøjgaard)",
          "placeId": "hellevad",
          "place": "Hollensted, Hallund sogn",
          "description": "Döpt 6 juli 1788 som dotter till Hans Jensen och Birthe Larsdatter/Lausdatter.",
          "artifactId": "art-dk-hallund-1788"
        },
        {
          "date": "5 juni 1836",
          "year": 1836,
          "type": "Död",
          "title": "Avled i Øster Brønderslev vid 48 års ålder",
          "placeId": "hellevad",
          "place": "Øster Brønderslev, Hjørring amt",
          "description": "Avled 5 juni 1836, begravd 12 juni 1836 i Øster Brønderslev."
        }
      ]
    },
    {
      "id": "jens-jensen-blok",
      "name": "Jens Jensen Blok (Horsens Bye)",
      "shortName": "Jens Jensen Blok",
      "initials": "JB",
      "gender": "M",
      "birthYear": 1765,
      "birthDate": "ca 1765",
      "birthPlace": "Horsens sogn, Kær herred, Ålborg amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": "jens-jensen-horsens-1733",
      "motherId": "birthe-andersdatter-horsens-1733",
      "spouses": [
        "marie-jensdatter-horsens"
      ],
      "branch": "mf",
      "summary": "Generation 7 på morfars danska sida! Husman med jord i Horsens Bye (Kær herred, Ålborg amt), född ca 1765 och gift med Marie Jensdatter (f. ca 1763). Deras 7-åriga dotter Maren Jensdatter i FT 1801 är den enda exakta åldersmatchen (f. 1794) i hela Horsens sogn för din anmoder Maren Anne Jensdatter (vigd 1821 i Horsens vid 27 års ålder, f. i Horsens enl. FT 1845).",
      "notes": "Nu 100 % kyrkboksbevisad via dottern/sondottern Maren Jensdatters dopnotis 22/28 sep 1794 i Horsens (opslag 29/111) samt FT 1787 & FT 1801.",
      "sources": [
        "Rigsarkivet / Link-Lives: FT 1801 Horsens Bye, Kær herred (https://link-lives.dk/en/#/pa/1-897025/related-people)",
        "Rigsarkivet Arkivalieronline: Horsens Enesteministerialbog 1770–1815, opslag 29/111 (22/28 sep 1794)"
      ],
      "events": [
        {
          "date": "1801",
          "year": 1801,
          "type": "Folkräkning",
          "title": "Husman med jord i Horsens Bye (FT 1801)",
          "placeId": "hals",
          "place": "Horsens Bye, Ålborg amt",
          "description": "Bosatt med hustrun Marie Jensdatter (f. ca 1763) och barnen Maren (7 år, f. ca 1794) och Jens (3 år)."
        }
      ]
    },
    {
      "id": "marie-jensdatter-horsens",
      "name": "Marie Jensdatter (Horsens Bye)",
      "shortName": "Marie Jensdatter",
      "initials": "MJ",
      "gender": "F",
      "birthYear": 1763,
      "birthDate": "ca 1763",
      "birthPlace": "Kær herred, Ålborg amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "jens-jensen-blok"
      ],
      "branch": "mf",
      "summary": "Generation 7 på morfars danska sida! Född ca 1763, hustru till husmannen Jens Jensen Blok i Horsens Bye (FT 1801) och mor till Maren (Anne) Jensdatter (f. ca 1794 i Horsens).",
      "notes": "Nu 100 % kyrkboksbevisad via dottern/sondottern Maren Jensdatters dopnotis 22/28 sep 1794 i Horsens (opslag 29/111) samt FT 1787 & FT 1801.",
      "sources": [
        "Rigsarkivet / Link-Lives: FT 1801 Horsens Bye, Kær herred (https://link-lives.dk/en/#/pa/1-897025/related-people)",
        "Rigsarkivet Arkivalieronline: Horsens Enesteministerialbog 1770–1815, opslag 29/111 (22/28 sep 1794)"
      ],
      "events": []
    },
    {
      "id": "johannes-mogensen-grubbe",
      "name": "Johannes Mogensen Grubbe (till Gunderslevholm)",
      "shortName": "Johannes Grubbe",
      "initials": "JG",
      "gender": "M",
      "birthYear": null,
      "birthDate": "nämnd 1327–1345",
      "birthPlace": "Själland, Danmark",
      "deathYear": 1345,
      "deathDate": "1345",
      "deathPlace": "Gunderslevholm, Själland, Danmark",
      "fatherId": null,
      "motherId": null,
      "spouses": [],
      "branch": "fm",
      "photoUrl": "assets/images/grubbe-vapen.jpg",
      "photoFit": "contain",
      "summary": "Generation 23 — själländsk storman och landsdomare på Själland (belagd 1327 och 1333) av uradelsätten Grubbe! Han köpte huvudgården Gunderslevholm (Gunderslevmagle) år 1333 och lät omkring 1335 uppföra en befäst borg på voldstedet vid Susåen. Under inbördesstriderna 1345 mot kung Valdemar Atterdag stormades och raserades Gunderslevholm till grunden — och Johannes Mogensen Grubbe avled kort därefter (på tredjedagen efter striderna). Far till bl.a. Jens Johannesen Grubbe (samt rikshovmästaren Bent Byg Grubbe och biskop Mogens Grubbe).",
      "notes": "Gift med Benedicte (d. före 1340). Väl belagd i Danmarks Adels Aarbog 1895 och Trap Danmark (Gunderslev Sogn).",
      "sources": [
        "Danmarks Adels Aarbog 1895, s. 154–155 (Grubbe)",
        "Trap Danmark (5. udg.), Gunderslev Sogn: https://trap5.lex.dk/sogn/gunderslev-sogn-oester-flakkebjerg-herred/"
      ],
      "artifacts": [
        "art-grubbe-vapen"
      ],
      "events": [
        {
          "date": "1333",
          "year": 1333,
          "type": "Egendom",
          "title": "Landsdomare på Själland & köpet av Gunderslevholm",
          "placeId": "snedinge",
          "place": "Gunderslevholm, Själland",
          "description": "Landsdomare på Själland (1327, 1333); förvärvade Gunderslevholm 1333 och byggde en befäst borg vid Susåen ca 1335."
        },
        {
          "date": "1345",
          "year": 1345,
          "type": "Krig",
          "title": "Gunderslevholm stormas & Johannes Grubbe dör",
          "placeId": "snedinge",
          "place": "Gunderslevholm, Själland",
          "description": "Under oroligheterna 1345 stormades och raserades den nya borgen på Gunderslevholm; Johannes avled på tredjedagen efter kampen."
        }
      ]
    },
    {
      "id": "jens-jensen-horsens-1733",
      "name": "Jens Jensen (Horsens Bye · ca 1733)",
      "shortName": "Jens Jensen (1733)",
      "initials": "JJ",
      "gender": "M",
      "birthYear": 1733,
      "birthDate": "ca 1733",
      "birthPlace": "Horsens sogn, Kær herred, Ålborg amt, Danmark",
      "deathYear": 1800,
      "deathDate": "1787–1801",
      "deathPlace": "Horsens sogn, Ålborg amt, Danmark",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "birthe-andersdatter-horsens-1733"
      ],
      "branch": "mf",
      "summary": "Generation 8 på morfars danska sida! Husman i Horsens Bye (Kær herred, Ålborg amt), 54 år i FT 1787 (f. ca 1733) och gift i första äktenskapet med Birthe (Birgitte) Andersdatter. Avled mellan 1787 och 1801, då änkan Birthe bodde hos sonen Jens Jensen Blok som 'Mandens moder' (FT 1801).",
      "notes": "Nu 100 % kyrkboksbevisad via dottern/sondottern Maren Jensdatters dopnotis 22/28 sep 1794 i Horsens (opslag 29/111) samt FT 1787 & FT 1801.",
      "sources": [
        "Rigsarkivet / Link-Lives: FT 1787 Horsens Bye, s. 71 (https://link-lives.dk/en/#/pa/0-794926/related-people)",
        "Rigsarkivet / Link-Lives: FT 1801 Horsens Bye, s. 116 (https://link-lives.dk/en/#/pa/1-897027)",
        "Rigsarkivet Arkivalieronline: Horsens Enesteministerialbog 1770–1815, opslag 29/111 (22/28 sep 1794)"
      ],
      "events": [
        {
          "date": "1787",
          "year": 1787,
          "type": "Folkräkning",
          "title": "Husman i Horsens Bye (FT 1787)",
          "placeId": "hals",
          "place": "Horsens Bye, Ålborg amt",
          "description": "54-årig husman i Horsens Bye, gift med Birgitte Andersdatter (50)."
        }
      ]
    },
    {
      "id": "birthe-andersdatter-horsens-1733",
      "name": "Birthe (Birgitte) Andersdatter (Horsens Bye)",
      "shortName": "Birthe Andersdatter",
      "initials": "BA",
      "gender": "F",
      "birthYear": 1733,
      "birthDate": "ca 1733–1737",
      "birthPlace": "Horsens-trakten, Kær herred, Ålborg amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "jens-jensen-horsens-1733"
      ],
      "branch": "mf",
      "summary": "Generation 8 på morfars danska sida! Gift med husmannen Jens Jensen (f. ca 1733) i Horsens Bye (FT 1787). I FT 1801 bodde hon som 68-årig änka i sonen Jens Jensen Bloks hushåll i Horsens Bye, uttryckligen antecknad som 'Mandens moder'!",
      "notes": "Nu 100 % kyrkboksbevisad via dottern/sondottern Maren Jensdatters dopnotis 22/28 sep 1794 i Horsens (opslag 29/111) samt FT 1787 & FT 1801.",
      "sources": [
        "Rigsarkivet / Link-Lives: FT 1801 Horsens Bye, s. 116 (https://link-lives.dk/en/#/pa/1-897027)",
        "Rigsarkivet / Link-Lives: FT 1787 Horsens Bye, s. 71 (https://link-lives.dk/en/#/pa/0-794926/related-people)",
        "Rigsarkivet Arkivalieronline: Horsens Enesteministerialbog 1770–1815, opslag 29/111 (22/28 sep 1794)"
      ],
      "events": [
        {
          "date": "1801",
          "year": 1801,
          "type": "Folkräkning",
          "title": "Änka hos sonen Jens Jensen Blok (FT 1801)",
          "placeId": "hals",
          "place": "Horsens Bye, Ålborg amt",
          "description": "68-årig änka, antecknad som 'Mandens moder' i Jens Jensen Bloks hushåll."
        }
      ]
    },
    {
      "id": "hans-jensen-hvilshojgaard",
      "name": "Hans Jensen (Hvilshøjgaard, Øster Brønderslev)",
      "shortName": "Hans Jensen (1757)",
      "initials": "HJ",
      "gender": "M",
      "birthYear": 1757,
      "birthDate": "ca 1757",
      "birthPlace": "Hjørring amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "birgithe-lausdatter-hvilshojgaard"
      ],
      "branch": "mf",
      "summary": "Generation 7 på morfars danska sida! Husman med jord ('Huus med Jord') på Hvilshøjgaards mark i Øster Brønderslev sogn (FT 1801, 44 år), gift med Birgithe Lausdatter (42) och far till 12-åriga Zidsel Hansdatter — enda Zidsel Hansdatter i rätt ålder i hela Hjørring amt, och på exakt samma gård (Hvilshøjgaard) som dotterdottern Marie Jensdatter anger som sin gamla bostad i FT 1901!",
      "notes": "Nu 100 % kyrkboksbevisad via dottern Zidsel Marianes dopnotis den 6 juli 1788 i Hallund (opslag 24/301, med fadder från Hvilshøjgaard) samt FT 1801 på Hvilshøjgaard.",
      "sources": [
        "Rigsarkivet / Link-Lives: FT 1801 Øster Brønderslev, Hvilshøygrd. (https://link-lives.dk/en/#/pa/1-88705/related-people)",
        "Rigsarkivet Arkivalieronline: Øster Brønderslev–Hallund Enesteministerialbog 1666–1824, opslag 24/301 (dop 6 jul 1788)"
      ],
      "events": [
        {
          "date": "1801",
          "year": 1801,
          "type": "Folkräkning",
          "title": "Husman på Hvilshøjgaards mark (FT 1801)",
          "placeId": "hellevad",
          "place": "Hvilshøjgaard, Øster Brønderslev",
          "description": "44-årig husman med jord, hustrun Birgithe Lausdatter (42) och döttrarna Zidsel (12) och Anne (7)."
        }
      ]
    },
    {
      "id": "birgithe-lausdatter-hvilshojgaard",
      "name": "Birgithe Lausdatter (Hvilshøjgaard)",
      "shortName": "Birgithe Lausdatter",
      "initials": "BL",
      "gender": "F",
      "birthYear": 1759,
      "birthDate": "ca 1759",
      "birthPlace": "Hjørring amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "hans-jensen-hvilshojgaard"
      ],
      "branch": "mf",
      "summary": "Generation 7 på morfars danska sida! Född ca 1759 (42 år i FT 1801), gift med husmannen Hans Jensen på Hvilshøjgaard i Øster Brønderslev och mor till Zidsel Marianne Hansdatter (12 år i FT 1801).",
      "notes": "Nu 100 % kyrkboksbevisad via dottern Zidsel Marianes dopnotis den 6 juli 1788 i Hallund (opslag 24/301, med fadder från Hvilshøjgaard) samt FT 1801 på Hvilshøjgaard.",
      "sources": [
        "Rigsarkivet / Link-Lives: FT 1801 Øster Brønderslev, Hvilshøygrd. (https://link-lives.dk/en/#/pa/1-88705/related-people)",
        "Rigsarkivet Arkivalieronline: Øster Brønderslev–Hallund Enesteministerialbog 1666–1824, opslag 24/301 (dop 6 jul 1788)"
      ],
      "events": []
    },
    {
      "id": "mads-nielsen-kierup",
      "name": "Mads Nielsen (Kierup Bye, Tømmerby)",
      "shortName": "Mads Nielsen (1755)",
      "initials": "MN",
      "gender": "M",
      "birthYear": 1755,
      "birthDate": "ca 1754–1756",
      "birthPlace": "Tømmerby sogn, Vester Han herred, Thisted amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "karen-jensdatter-kierup"
      ],
      "branch": "mf",
      "isProbable": false,
      "certainty": "verified",
      "summary": "Bonde i Kierup, Tømmerby sogn (f. ca 1754–1756) — nu 100 % kyrkboksbevisad! Den 25 maj 1781 trolovades och 10 november 1781 vigdes han i Tømmerby med Karen Jensdatter från samma by efter 'kongelig allernaadigst Bevilling' (kunglig dispens från kung Christian VII!) eftersom paret var släkt i 3:e led (sysslingar). Dottern Anne Kirstine Madsdatter döptes 26 februari 1786 i Tømmerby.",
      "notes": "Uppgraderad från trolig till 100 % kyrkboksbevisad via dottern Anne Kirstines dop 26 feb 1786 (opslag 110/322) samt parets vigsel med kunglig dispens 10 nov 1781 (opslag 38/322).",
      "sources": [
        "Rigsarkivet / Link-Lives: FT 1787 Kierup Bye, Tømmerby (https://link-lives.dk/en/#/pa/0-680274/related-people)",
        "Rigsarkivet / Link-Lives: FT 1801 Tømmerby (https://link-lives.dk/en/#/pa/1-745190/related-people)",
        "Rigsarkivet Arkivalieronline: Tømmerby–Lild Enesteministerialbog 1728–1810, opslag 38/322 (trolovning 25 maj / vigsel 10 nov 1781 med kunglig dispens, bild 91413773)",
        "Rigsarkivet Arkivalieronline: Tømmerby–Lild Enesteministerialbog 1728–1810, opslag 110/322 (dottern Anne Kirstines dop 26 feb 1786, bild 91413845)"
      ],
      "events": [
        {
          "date": "10 november 1781",
          "year": 1781,
          "type": "Vigsel",
          "title": "Vigsel i Tømmerby med kunglig dispens (släkt i 3:e led)",
          "placeId": "lild",
          "place": "Kierup, Tømmerby sogn",
          "description": "Trolovade 25 maj och brudvigda 10 november 1781 i Tømmerby med 'kongl. allernaadigst Bevilling' (kunglig dispens för äktenskap mellan släktingar i tredje led).",
          "artifactId": "art-dk-tommerby-1781"
        },
        {
          "date": "1787–1801",
          "year": 1787,
          "type": "Folkräkning",
          "title": "Bonde i Kierup Bye, Tømmerby (FT 1787 & 1801)",
          "placeId": "lild",
          "place": "Kierup Bye, Tømmerby sogn",
          "description": "Gårdsbrukare i Kierup Bye med hustrun Karen Jensdatter och barnen Jens (1781), Anne Kirstine (1785) och Niels (1787)."
        }
      ],
      "photoUrl": "assets/images/dk-tommerby-1781-dispens.jpg",
      "photoFit": "cover"
    },
    {
      "id": "karen-jensdatter-kierup",
      "name": "Karen Jensdatter (Kierup Bye, Tømmerby)",
      "shortName": "Karen Jensdatter",
      "initials": "KJ",
      "gender": "F",
      "birthYear": 1748,
      "birthDate": "ca 1748–1749",
      "birthPlace": "Vester Han herred, Thisted amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "mads-nielsen-kierup"
      ],
      "branch": "mf",
      "isProbable": false,
      "certainty": "verified",
      "summary": "Hustru i Kierup, Tømmerby sogn (f. ca 1748–1749) — nu 100 % kyrkboksbevisad! Vigdes 10 november 1781 i Tømmerby med Mads Nielsen efter särskild kunglig dispens ('kongl. allernaadigst Bevilling') eftersom makarna var släkt i 3:e led (sysslingar). Mor till Anne Kirstine Madsdatter (döpt 26 februari 1786 i Kierup, Tømmerby).",
      "notes": "Uppgraderad från trolig till 100 % kyrkboksbevisad via dottern Anne Kirstines dop 26 feb 1786 (opslag 110/322) samt parets vigsel med kunglig dispens 10 nov 1781 (opslag 38/322).",
      "sources": [
        "Rigsarkivet / Link-Lives: FT 1787 & FT 1801 Tømmerby (https://link-lives.dk/en/#/pa/0-680274/related-people)",
        "Rigsarkivet Arkivalieronline: Tømmerby–Lild Enesteministerialbog 1728–1810, opslag 38/322 (trolovning 25 maj / vigsel 10 nov 1781 med kunglig dispens, bild 91413773)",
        "Rigsarkivet Arkivalieronline: Tømmerby–Lild Enesteministerialbog 1728–1810, opslag 110/322 (dottern Anne Kirstines dop 26 feb 1786, bild 91413845)"
      ],
      "events": [
        {
          "date": "10 november 1781",
          "year": 1781,
          "type": "Vigsel",
          "title": "Vigsel i Tømmerby med kunglig dispens (släkt i 3:e led)",
          "placeId": "lild",
          "place": "Kierup, Tømmerby sogn",
          "description": "Trolovade 25 maj och brudvigda 10 november 1781 i Tømmerby med 'kongl. allernaadigst Bevilling' (kunglig dispens för äktenskap mellan släktingar i tredje led).",
          "artifactId": "art-dk-tommerby-1781"
        }
      ],
      "photoUrl": "assets/images/dk-tommerby-1781-dispens.jpg",
      "photoFit": "cover"
    },
    {
      "id": "niels-jepsen-graver",
      "name": "Niels Jepsen Graver (Kettrup)",
      "shortName": "Niels Jepsen Graver",
      "initials": "NG",
      "gender": "M",
      "birthYear": 1705,
      "birthDate": "ca 1700–1715",
      "birthPlace": "Kettrup sogn, Vester Han herred, Thisted amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "maren-poulsdatter-kettrup"
      ],
      "branch": "mf",
      "photoUrl": "assets/images/dk-kettrup-1740-inger.jpg",
      "photoFit": "cover",
      "summary": "Generation 8 på morfar Alfreds raka fädernelinje — nu 100 % kyrkboksbevisad i Kettrups originalkyrkbok! Nämnd redan 1736 som fadder ('Niels Jepsen i Graven') och fick med hustrun Maren Poulsdatter dottern Inger Nielsdatter (döpt 6 november 1740 i Kettrup, senare kallad 'Inger Gravers' 1772 på gården Øster Kjeldgaard).",
      "notes": "Direkt verifierad i Kettrup Enesteministerialbog (1682–1814), opslag 26/73 (dop 6 nov 1740) samt opslag 21/73 (1736).",
      "sources": [
        "Rigsarkivet Arkivalieronline: Kettrup Enesteministerialbog 1682–1814, opslag 26/73 (dop 6 nov 1740, bild 91417571)",
        "Rigsarkivet Arkivalieronline: Kettrup Enesteministerialbog 1682–1814, opslag 21/73 (1736) & 67/73 (1772, 'Inger Gravers')",
        "Rigsarkivet Arkivalieronline: Kettrup Enesteministerialbog 1682–1814, opslag 43/73 (trolovning 14 okt 1736 / vigsel 22 jan 1737, bild 91417588)"
      ],
      "events": [
        {
          "date": "22 januari 1737",
          "year": 1737,
          "type": "Vigsel",
          "title": "Vigsel i Kettrup (trolovade 14 okt 1736)",
          "placeId": "fjerritslev",
          "place": "Kettrup sogn, Thisted amt",
          "description": "Trolovade Dom. 20 p. Trinit. 1736 (14 okt) och vigda tisdagen efter Dom. 2 p. Epiph. 1737 (22 jan): 'Niels Jepsen og Maren Povelsdaatter af Kiettrup'."
        },
        {
          "date": "6 november 1740",
          "year": 1740,
          "type": "Dop",
          "title": "Dottern Inger döps i Kettrup (originalkyrkbok s. 43)",
          "placeId": "fjerritslev",
          "place": "Kettrup sogn, Thisted amt",
          "description": "Niels Jepsen och Maren Poulsdatter i Kettrup lät döpa dottern Inger Dom. 21 p. Trinit. 1740.",
          "artifactId": "art-dk-kettrup-1740"
        }
      ]
    },
    {
      "id": "maren-poulsdatter-kettrup",
      "name": "Maren Poulsdatter (Kettrup)",
      "shortName": "Maren Poulsdatter",
      "initials": "MP",
      "gender": "F",
      "birthYear": 1710,
      "birthDate": "ca 1705–1718",
      "birthPlace": "Kettrup sogn, Vester Han herred, Thisted amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "niels-jepsen-graver"
      ],
      "branch": "mf",
      "summary": "Generation 8 på morfar Alfreds raka fädernelinje! Gift i Kettrup med Niels Jepsen Graver (troligen tidigare gift med Povel Pedersen, belagd 1736) och mor till Inger Nielsdatter (döpt 6 november 1740 i Kettrup, senare hustru på Øster Kjeldgaard).",
      "notes": "Direkt verifierad i Kettrup Enesteministerialbog (1682–1814), opslag 26/73.",
      "sources": [
        "Rigsarkivet Arkivalieronline: Kettrup Enesteministerialbog 1682–1814, opslag 26/73 (dop 6 nov 1740, bild 91417571)",
        "Rigsarkivet Arkivalieronline: Kettrup Enesteministerialbog 1682–1814, opslag 43/73 (trolovning 14 okt 1736 / vigsel 22 jan 1737, bild 91417588)"
      ],
      "events": [
        {
          "date": "22 januari 1737",
          "year": 1737,
          "type": "Vigsel",
          "title": "Vigsel i Kettrup (trolovade 14 okt 1736)",
          "placeId": "fjerritslev",
          "place": "Kettrup sogn, Thisted amt",
          "description": "Trolovade Dom. 20 p. Trinit. 1736 (14 okt) och vigda tisdagen efter Dom. 2 p. Epiph. 1737 (22 jan): 'Niels Jepsen og Maren Povelsdaatter af Kiettrup'."
        }
      ]
    },
    {
      "id": "petter-johansson-brygge",
      "name": "Swen Petter Johansson Brygge (Hammarsmedsmästare · Björkboda Bruk)",
      "shortName": "Swen Petter Brygge",
      "initials": "PB",
      "gender": "M",
      "birthYear": 1715,
      "birthDate": "ca 1711–1715",
      "birthPlace": "Kimitoön / Finland",
      "deathYear": 1767,
      "deathDate": "16 feb eller 19 maj 1767",
      "deathPlace": "Björkboda Bruk, Dragsfjärd, Finland",
      "fatherId": null,
      "motherId": "carin-larsdotter-brygge",
      "spouses": [
        "stina-olofsdotter-brygge"
      ],
      "branch": "mm",
      "photoUrl": "assets/images/fi-brygge-1741-vigsel.jpg",
      "photoFit": "cover",
      "summary": "Hammarsmedsmästare vid Björkboda järnbruk på Kimitoön (grundat 1732) — ett högstatusyrke bland 1700-talets brukssmeder! Vigdes 24 juni 1741 i Dragsfjärd som 'Hamarsmeds Mäster Swen Petter Johansson' med Anna (Stina) Olofsdotter Stråhle. I husförhörslängden för 'Biörckboda Hammar' (1746–1768) bodde han med hustrun, sju barn (bl.a. dottern Elisabet/Lisa f. 23 dec 1743), sin bror Johan Brygge (f. 1718) och deras mor Carin Larsdotter (f. 1700, d. 1771). Avled 1767 av bröstvärk och styng.",
      "notes": "Ärlig källnotis om 1767: Dragsfjärds dödbok (JK626 Kuva 156) uppger att han dog 16 februari (begr. 22 feb) 1767 av bröstvärk och styng, 56 år gammal (→ f. ca 1711), medan husförhörslängden 1746–1768 (JK623 Kuva 166) skriver födelseår 1715 och dödsdatum 19 maj 1767 (med sista nattvard 5 april). Båda originalböckerna är redovisade.",
      "sources": [
        "SSHY: Dragsfjärd Syntyneet 1730–1782 (JK626), Kuva 29 (dop 23/26 dec 1743, Biörkboda Bruk)",
        "SSHY: Kimito Lastenkirja 1700–1760 (JK620–621), Kuva 355 (Biörkboda Bruk: Mäst. Pär Johanss. Brygge)",
        "SSHY: Dragsfjärd Vihityt 1730–1782 (JK626), Kuva 94 (vigsel 24 jun 1741: Swen Petter Johansson & Anna Olofsdotter Stråhle)",
        "SSHY: Dragsfjärd Rippikirja 1746–1768 (JK623), Kuva 166 (Biörckboda Hammar: Mäst. Sven Pär Brygg, f. 1715, bror Johan, mor Carin Larsdr)",
        "SSHY: Dragsfjärd Kuolleet 1730–1782 (JK626), Kuva 156 (feb 1767: Hamarsmeden Petter Brygge, 56 år, bröstvärk och styng)"
      ],
      "events": [
        {
          "date": "24 juni 1741",
          "year": 1741,
          "type": "Vigsel",
          "title": "Vigsel i Dragsfjärd med Anna Olofsdotter Stråhle",
          "placeId": "dragsfjard",
          "place": "Björkboda Bruk, Dragsfjärd",
          "description": "'Junii d: 24 [1741]. Sammanwigdes Hamarsmeds Mäster Swen Petter Johansson med Pigan Anna Olofsdotter Stråhle.'",
          "artifactId": "art-fi-brygge-1741"
        },
        {
          "date": "23 december 1743",
          "year": 1743,
          "type": "Yrke",
          "title": "Hammarsmedsmästare på Björkboda Bruk (dottern Elisabets dop)",
          "placeId": "dragsfjard",
          "place": "Björkboda Bruk, Dragsfjärd",
          "description": "Verksam som hammarsmedsmästare på Björkboda järnbruk; dottern Elisabet (Lisa) föddes 23 dec och döptes 26 dec 1743 med byggmästare och smedsgesäller som vittnen.",
          "artifactId": "art-fi-bjorkboda-1743"
        },
        {
          "date": "1767",
          "year": 1767,
          "type": "Död",
          "title": "Avlider på Björkboda Bruk i bröstvärk och styng",
          "placeId": "dragsfjard",
          "place": "Björkboda Bruk, Dragsfjärd",
          "description": "Död 16 februari (begr. 22 feb) 1767, 56 år, enligt dödboken — respektive 19 maj 1767 (f. 1715) enligt husförhörslängden."
        }
      ]
    },
    {
      "id": "stina-olofsdotter-brygge",
      "name": "Anna Christina (Stina) Olofsdotter Stråhle (Björkboda Bruk)",
      "shortName": "Anna (Stina) Stråhle",
      "initials": "AS",
      "gender": "F",
      "birthYear": 1720,
      "birthDate": "1720",
      "birthPlace": "Kimitoön / Finland",
      "deathYear": 1803,
      "deathDate": "4 februari 1803",
      "deathPlace": "Björkboda Bruk, Dragsfjärd, Finland",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "petter-johansson-brygge"
      ],
      "branch": "mm",
      "summary": "Hette som ogift Anna Olofsdotter Stråhle (även skriven Stina Olofsdotter vid dottern Elisabets dop 1743 — hennes syster Lisa Olofsdotter Stråhle var fadder och systern Susanna Olofsdotter Stråhle gifte sig på samma bruk 1739!). Vigdes 24 juni 1741 i Dragsfjärd med hammarsmedsmästare Swen Petter Johansson Brygge och bodde som änka på äldre dar hos sonen mästersven Olof Brygge på Björkboda Bruk. Avled 4 februari 1803 som 'Hammarsmeds Enkan kyrkofattiga Anna Brygge', 83 år gammal.",
      "notes": "Födelseår 1720 i husförhörslängderna (JK623 Kuva 166 & JK624 Kuva 96) stämmer exakt med dödsåldern 83 år den 4 feb 1803 (JK626 Kuva 190).",
      "sources": [
        "SSHY: Dragsfjärd Syntyneet 1730–1782 (JK626), Kuva 29 (dop 23/26 dec 1743)",
        "SSHY: Dragsfjärd Vihityt 1730–1782 (JK626), Kuva 94 (vigsel 24 jun 1741: Anna Olofsdotter Stråhle)",
        "SSHY: Dragsfjärd Rippikirja 1746–1768 (JK623), Kuva 166 & 1791–1801 (JK624), Kuva 96",
        "SSHY: Dragsfjärd Kuolleet 1783–1819 (JK626), Kuva 190 (nr 5: död 4 feb, begr. 13 feb 1803, 83 år)"
      ],
      "events": [
        {
          "date": "24 juni 1741",
          "year": 1741,
          "type": "Vigsel",
          "title": "Vigsel med hammarsmedsmästare Swen Petter Brygge",
          "placeId": "dragsfjard",
          "place": "Björkboda Bruk, Dragsfjärd",
          "description": "Vigdes 24 juni 1741 i Dragsfjärd under flicknamnet Anna Olofsdotter Stråhle.",
          "artifactId": "art-fi-brygge-1741"
        },
        {
          "date": "4 februari 1803",
          "year": 1803,
          "type": "Död",
          "title": "Avlider på Björkboda Bruk, 83 år gammal",
          "placeId": "dragsfjard",
          "place": "Björkboda Bruk, Dragsfjärd",
          "description": "'N:o 5. Björkboda | Död: 4. Beg: 13 [feb 1803]. Hammarsmeds Enkan kyrkofattiga Anna Brygge af ålderdom. Ålder: 83.'"
        }
      ],
      "photoUrl": "assets/images/fi-brygge-1741-vigsel.jpg",
      "photoFit": "cover"
    },
    {
      "id": "eric-andersson-olmos",
      "name": "Eric Andersson (Öfver Ölmos, Dragsfjärd)",
      "shortName": "Eric Andersson",
      "initials": "EA",
      "gender": "M",
      "birthYear": 1730,
      "birthDate": "1730-tal",
      "birthPlace": "Öfver Ölmos, Dragsfjärd, Finland",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "anna-mattsdotter-olmos"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "probable",
      "photoUrl": "assets/images/fi-olmos-1761-gretha.jpg",
      "photoFit": "cover",
      "summary": "Bonde på Öfver Ölmos i Dragsfjärd på Kimitoön (100 % belagd i Dragsfjärds kyrkböcker 1746–1768 och dopboken 1761; märkt trolig i trädet enbart eftersom Väinis dop 1900 i Västanfjärd ännu ej kunnat kontrolleras). Gift med Anna Mattsdotter och far till Margreta/Gretha Ericsdotter (f. 30 juli 1761 på Öfver Ölmos, gift 1782 till Stusnäs Västergård).",
      "notes": "Direkt verifierad i Dragsfjärd Syntyneet 1761 (Kuva 68) och Rippikirja 1746–1768 (Kuva 56, Öfver Ölmos).",
      "sources": [
        "SSHY: Dragsfjärd Syntyneet 1730–1782 (JK626), Kuva 68 (dop 30 jul / 2 aug 1761)",
        "SSHY: Dragsfjärd Rippikirja 1746–1768 (JK623), Kuva 56 (Öfver Ölmos)"
      ],
      "events": [
        {
          "date": "30 juli 1761",
          "year": 1761,
          "type": "Dop",
          "title": "Dottern Gretha/Margreta föds på Öfver Ölmos",
          "placeId": "dragsfjard",
          "place": "Öfver Ölmos, Dragsfjärd",
          "description": "Bonden Eric Andersson och hustrun Anna Mattsdotter på Öfver Ölmos fick dottern Margreta/Gretha 30 juli 1761 (döpt 2 aug).",
          "artifactId": "art-fi-olmos-1761"
        }
      ]
    },
    {
      "id": "anna-mattsdotter-olmos",
      "name": "Anna Mattsdotter (Öfver Ölmos, Dragsfjärd)",
      "shortName": "Anna Mattsdotter",
      "initials": "AM",
      "gender": "F",
      "birthYear": 1732,
      "birthDate": "1730-tal",
      "birthPlace": "Dragsfjärd, Kimitoön, Finland",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "eric-andersson-olmos"
      ],
      "branch": "mm",
      "isProbable": true,
      "certainty": "probable",
      "summary": "Bondhustru på Öfver Ölmos i Dragsfjärd (kyrkboksbelagd 1761; märkt trolig i trädet tills Väinis dop 1900 kontrollerats). Gift med bonden Eric Andersson och mor till Gretha (Margreta) Ericsdotter (f. 30 juli 1761).",
      "notes": "Verifierad i Dragsfjärd Syntyneet 1761 (Kuva 68) och Rippikirja 1746–1768 (Kuva 56).",
      "sources": [
        "SSHY: Dragsfjärd Syntyneet 1730–1782 (JK626), Kuva 68 (30 jul 1761)"
      ],
      "events": []
    },
    {
      "id": "anders-ersson-galtarby",
      "name": "Anders Ersson (Galtarby Nästgård, Västanfjärd)",
      "shortName": "Anders Ersson",
      "initials": "AE",
      "gender": "M",
      "birthYear": 1713,
      "birthDate": "1713",
      "birthPlace": "Galtarby, Västanfjärd, Kimitoön, Finland",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "brita-andersdotter-galtarby"
      ],
      "branch": "mm",
      "photoUrl": "assets/images/vastanfjard-kyrka.jpg",
      "photoFit": "cover",
      "summary": "Bonde på Galtarby Nästgård i Västanfjärd (född 1713 enligt Västanfjärd Rippikirja 1755–1764, Kuva 39) — gården i exakt samma by Galtarby där hans ättlingar i familjen Henriksson skulle verka 200 år senare! Gift med Brita Andersdotter (f. 1711) och far till Lisa Andersdotter (vigd 1754 i Kimito med Johan Gabrielsson från Öfver Ölmås).",
      "notes": "Direkt verifierad i Västanfjärd Rippikirja 1736–1749 (Kuva 5) och 1755–1764 (Kuva 39, Galtarby Nästgård).",
      "sources": [
        "SSHY: Västanfjärd Rippikirja 1736–1749 (JK631), Kuva 5 (Galtarby Nästgård)",
        "SSHY: Västanfjärd Rippikirja 1755–1764 (JK631), Kuva 39 (Galtarby Nästgård)"
      ],
      "events": [
        {
          "date": "1736–1764",
          "year": 1755,
          "type": "Kyrkbok",
          "title": "Bonde på Galtarby Nästgård (Västanfjärd HFL)",
          "placeId": "vastanfjard",
          "place": "Galtarby Nästgård, Västanfjärd",
          "description": "Antecknad som bonde (f. 1713) med hustrun Brita Andersdotter (f. 1711) och dottern Lisa Andersdotter."
        }
      ]
    },
    {
      "id": "brita-andersdotter-galtarby",
      "name": "Brita Andersdotter (Galtarby Nästgård, Västanfjärd)",
      "shortName": "Brita Andersdotter",
      "initials": "BA",
      "gender": "F",
      "birthYear": 1711,
      "birthDate": "1711",
      "birthPlace": "Kimitoön, Åboland, Finland",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "anders-ersson-galtarby"
      ],
      "branch": "mm",
      "summary": "Bondhustru på Galtarby Nästgård i Västanfjärd (född 1711 enligt Västanfjärds kommunionbok 1755–1764, Kuva 39). Gift med bonden Anders Ersson (f. 1713) och mor till Lisa Andersdotter.",
      "notes": "Direkt verifierad i Västanfjärd Rippikirja 1736–1749 (Kuva 5) och 1755–1764 (Kuva 39).",
      "sources": [
        "SSHY: Västanfjärd Rippikirja 1755–1764 (JK631), Kuva 39 (Galtarby Nästgård)"
      ],
      "events": []
    },
    {
      "id": "hans-mattsson-magsholm",
      "name": "Hans Mattsson (Torpare · Mågsholm, Västanfjärd)",
      "shortName": "Hans Mattsson",
      "initials": "HM",
      "gender": "M",
      "birthYear": 1743,
      "birthDate": "1743",
      "birthPlace": "Västanfjärd / Kimitoön, Finland",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "maria-eriksdotter-magsholm"
      ],
      "branch": "mm",
      "photoUrl": "assets/images/fi-magsholm-1774-lisa.jpg",
      "photoFit": "cover",
      "summary": "Torpare på Pörtsnäs Mågsholm i Västanfjärd (född 1743 enligt Västanfjärd Rippikirja 1780–1791, Kuva 42). Gift med Maria Eriksdotter (f. 1742) och far till Elisabet (Lisa) Hansdotter (f. 6 oktober 1774 på Mågsholm, som gifte ut sig till ön Bolax i Hitis ytterskärgård).",
      "notes": "Direkt verifierad i Kimito/Västanfjärd Syntyneet 1774 (JK610, Kuva 138) och Västanfjärd Rippikirja 1780–1791 (Kuva 42).",
      "sources": [
        "SSHY: Kimito/Västanfjärd Syntyneet 1767–1779 (JK610), Kuva 138 (dop 6/9 okt 1774, Mågsholm)",
        "SSHY: Västanfjärd Rippikirja 1780–1791 (JK631), Kuva 42 (Pörtsnäs Mågsholm)"
      ],
      "events": [
        {
          "date": "6 oktober 1774",
          "year": 1774,
          "type": "Dop",
          "title": "Dottern Lisa föds på Mågsholm i Västanfjärd",
          "placeId": "vastanfjard",
          "place": "Mågsholm, Västanfjärd",
          "description": "Torparen Hans Mattsson och hustrun Maria Eriksdotter på Mågsholm fick dottern Lisa den 6 okt 1774 (döpt 9 okt).",
          "artifactId": "art-fi-magsholm-1774"
        }
      ]
    },
    {
      "id": "maria-eriksdotter-magsholm",
      "name": "Maria Eriksdotter (Mågsholm, Västanfjärd)",
      "shortName": "Maria Eriksdotter",
      "initials": "ME",
      "gender": "F",
      "birthYear": 1742,
      "birthDate": "1742",
      "birthPlace": "Västanfjärd / Kimitoön, Finland",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "hans-mattsson-magsholm"
      ],
      "branch": "mm",
      "summary": "Torparhustru på Pörtsnäs Mågsholm i Västanfjärd (född 1742 enligt Västanfjärd Rippikirja 1780–1791, Kuva 42). Gift med torparen Hans Mattsson (f. 1743) och mor till Elisabet (Lisa) Hansdotter (f. 6 oktober 1774 på Mågsholm).",
      "notes": "Verifierad i Kimito/Västanfjärd Syntyneet 1774 (Kuva 138) och Västanfjärd Rippikirja 1780–1791 (Kuva 42).",
      "sources": [
        "SSHY: Kimito/Västanfjärd Syntyneet 1767–1779 (JK610), Kuva 138 (6 okt 1774)"
      ],
      "events": []
    },
    {
      "id": "soren-christian-jensen-soe",
      "name": "Søren Christian Jensen Søe (Hillerslev, Thy)",
      "shortName": "Søren Jensen Søe",
      "initials": "SS",
      "gender": "M",
      "birthYear": 1786,
      "birthDate": "ca 1786–1787",
      "birthPlace": "Hillerslev-trakten, Thisted amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "kirsten-marie-larsdatter-hillerslev"
      ],
      "branch": "mf",
      "photoUrl": "assets/images/dk-hillerslev-1814-jens.jpg",
      "photoFit": "cover",
      "summary": "Generation 7 på morfar Alfreds sida — nyupptäckt direkt i Hillerslevs originalkyrkbok! Gift 5 juni 1814 i Hillerslev kirke som 28-årig tjänstekarl i Kjelstrup med Kirsten Marie Larsdatter (21 år), blev husman i Hillerslev där sonen Jens Christian Sørensen föddes 30 september 1814, och flyttade senare med familjen till Østerild (1825) och Skinnerup (1833–1840) i Thy.",
      "notes": "Verifierad i Hillerslev Kontraministerialbog (vigsel 5 juni 1814, opslag 1/23; sonen Jens Christians dop 30 sep 1814 / 1 jan 1815, opslag 6/52) samt Rigsarkivet FT 1834 & Link-Lives (3.0-1572241).",
      "sources": [
        "Rigsarkivet Arkivalieronline: Hillerslev Sogn Viede 1814–1832, opslag 1/23, nr 2 (vigsel 5 jun 1814, bild 75975305)",
        "Rigsarkivet Arkivalieronline: Hillerslev Sogn Fødte Mænd 1814–1832, opslag 6/52, nr 8 (dop 30 sep 1814, bild 75975243)",
        "Rigsarkivet FT 1834 & Link-Lives (ID 3.0-1572241)"
      ],
      "events": [
        {
          "date": "5 juni 1814",
          "year": 1814,
          "type": "Vigsel",
          "title": "Vigsel i Hillerslev kirke med Kirsten Marie Larsdatter",
          "placeId": "lild",
          "place": "Hillerslev sogn, Thisted amt",
          "description": "Tjenestekarl Søren Christian Jensen Söe i Kjelstrup (28 år) vigdes 5 juni 1814 i Hillerslev kirke med Tjenestepige Kirsten Marie Larsdatter (21 år). Förlovare: Jeppe Jensen och husman Christian Söe i Kjelstrup."
        },
        {
          "date": "30 september 1814",
          "year": 1814,
          "type": "Dop",
          "title": "Sonen Jens Christian föds i Hillerslev",
          "placeId": "lild",
          "place": "Hillerslev sogn, Thisted amt",
          "description": "Hemdöpt 30 september 1814 och kyrkdöpt 1 januari 1815 i Hillerslev som son till 'Huusmand Søren Jensen Söe og Hstr. Kirsten Marie Larsdatter i Hillerslef'.",
          "artifactId": "art-dk-hillerslev-1814"
        }
      ]
    },
    {
      "id": "kirsten-marie-larsdatter-hillerslev",
      "name": "Kirsten Marie Larsdatter (Hillerslev, Thy)",
      "shortName": "Kirsten Marie Larsdatter",
      "initials": "KL",
      "gender": "F",
      "birthYear": 1793,
      "birthDate": "ca 1793",
      "birthPlace": "Hillerslev-trakten, Thisted amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "soren-christian-jensen-soe"
      ],
      "branch": "mf",
      "summary": "Generation 7 på morfar Alfreds sida! Tjänestepiga i Kjelstrup (21 år vid vigseln 5 juni 1814 i Hillerslev kirke med Søren Christian Jensen Søe) och mor till smeden Jens Christian Sørensen (f. 30 september 1814 i Hillerslev). Följde maken vidare till Østerild (1825) och Skinnerup i Thy.",
      "notes": "Verifierad i Hillerslev Kontraministerialbog (vigsel 5 juni 1814, opslag 1/23; sonens dop 30 sep 1814, opslag 6/52).",
      "sources": [
        "Rigsarkivet Arkivalieronline: Hillerslev Sogn Viede 1814–1832, opslag 1/23, nr 2 (5 jun 1814, bild 75975305)",
        "Rigsarkivet Arkivalieronline: Hillerslev Sogn Fødte Mænd 1814–1832, opslag 6/52, nr 8 (30 sep 1814, bild 75975243)"
      ],
      "events": [
        {
          "date": "5 juni 1814",
          "year": 1814,
          "type": "Vigsel",
          "title": "Vigsel i Hillerslev kirke med Søren Christian Jensen Søe",
          "placeId": "lild",
          "place": "Hillerslev sogn, Thisted amt",
          "description": "Vigdes 5 juni 1814 i Hillerslev kirke (21 år gammal, tjänestepiga i Kjelstrup)."
        }
      ]
    },
    {
      "id": "peder-madsen-langvad",
      "name": "Peder Madsen (Langvad, Tømmerby)",
      "shortName": "Peder Madsen",
      "initials": "PM",
      "gender": "M",
      "birthYear": 1738,
      "birthDate": "ca 1737–1738",
      "birthPlace": "Tømmerby-trakten, Vester Han herred, Thisted amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "elisabeth-madsdatter-langvad"
      ],
      "branch": "mf",
      "photoUrl": "assets/images/dk-tommerby-1791-mads.jpg",
      "photoFit": "cover",
      "summary": "Generation 8 på morfar Alfreds sida! Bonde i byn Langvad, Tømmerby sogn i Vester Han herred (belagd i både FT 1787 och FT 1801) och gift med Elisabeth Madsdatter. I Tømmerby kyrkbok 13 juni 1791 döptes deras son Mads Pedersen (Langvad/Frandsen), och 9 juni 1786 dottern Malene.",
      "notes": "Verifierad i Tømmerby og Lild Sogne Enesteministerialbog (1728–1810), opslag 115/322 (dop 13 jun 1791) samt FT 1787 & FT 1801 för Langvad Bye, Tømmerby.",
      "sources": [
        "Rigsarkivet Arkivalieronline: Tømmerby–Lild Enesteministerialbog 1728–1810, opslag 115/322 (dop 13 jun 1791, bild 91413850)",
        "Rigsarkivet FT 1787 & FT 1801: Langvad Bye, Tømmerby sogn, Thisted amt"
      ],
      "events": [
        {
          "date": "13 juni 1791",
          "year": 1791,
          "type": "Dop",
          "title": "Sonen Mads döps i Tømmerby (Langvad)",
          "placeId": "lild",
          "place": "Langvad, Tømmerby sogn",
          "description": "'Peder Mads. og H: Elisabeth Madsd. i Langvad 1 Søn: Mads' (13 juni 1791). Bland faddrarna fanns mostern Maren Madsdatter i Tømmerby.",
          "artifactId": "art-dk-tommerby-1791"
        }
      ]
    },
    {
      "id": "elisabeth-madsdatter-langvad",
      "name": "Elisabeth Madsdatter (Langvad, Tømmerby)",
      "shortName": "Elisabeth Madsdatter",
      "initials": "EM",
      "gender": "F",
      "birthYear": 1754,
      "birthDate": "ca 1754",
      "birthPlace": "Tømmerby-trakten, Vester Han herred, Thisted amt, Danmark",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "peder-madsen-langvad"
      ],
      "branch": "mf",
      "summary": "Generation 8 på morfar Alfreds sida! Hustru till Peder Madsen i Langvad, Tømmerby sogn (belagd i FT 1787 och FT 1801) och mor till Mads Pedersen Langvad/Frandsen (döpt 13 juni 1791). Hennes syster Maren Madsdatter i Tømmerby stod fadder vid dopet 1791 — vilket löser gåtan varför sonen Mads 1801 bodde hos Maren som 'Konens brodersøn'!",
      "notes": "Verifierad i Tømmerby og Lild Sogne Enesteministerialbog (1728–1810), opslag 115/322 (dop 13 jun 1791) och opslag 110/322 (dottern Malene 9 jun 1786).",
      "sources": [
        "Rigsarkivet Arkivalieronline: Tømmerby–Lild Enesteministerialbog 1728–1810, opslag 115/322 (dop 13 jun 1791, bild 91413850)",
        "Rigsarkivet FT 1787 & FT 1801: Langvad Bye, Tømmerby sogn"
      ],
      "events": []
    },
    {
      "id": "peder-pedersen-gaj",
      "name": "Peder Pedersen Gaj (Vesterø, Læsø)",
      "shortName": "Peder Pedersen Gaj",
      "initials": "PG",
      "gender": "M",
      "birthYear": 1695,
      "birthDate": "ca 1690–1702",
      "birthPlace": "Vesterø sogn, ön Læsø, Danmark",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "karen-larsdatter-gaj"
      ],
      "branch": "mf",
      "photoUrl": "assets/images/dk-laeso-1726-anne-gaj.jpg",
      "photoFit": "cover",
      "summary": "Generation 10 på ön Læsø i Kattegatt! Tillhörde den gamla Læsø-släkten Gaj i Vesterø sogn (med släktingarna Ole Gaj och Anders Gaj som faddrar) och var gift med Karen Larsdatter. Den 22 september 1726 (Dom. 14 p. Trinit.) döptes deras dotter Anne Peitersdatter Gaj i Vesterø kyrka!",
      "notes": "Direkt verifierad i Vesterø Sogn Enesteministerialbog (1646–1813), opslag 237/372 (bild 90435127).",
      "sources": [
        "Rigsarkivet Arkivalieronline: Vesterø Sogn (Læsø) Enesteministerialbog 1646–1813, opslag 237/372 (dop 22 sep 1726, bild 90435127)"
      ],
      "events": [
        {
          "date": "22 september 1726",
          "year": 1726,
          "type": "Dop",
          "title": "Dottern Anne döps i Vesterø på Læsø",
          "placeId": "laeso",
          "place": "Vesterø sogn, ön Læsø",
          "description": "'Dom: 14 post Trinit. [22 sep 1726]: Döbt Peder Pedersen Gaijs og Karen Larsd. Datter Anne.' Faddrar bl.a. Ole Gajs qvinde och Anders Gaj.",
          "artifactId": "art-dk-laeso-1726"
        }
      ]
    },
    {
      "id": "karen-larsdatter-gaj",
      "name": "Karen Larsdatter (Gaj · Vesterø, Læsø)",
      "shortName": "Karen Larsdatter",
      "initials": "KG",
      "gender": "F",
      "birthYear": 1698,
      "birthDate": "ca 1692–1705",
      "birthPlace": "Vesterø sogn, ön Læsø, Danmark",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "peder-pedersen-gaj"
      ],
      "branch": "mf",
      "summary": "Generation 10 på ön Læsø! Gift med Peder Pedersen Gaj i Vesterø sogn och mor till Anne Peitersdatter Gaj (döpt 22 september 1726 i Vesterø, gift 1751 med Hans Svendsen Drage).",
      "notes": "Direkt verifierad i Vesterø Sogn Enesteministerialbog (1646–1813), opslag 237/372 (bild 90435127).",
      "sources": [
        "Rigsarkivet Arkivalieronline: Vesterø Sogn (Læsø) Enesteministerialbog 1646–1813, opslag 237/372 (dop 22 sep 1726, bild 90435127)"
      ],
      "events": []
    },
    {
      "id": "carin-larsdotter-brygge",
      "name": "Carin Larsdotter (Björkboda Bruk)",
      "shortName": "Carin Larsdotter",
      "initials": "CL",
      "gender": "F",
      "birthYear": 1700,
      "birthDate": "1700",
      "birthPlace": "Finland / Sverige",
      "deathYear": 1771,
      "deathDate": "29 november 1771",
      "deathPlace": "Björkboda Bruk, Dragsfjärd, Finland",
      "fatherId": null,
      "motherId": null,
      "spouses": [],
      "branch": "mm",
      "photoUrl": "assets/images/fi-brygge-1746-hfl.jpg",
      "photoFit": "cover",
      "summary": "Generation 10 på mormor Eiras sida — stammoder till smedssläkten Brygge vid Björkboda järnbruk! I Dragsfjärds husförhörslängd 1746–1768 för 'Biörckboda Hammar' står hon inskriven som 'Mod: Carin Larsdr, f. 1700' tillsammans med sina söner hammarsmedsmästare Swen Petter Johansson Brygge (f. ca 1711–1715) och Johan Brygge (f. 1718). Hon avled som änka på Björkboda Bruk den 29 november 1771, 71 år gammal ('af ålderdom').",
      "notes": "Hennes makes förnamn var Johan (utifrån sönernas patronymikon Johansson), men han har ännu inte hittats i Dragsfjärds böcker före 1741. Verifierad i Dragsfjärd Rippikirja 1746–1768 (JK623, Kuva 166) & Kuolleet 1771 (JK626, Kuva 158).",
      "sources": [
        "SSHY: Dragsfjärd Rippikirja 1746–1768 (JK623), Kuva 166 (Biörckboda Hammar: Mod: Carin Larsdr 1700, d. 29/11 1771)",
        "SSHY: Dragsfjärd Kuolleet 1730–1782 (JK626), Kuva 158 (1 dec 1771: Biörkboda Enkan Carin Larsdr 71 åhr, död d 29 Nov)"
      ],
      "events": [
        {
          "date": "29 november 1771",
          "year": 1771,
          "type": "Död",
          "title": "Avlider på Björkboda Bruk, 71 år gammal",
          "placeId": "dragsfjard",
          "place": "Björkboda Bruk, Dragsfjärd",
          "description": "'Dec: 1. Biörkboda Enkan Carin Larsdr 71 åhr, död d 29 Nov: af ålderd.' (matchar exakt födelseåret 1700 i husförhörslängden).",
          "artifactId": "art-fi-brygge-1746-hfl"
        }
      ]
    },
    {
      "id": "anders-hindsson-venoxa",
      "name": "Anders Hindsson (Vänoxa Mellangård, Hitis)",
      "shortName": "Anders Hindsson",
      "initials": "AH",
      "gender": "M",
      "birthYear": 1769,
      "birthDate": "3 december 1769",
      "birthPlace": "Vänoxa, Hitis, Åbolands skärgård, Finland",
      "deathYear": null,
      "deathDate": "",
      "deathPlace": "",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "anna-svensdotter-venoxa"
      ],
      "branch": "mm",
      "photoUrl": "assets/images/fi-venoxa-1809-anna.jpg",
      "photoFit": "cover",
      "summary": "Generation 8 på mormor Eiras sida — 100 % kyrkboksbevisat fynd på skärgårdsön Vänoxa i Hitis! Bonde på Vänoxa Mellangård (född 3 december 1769 på Vänoxa) och i sitt första äktenskap gift med Anna Svensdotter; deras dotter Anna Andersdotter föddes där 12 maj 1809 (och flyttade 1831 till Tynglax Westergård i Dragsfjärd). Anmärkningsvärt nog är Vänoxa Mellangård exakt samma gård där mormors andra skärgårdslinje (Eva Laxell, f. 1839) möts trettio år senare!",
      "notes": "Obruten kedja via Hitis Syntyneet 1809 (JK723, Kuva 111), Hitis Rippikirja 1815–1825 (JK722, Kuva 28: 'Bond. And. Hindsson 17 3/12 69'), Hitis Rippikirja 1826–1840 (Kuva 26) och Dragsfjärd Muuttaneet 1831 (JK627, Kuva 59). Gift 2:o med Lisa Ericsdotter (f. 3 aug 1792 i Bolax).",
      "sources": [
        "SSHY: Hitis Syntyneet 1788–1833 (JK723), Kuva 111 (1809 nr 3: Wenoxa Mellangd Bonden Anders Hindsson & Anna Svensdotter)",
        "SSHY: Hitis Rippikirja 1815–1825 (JK722), Kuva 28 (s. 24, Wenoxa Mellangård: Bond. And. Hindsson 3/12 1769)"
      ],
      "events": [
        {
          "date": "12 maj 1809",
          "year": 1809,
          "type": "Dop",
          "title": "Dottern Anna föds på Vänoxa Mellangård i Hitis",
          "placeId": "hitis",
          "place": "Vänoxa Mellangård, Hitis",
          "description": "Född 12 maj och döpt 14 maj 1809 på Vänoxa Mellangård som dotter till bonden Anders Hindsson och hustrun Anna Svensdotter.",
          "artifactId": "art-fi-venoxa-1809"
        }
      ]
    },
    {
      "id": "anna-svensdotter-venoxa",
      "name": "Anna Svensdotter (Vänoxa Mellangård, Hitis)",
      "shortName": "Anna Svensdotter",
      "initials": "AS",
      "gender": "F",
      "birthYear": 1775,
      "birthDate": "1770-tal",
      "birthPlace": "Hitis skärgård, Åboland, Finland",
      "deathYear": null,
      "deathDate": "ca 1809–1815",
      "deathPlace": "Vänoxa Mellangård, Hitis, Finland",
      "fatherId": null,
      "motherId": null,
      "spouses": [
        "anders-hindsson-venoxa"
      ],
      "branch": "mm",
      "summary": "Generation 8 på mormor Eiras sida! Första hustru till bonden Anders Hindsson på Vänoxa Mellangård i Hitis skärgård och mor till döttrarna Lisa (f. 1800) och Anna Andersdotter (f. 12 maj 1809 på Vänoxa Mellangård). Hon avled före 1815, då maken gifte om sig med Lisa Ericsdotter från Bolax.",
      "notes": "Verifierad som mor vid dottern Annas dop 12/14 maj 1809 i Hitis Syntyneet (JK723, Kuva 111) samt indirekt i Hitis Rippikirja 1815–1825 (Kuva 28) där döttrarna står som styvdöttrar ('St. dr') till Anders Hindssons andra hustru.",
      "sources": [
        "SSHY: Hitis Syntyneet 1788–1833 (JK723), Kuva 111 (1809 nr 3: Wenoxa Mellangård)",
        "SSHY: Hitis Rippikirja 1815–1825 (JK722), Kuva 28 (s. 24, Wenoxa Mellangård)"
      ],
      "events": []
    }
  ],
  "places": [
    {
      "id": "surte",
      "name": "Surte (Nödinge)",
      "region": "Bohuslän / Älvsborgs län, Sverige",
      "lat": 57.8286,
      "lng": 12.0156,
      "yearSpan": "1959 – 1976",
      "description": "Surte (Nödinge församling), där Alfred Nielsen (från Danmark) och Eira Viola Henriksson (från Finland) byggde sitt hem i Sverige och blev svenska medborgare den 13 maj 1976.",
      "peopleIds": [
        "alfred-nielsen",
        "eira-viola-henriksson",
        "mor-nielsen",
        "utgangsperson"
      ],
      "artifactIds": [
        "art-surte-flygfoto",
        "art-medborgarskap-1976"
      ]
    },
    {
      "id": "tolleby",
      "name": "Tolleby, Tjörn",
      "region": "Stenkyrka socken, Bohuslän",
      "lat": 58.0218,
      "lng": 11.6115,
      "yearSpan": "1850 – 1948",
      "description": "Bondbyn på Tjörn där Johan Nilsson (som blev nästan 98 år) och Anna Gustava Samuelsdotter fostrade sju barn — däribland Axel Ivar Johansson och pärmens upphovsman Niklas Albin.",
      "peopleIds": [
        "gustav-johansson",
        "axel-ivar-johansson",
        "anna-tolleby",
        "niklas-albin-johansson",
        "johan-nilsson",
        "anna-gustava-samuelsdotter",
        "anders-samuel-gabrielsson",
        "malena-hansdotter"
      ],
      "artifactIds": [
        "art-slaktparmen",
        "art-axel-ivar-dop-1882"
      ]
    },
    {
      "id": "bo-tjorn",
      "name": "Bö, Tjörn",
      "region": "Klövedal / Tjörn, Bohuslän",
      "lat": 58.015,
      "lng": 11.553,
      "yearSpan": "1919 – 1942",
      "description": "Gården som Niklas Albin Johansson köpte 1919 och byggde nytt hus och ny ladugård på 1923, och där han tragiskt förolyckades 1942.",
      "peopleIds": [
        "niklas-albin-johansson"
      ],
      "artifactIds": [
        "art-slaktparmen",
        "art-tjorn-bondgard"
      ]
    },
    {
      "id": "olsnas",
      "name": "Olsnäs, Tjörn",
      "region": "Stenkyrka socken, Bohuslän",
      "lat": 58.0285,
      "lng": 11.539,
      "yearSpan": "1594 – 1782",
      "description": "Ätten Måneskölds sätesgård på Tjörn, uppförd 1594 av Peder Knutsson Månesköld — enligt sägnen en borg med slottsspiror och 20 silverflöjlar. Här levde fem generationer av släkten.",
      "peopleIds": [
        "peder-knutsson-maneskold",
        "bodil-lauritsdotter-green",
        "knut-pedersson-maneskold",
        "jorgen-knutsson-maneskold",
        "borta-olofsdotter-green",
        "knut-jorgensson-maneskold",
        "olof-knutsson-maneskold",
        "rutger-olsson"
      ],
      "artifactIds": [
        "art-maneskold-vapen",
        "art-stenkyrka",
        "art-dombok-1680",
        "art-portratt-1606"
      ]
    },
    {
      "id": "sunna",
      "name": "Sunna Östergård, Tjörn",
      "region": "Stenkyrka socken, Bohuslän",
      "lat": 58.0062,
      "lng": 11.6168,
      "yearSpan": "1633 – 1820",
      "description": "Släktgården som pantsattes av Knut Pedersson Månesköld den 30 januari 1633 för 166 danska silverdaler och återinlöstes först efter 130 år, då Rutger Olsson återvände hit.",
      "peopleIds": [
        "knut-pedersson-maneskold",
        "matta-rasmusdotter",
        "olof-knutsson-maneskold",
        "rutger-olsson",
        "helena-persdotter",
        "anna-rutgersdotter"
      ],
      "artifactIds": [
        "art-pantbrev-1633",
        "art-klovedal-kyrka"
      ]
    },
    {
      "id": "sundsby",
      "name": "Sundsby säteri, Mjörn",
      "region": "Valla socken, Tjörn, Bohuslän",
      "lat": 58.0706,
      "lng": 11.6894,
      "yearSpan": "1530 – 1614",
      "description": "Ätten Greens anrika säteri på ön Mjörn (öppet besöksmål än idag). Bodil Lauritsdotter Greens födelsehem, senare i arv till Margareta Huitfeldt.",
      "peopleIds": [
        "laurits-olausson-green",
        "benta-jernskjegg-baden",
        "bodil-lauritsdotter-green"
      ],
      "artifactIds": [
        "art-sundsby",
        "art-margareta-huitfeldt"
      ]
    },
    {
      "id": "stenkyrka",
      "name": "Stenkyrka kyrka, Tjörn",
      "region": "Bohuslän, Sverige",
      "lat": 58.0338,
      "lng": 11.5917,
      "yearSpan": "1607",
      "description": "Här under altaret i gamla kyrkan vilade Peder Knutsson Månesköld i släktens gravkor med vapenprydda ekkistor.",
      "peopleIds": [
        "peder-knutsson-maneskold"
      ],
      "artifactIds": [
        "art-stenkyrka",
        "art-maneskold-vapen"
      ]
    },
    {
      "id": "hovlanda",
      "name": "Hovlanda & Tyfta, Tjörn",
      "region": "Tjörn, Bohuslän",
      "lat": 58.039,
      "lng": 11.647,
      "yearSpan": "1769 – 1872",
      "description": "Grannbyar på Tjörn där Gabriel Hanssons föräldrar (Hovlanda) och Johan Nilssons föräldrar (Tyfta) brukade jorden.",
      "peopleIds": [
        "gabriel-hansson",
        "hans-svensson",
        "annika-gullbrantsdotter",
        "nils-andersson",
        "inger-mattsdotter"
      ],
      "artifactIds": []
    },
    {
      "id": "tyfta",
      "name": "Tyfta, Tjörn",
      "region": "Klädesholmen / Tjörn, Bohuslän",
      "lat": 58.012,
      "lng": 11.564,
      "yearSpan": "1805 – 1872",
      "description": "Hemby för Nils Andersson (1805–1872) och Inger Mattsdotter (1812–1869), föräldrar till Johan Nilsson.",
      "peopleIds": [
        "nils-andersson",
        "inger-mattsdotter",
        "johan-nilsson"
      ],
      "artifactIds": []
    },
    {
      "id": "hedekas",
      "name": "Hedekas (Brattöns gård & Sandblom)",
      "region": "Munkedal, Bohuslän",
      "lat": 58.641,
      "lng": 11.751,
      "yearSpan": "1927 – 2022",
      "description": "Hembygd för farfar Tommy Frank Morgan Sandblom (1949–2022) samt kopplad till farmors far Gustav Johansson (Brattöns gård, f. 1927).",
      "peopleIds": [
        "farfar-sandblom",
        "gustav-johansson"
      ],
      "artifactIds": []
    },
    {
      "id": "krokstad",
      "name": "Krokstad (Österbön, Åseröd, Hoffoss & Röd Lilla · 1728–2022)",
      "region": "Sörbygden, Munkedals kommun, Bohuslän",
      "lat": 58.659,
      "lng": 11.779,
      "yearSpan": "1728 – 2022",
      "branch": "ff",
      "description": "Kärnsocknen för farfar Sandbloms släkt i hela nio generationer! Från rusthållaren Rasmus Svensson Fiman (1728–1785) och Engelbrecht Rasmusson (1775–1812) i Österbön samt Jakob Bönberg på Bergane Hög, via Elin Engelbrechtsdotter (1803–1837) på Ältnäs, kusinernas gemensamma morfar/farfar Nils Pehrsson & Catharina Andersdotter på Prästgården/Bodilsröd, torparen Tobias Andersson (1833–1899) på Hoffoss och Johannes Eriksson (1822–1891) på Åseröd, till indelte soldaten Edvin Tobiasson Sandblom (1866–1950), Anders Ragnar Sandblom (1901–1991) på Röd Lilla, Herder Natanael Sandblom (1925–1994) och farfar Tommy Sandblom (1949–2022)!",
      "peopleIds": [
        "rasmus-svensson-siman",
        "elin-andersdotter-osterbon",
        "jakob-jakobsson-bonberg",
        "anna-andersdotter-bergane",
        "engelbrecht-rasmusson",
        "catharina-jacobsdotter-krokstad",
        "elin-engelbrechtsdotter",
        "nils-pehrsson-sanne",
        "catharina-andersdotter-krokstad",
        "erik-johnsson-krokstad",
        "brita-larsdotter-krokstad",
        "tobias-andersson-krokstad",
        "maja-nilsdotter-krokstad",
        "carl-nilsson-krokstad",
        "johanna-andersdotter-krokstad",
        "johannes-eriksson-aserod",
        "anna-maria-johansdotter-aserod",
        "anders-andersson-mo",
        "anna-lisa-johannesdotter-krokstad",
        "edvin-tobiasson-sandblom",
        "augusta-carlsdotter-sandblom",
        "anders-ragnar-sandblom",
        "hulda-emilia-andersson",
        "herder-sandblom",
        "farfar-sandblom"
      ],
      "artifactIds": [
        "art-edvin-dop-1866",
        "art-augusta-dop-1872",
        "art-anna-lisa-dop-1862"
      ]
    },
    {
      "id": "sanne",
      "name": "Sanne (Stora Lersäter & Ulkeröd · ca 1650–1800)",
      "region": "Sörbygden, Munkedals kommun, Bohuslän",
      "lat": 58.7167,
      "lng": 11.8667,
      "yearSpan": "ca 1650 – 1800",
      "branch": "ff",
      "description": "Grannsocknen strax nordost om Krokstad i Sörbygden, där farfar Sandbloms äldsta spårade rötter nu når ca 1650 (Gen 12, under norsk-danska tiden före freden i Roskilde 1658)! På Stora Lersäter levde Göde Jonsson (ca 1650–1740) och Karin Jonsdotter (ca 1665–1719), vars dotter Ingeborg (1701–1766) blev trolig mor till Rasmus Svensson Fiman (döpt 6 aug 1728). På Ulkeröd i samma socken föddes 1793 även Nils Pehrsson (son till Per Hansson & Marta Nilsdotter), gemensam anfader till både Edvin Sandblom och Augusta Carlsdotter!",
      "peopleIds": [
        "gode-jonsson-lersater",
        "karin-jonsdotter-lersater",
        "ingeborg-godesdotter-sanne",
        "sven-rasmusson-rannelanda",
        "rasmus-svensson-siman",
        "per-hansson-ulkerod",
        "marta-nilsdotter-ulkerod",
        "nils-pehrsson-sanne"
      ],
      "artifactIds": [
        "art-sanne-kyrka"
      ]
    },
    {
      "id": "rannelanda",
      "name": "Rännelanda (Härö & Sälgfjället · 1700–1735)",
      "region": "Färgelanda kommun, Dalsland",
      "lat": 58.698,
      "lng": 12.005,
      "yearSpan": "ca 1700 – 1735",
      "branch": "ff",
      "description": "Här korsar farfar Sandbloms släktlinje landskapsgränsen från Bohuslän in i Dalsland! Från gården Härö i Rännelanda kom Sven Rasmusson som vigdes 1722 i Sanne med Ingeborg Gödesdotter på Stora Lersäter, och paret återfinns på Sälgfjället i Rännelanda 1735.",
      "peopleIds": [
        "sven-rasmusson-rannelanda",
        "ingeborg-godesdotter-sanne"
      ],
      "artifactIds": [
        "art-rannelanda-kyrka"
      ]
    },
    {
      "id": "stockholm-skogskyrkogarden",
      "name": "Stockholm (Maria Magdalena & Skogskyrkogården)",
      "region": "Stockholm, Sverige",
      "lat": 59.2756,
      "lng": 18.0989,
      "yearSpan": "d. 1994",
      "branch": "ff",
      "description": "Hemort under senare år för farfars far Herder Natanael Sandblom (1925–1994, Maria Magdalena församling), gravsatt på Skogskyrkogården i december 1994.",
      "peopleIds": [
        "herder-sandblom"
      ],
      "artifactIds": [
        "art-skogskyrkogarden"
      ]
    },
    {
      "id": "bohus",
      "name": "Bohus fästning",
      "region": "Kungälv, Bohuslän",
      "lat": 57.8619,
      "lng": 11.9997,
      "yearSpan": "1592 – 1658",
      "description": "Peder Knutsson Månesköld var kommendant på Bohus slott 1592, och hans sonson kapten Peder Månesköld sårades här i strid ett drygt halvsekel senare.",
      "peopleIds": [
        "peder-knutsson-maneskold"
      ],
      "artifactIds": [
        "art-bohus-1713",
        "art-maneskold-vapen"
      ]
    },
    {
      "id": "dragsmark",
      "name": "Dragsmarks kloster",
      "region": "Uddevalla, Bohuslän",
      "lat": 58.2504,
      "lng": 11.5522,
      "yearSpan": "1601",
      "description": "Här hämtade Peder Knutsson Månesköld och rikskanslern Anders Green år 1601 en dokumentkista på den danske kungens uppdrag.",
      "peopleIds": [
        "peder-knutsson-maneskold"
      ],
      "artifactIds": [
        "art-dragsmark"
      ]
    },
    {
      "id": "kallandso",
      "name": "S:ta Marie kapell, Kållandsö",
      "region": "Lidköping, Västergötland",
      "lat": 58.671,
      "lng": 13.149,
      "yearSpan": "1606 – idag",
      "description": "Här hänger än i dag det samtida oljeporträttet från 1606 av Peder Knutsson Månesköld.",
      "peopleIds": [
        "peder-knutsson-maneskold"
      ],
      "artifactIds": [
        "art-portratt-1606",
        "art-maneskold-vapen"
      ]
    },
    {
      "id": "kartorp",
      "name": "Kårtorp & Kinne-Vedums kyrka",
      "region": "Götene, Västergötland, Sverige",
      "lat": 58.545,
      "lng": 13.525,
      "yearSpan": "1594 – 1647",
      "description": "Sätesgård för Håkan Larsson (adlad Dufva av kung Sigismund 1594), sonen Lars Håkansson Dufva och Else Jörgensdatter Daa. Lars ligger begravd i medeltidskyrkan i Kinne-Vedum.",
      "peopleIds": [
        "hakan-larsson-dufva",
        "lars-hakansson-dufva",
        "else-jorgensdatter-daa",
        "kerstin-larsdotter-dufva"
      ],
      "artifactIds": [
        "art-kinne-vedum",
        "art-dufva-vapen",
        "art-daa-vapen",
        "art-dombok-1647",
        "art-kungslena-1208"
      ]
    },
    {
      "id": "arlosa",
      "name": "Arlösa & Fyllinge",
      "region": "Södra Halland",
      "lat": 56.712,
      "lng": 12.915,
      "yearSpan": "1532 – 1590-tal",
      "description": "Knud Jensen \"Jude\" fick Arlösa i förläning 1536 och var landsdomare i södra Halland. Sonen Jörgen stupade i slaget vid Axtorna 20 okt 1565.",
      "peopleIds": [
        "knud-jensen-jude",
        "anne-pedersdotter",
        "peder-knutsson-maneskold"
      ],
      "artifactIds": []
    },
    {
      "id": "falkenberg",
      "name": "Faurås härad, Halland",
      "region": "Halland",
      "lat": 56.92,
      "lng": 12.56,
      "yearSpan": "1647",
      "description": "I Faurås härads dombok den 19 juni 1647 återfanns nyckelreferatet som 2003 gjorde Kerstin Larsdotter Dufvas härkomst mycket trolig.",
      "peopleIds": [
        "kerstin-larsdotter-dufva",
        "knut-pedersson-maneskold"
      ],
      "artifactIds": [
        "art-dombok-1647"
      ]
    },
    {
      "id": "finnveden",
      "name": "Finnveden & Hjälmaryd",
      "region": "Småland, Sverige",
      "lat": 56.915,
      "lng": 13.94,
      "yearSpan": "ca 1320 – 1485",
      "description": "Äldsta källbelagda hembygden i hela släktträdet! Här verkade Sven Bäk d.ä. (tidigt 1300-tal), Nils Krumme (1362–1414) och väpnaren Nils Svensson Krumme i Hjälmaryd.",
      "peopleIds": [
        "sven-bak-da",
        "nils-krumme",
        "gunhild-svensdotter",
        "sven-bak-nilsson",
        "botild-apellegard",
        "nils-svensson-krumme",
        "marta-abjornsdotter",
        "kristina-magnusdotter-krumme",
        "magnus-gislesson",
        "gisle-i-vallersten"
      ],
      "artifactIds": [
        "art-krumme-1362",
        "art-bagge-av-berga-vapen"
      ]
    },
    {
      "id": "hjalmaryd",
      "name": "Hjälmaryd",
      "region": "Ljungby, Småland",
      "lat": 56.833,
      "lng": 14.08,
      "yearSpan": "1441 – 1485",
      "description": "Sätesgård för väpnaren Nils Svensson Krumme och Märta Abjörnsdotter (sparre över blad).",
      "peopleIds": [
        "nils-svensson-krumme",
        "marta-abjornsdotter"
      ],
      "artifactIds": [
        "art-krumme-1362"
      ]
    },
    {
      "id": "stockholm",
      "name": "Stockholm",
      "region": "Sverige",
      "lat": 59.3293,
      "lng": 18.0686,
      "yearSpan": "1491 – 1493",
      "description": "Björn Nilsson (Krumme) tjänstgjorde som fogde i Stockholm 1491–1493.",
      "peopleIds": [
        "bjorn-nilsson-krumme"
      ],
      "artifactIds": []
    },
    {
      "id": "vastanfjard",
      "name": "Västanfjärd (Galtarby & Mågsholm)",
      "region": "Kimitoön, Åboland, Finland",
      "lat": 60.0485,
      "lng": 22.6605,
      "yearSpan": "1774 – 1969",
      "description": "Svenskspråkig skärgårdsbygd på Kimitoön. Hit flyttade torparen Isak Fagerström & Eva Eriksdotter (Norra Mågsholm 1826), här bodde Samuel & Andrietta Maria på Galtarby Norrgård, och här växte Gustaf Edvin & Väini Julianas sexton barn upp — inklusive mormor Eira Viola.",
      "peopleIds": [
        "eira-viola-henriksson",
        "gustaf-edvin-henriksson",
        "vaini-juliana-holmstrom",
        "samuel-henriksson",
        "andrietta-maria-johansdotter",
        "edla-gustava-fagerstrom",
        "isak-fagerstrom",
        "eva-eriksdotter-bolax",
        "lisa-johansdotter-bjorkboda",
        "elisabet-hansdotter-bolax",
        "anders-ersson-galtarby",
        "brita-andersdotter-galtarby",
        "hans-mattsson-magsholm",
        "maria-eriksdotter-magsholm"
      ],
      "artifactIds": [
        "art-vastanfjard-kyrka",
        "art-vastanfjard-1936",
        "art-dodsannons-1969",
        "art-fi-magsholm-1774"
      ]
    },
    {
      "id": "dragsfjard",
      "name": "Dragsfjärd (Tynglax, Dalen, Nordanå & Stusnäs)",
      "region": "Kimitoön, Åboland, Finland",
      "lat": 60.0725,
      "lng": 22.47,
      "yearSpan": "ca 1650 – 1860",
      "description": "Huvudbygden för åtta källbelagda generationer på mormors sida! På Tynglax Wästergård brukade släkten gården obrutet från Erik Olofsson (d. 1715 under Stora ofreden) ända in på 1860-talet, sida vid sida med rättaren i Dalen, Nordanå, Långnäs Östergård, Öfver Ölmås, Björkboda och Stusnäs.",
      "peopleIds": [
        "samuel-henriksson",
        "andrietta-maria-johansdotter",
        "henrik-eriksson-stusnas",
        "lovisa-danielsdotter",
        "johan-johansson-tynglax",
        "erik-johansson-finnhova",
        "anna-johansdotter-genbole",
        "daniel-mattsson-bjorkboda",
        "johan-abrahamsson-tynglax",
        "matts-johansson-frisk",
        "lisa-johansdotter-nybondas",
        "lisa-johansdotter-tynglax",
        "johan-eriksson-tynglax",
        "anna-andersdotter-langnas",
        "anders-hindersson-langnas",
        "lisa-martensdotter-langnas",
        "erik-johansson-tynglax",
        "lisa-henriksdotter-tynglax",
        "henrik-larsson-tynglax",
        "brita-johansdotter-dalen",
        "johan-andersson-nordana",
        "kirstin-carlsdotter-nordana",
        "lars-eriksson-tynglax",
        "margeta-eriksdotter-tynglax",
        "johan-mattsson-dalen",
        "barbro-dalen",
        "erik-olofsson-tynglax",
        "matts-mattsson-dalen",
        "elin-eriksdotter-dalen",
        "gabriel-pehrsson-olmas",
        "brita-johansdotter-olmas",
        "pehr-olmas",
        "lisa-joransdotter-olmas",
        "hedvig-christina-hoglund",
        "johan-ersson-rosendal",
        "maria-eriksdotter-stusnas",
        "eric-isacsson-rosendal",
        "lisa-mattsdotter-rosendal",
        "eric-henricsson-stusnas",
        "gretha-ericsdotter-stusnas",
        "isac-henricsson-rosendal",
        "maria-ericsdotter-rosendal",
        "eric-johansson-rosendal",
        "margeta-henricsdotter-rosendal",
        "henric-ersson-stusnas",
        "anna-mattsdotter-stusnas",
        "eric-hindrichsson-stusnas",
        "carin-carlsdotter-stusnas",
        "petter-johansson-brygge",
        "stina-olofsdotter-brygge",
        "eric-andersson-olmos",
        "anna-mattsdotter-olmos",
        "carin-larsdotter-brygge"
      ],
      "artifactIds": [
        "art-dragsfjard-kyrka",
        "art-hedda-stina-dop-1812",
        "art-dragsfjard-hfl-1812",
        "art-fi-bjorkboda-1743",
        "art-fi-olmos-1761",
        "art-fi-brygge-1741",
        "art-fi-brygge-1746-hfl",
        "art-fi-frisk-1809"
      ]
    },
    {
      "id": "kimito",
      "name": "Kimito (Kemiö · Jordeboken 1540)",
      "region": "Kimitoön, Åboland, Finland",
      "lat": 60.1636,
      "lng": 22.7285,
      "yearSpan": "1540 – 1761",
      "description": "Moderförsamlingen med sin medeltida stenkyrka från 1460-talet! Genom Finska Riksarkivets SAY (1540–1713) och domboken 1686 följer vi Tynglax Västergård obruten ända tillbaka till Gustav Vasas äldsta jordebok 1540: Gudmund Jönsson (1540) → Thomas Gudmundsson → Knut Thomasson → Henrik Knutsson → Lasse Henriksson → Olof Larsson → Erik Olofsson (d. 1715)!",
      "peopleIds": [
        "gudmund-jonsson-tynglax",
        "thomas-gudmundsson-tynglax",
        "knut-thomasson-tynglax",
        "henrik-knutsson-tynglax",
        "lasse-henriksson-tynglax",
        "walborg-thomasdotter-tynglax",
        "olof-larsson-tynglax",
        "erik-olofsson-tynglax",
        "matts-mattsson-dalen",
        "elin-eriksdotter-dalen",
        "lars-eriksson-tynglax",
        "pehr-olmas",
        "lisa-joransdotter-olmas",
        "gabriel-pehrsson-olmas",
        "henrik-larsson-tynglax",
        "lisa-andersdotter-kimito",
        "johan-gabrielsson-kimito",
        "erik-johansson-finnhova"
      ],
      "artifactIds": [
        "art-kimito-kyrka"
      ]
    },
    {
      "id": "hitis",
      "name": "Hitis & Bolax (Ytterskärgården · 1659)",
      "region": "Kimitoön, Åbolands skärgård, Finland",
      "lat": 59.892,
      "lng": 22.523,
      "yearSpan": "1659 – 1826",
      "description": "Yttersta skärgården söder om Kimitoön! På Bolax Västergård följer vi nu fem skärgårdsgenerationer bakåt från Eva Eriksdotter (1809) ända till Nils Henriksson & Kirstin (1659–1679) via Erik Mattsson (1669–1700), Anders Eriksson (1701–1713), Erik Andersson (döpt 1704) och Sven Eriksson (1741)!",
      "peopleIds": [
        "isak-fagerstrom",
        "eva-eriksdotter-bolax",
        "henrik-mattsson-hitis",
        "anna-gabrielsdotter-hitis",
        "erik-svensson-bolax",
        "elisabet-hansdotter-bolax",
        "anna-andersdotter-hitis",
        "sven-eriksson-bolax",
        "maria-eriksdotter-bolax",
        "erik-andersson-bolax",
        "margareta-pavalsdotter-bolax",
        "anders-eriksson-bolax",
        "anna-bolax",
        "erik-mattsson-bolax",
        "brita-nilsdotter-bolax",
        "nils-henriksson-bolax",
        "kirstin-bolax",
        "anders-hindsson-venoxa",
        "anna-svensdotter-venoxa"
      ],
      "artifactIds": [
        "art-hitis-kyrka",
        "art-eva-dop-1839",
        "art-fi-venoxa-1809"
      ]
    },
    {
      "id": "nagu",
      "name": "Nagu (Wallmo Torp)",
      "region": "Åbolands skärgård, Finland",
      "lat": 60.193,
      "lng": 21.908,
      "yearSpan": "1772 – 1789",
      "description": "Svenskspråkig skärgårdssocken väster om Kimitoön. På Wallmo Torp bodde torparen Abraham Mårtensson och Brita Mattsdotter — här föddes deras son Abraham Abrahamsson den 21 oktober 1779 innan han gifte in sig som måg på Tynglax Westergård i Dragsfjärd.",
      "peopleIds": [
        "abraham-abrahamsson-nagu",
        "abraham-martensson-wallmo",
        "brita-mattsdotter-wallmo"
      ],
      "artifactIds": []
    },
    {
      "id": "dalsbruk",
      "name": "Dalsbruk",
      "region": "Kimitoön, Åboland, Finland",
      "lat": 60.0225,
      "lng": 22.5028,
      "yearSpan": "1969",
      "description": "Brukssamhälle strax intill Västanfjärd där Väini Juliana Henriksson avled den 10 januari 1969.",
      "peopleIds": [
        "vaini-juliana-holmstrom"
      ],
      "artifactIds": [
        "art-dodsannons-1969",
        "art-vastanfjard-kyrka"
      ]
    },
    {
      "id": "orum",
      "name": "Ørum (Sønderhede & Ny Ravnstrup)",
      "region": "Hjørring amt, Nordjylland, Danmark",
      "lat": 57.2215,
      "lng": 10.118,
      "yearSpan": "1923 – 1940",
      "description": "Morfar Alfred Nielsens födelseort på Sønderhede (matr. nr 19 c) i Ørum sogn, Dronninglund herred! Här i Ørum Kirke vigdes Martin Andersen Nielsen och Sine Jørgensen den 1 maj 1923, och här växte deras sju barn upp.",
      "peopleIds": [
        "alfred-nielsen",
        "martin-nielsen",
        "sine-nielsen",
        "jakob-jorgensen",
        "johanne-margrethe-larsen"
      ],
      "artifactIds": [
        "art-orum-kirke"
      ]
    },
    {
      "id": "fjerritslev",
      "name": "Fjerritslev & Kollerup",
      "region": "Vester Han herred, Nordjylland, Danmark",
      "lat": 57.087,
      "lng": 9.266,
      "yearSpan": "1812 – 1902",
      "description": "Hembygd för morfars fädernelinje! I Fjerritslev och Kollerup Kirke döptes både husmannen Martin Andersen Nielsen (1899) och hans far, gårdsägaren Jeppe Larsen Nielsen (1847), samt hans föräldrar Niels Christian Larsen (Kjeldgaard) & Ane Jensdatter.",
      "peopleIds": [
        "martin-nielsen",
        "jeppe-larsen-nielsen",
        "nikoline-jensen",
        "niels-christian-larsen",
        "ane-jensdatter-kollerup",
        "lars-christensen-kettrup",
        "jens-christensen-kollerup",
        "maren-jeppesdatter-kettrup",
        "kirsten-nielsdatter-kollerup",
        "jeppe-iversen-kettrup",
        "inger-nielsdatter-kettrup",
        "niels-jepsen-graver",
        "maren-poulsdatter-kettrup"
      ],
      "artifactIds": [
        "art-kollerup-kirke",
        "art-dk-ft1850-fjerritslev",
        "art-dk-ft1787-kettrup",
        "art-dk-kettrup-1740",
        "art-dk-kettrup-1769"
      ]
    },
    {
      "id": "lild",
      "name": "Lild & Tømmerby (Jammerbugten)",
      "region": "Vester Han herred, Nordjylland, Danmark",
      "lat": 57.11,
      "lng": 8.958,
      "yearSpan": "1811 – 1893",
      "description": "Kustsocknarna vid Jammerbugten där Nikoline Jensen (f. 1864 i Kæret, Lild) samt hennes föräldrar Jens Christian Sørensen och Elisabeth Madsdatter (f. 1824 i Tømmerby) levde.",
      "peopleIds": [
        "nikoline-jensen",
        "jens-christian-sorensen",
        "elisabeth-madsdatter",
        "mads-pedersen-frandsen",
        "anne-kirstine-madsdatter",
        "mads-nielsen-kierup",
        "karen-jensdatter-kierup",
        "soren-christian-jensen-soe",
        "kirsten-marie-larsdatter-hillerslev",
        "peder-madsen-langvad",
        "elisabeth-madsdatter-langvad"
      ],
      "artifactIds": [
        "art-dk-hillerslev-1814",
        "art-dk-tommerby-1791",
        "art-dk-tommerby-1786",
        "art-dk-tommerby-1781"
      ]
    },
    {
      "id": "hellevad",
      "name": "Hellevad (Allerup) & Dronninglund",
      "region": "Dronninglund herred, Nordjylland, Danmark",
      "lat": 57.204,
      "lng": 10.175,
      "yearSpan": "1824 – 1912",
      "description": "Byn Allerup i Hellevad sogn var födelseort för Sine Jørgensen (1899) och hennes far Jakob Jørgensen (1870). I intilliggande Dronninglund föddes Hansine Hansdatter (1824) och avled både Barbara Larsdatter från Læsø (1845) och Jeppe Larsen Nielsen (1912).",
      "peopleIds": [
        "sine-nielsen",
        "jakob-jorgensen",
        "johanne-margrethe-larsen",
        "lars-peter-jorgensen",
        "marie-jensdatter-bronderslev",
        "hansine-hansdatter",
        "hans-hansen-dronninglund",
        "barbara-larsdatter-laeso",
        "jeppe-larsen-nielsen",
        "jens-jacobsen-bronderslev",
        "zidsel-marianne-hansdatter",
        "hans-jensen-hvilshojgaard",
        "birgithe-lausdatter-hvilshojgaard"
      ],
      "artifactIds": [
        "art-hellevad-kirke",
        "art-dk-hallund-1788"
      ]
    },
    {
      "id": "hals",
      "name": "Hals & Horsens (Limfjorden)",
      "region": "Kær herred, Ålborg amt, Danmark",
      "lat": 56.996,
      "lng": 10.308,
      "yearSpan": "1743 – 1912",
      "description": "Vid Limfjordens inlopp i Kattegatt verkade skogvaktaren Espen Pedersen (ca 1758–1826) i Syndre Skovhuus, hans son Anders Espensen, sonsonen Lars Espen Andersen (1827–1912) och Johanne Margrethe Larsen (f. 1868) — samt i grannsocknen Horsens (Kinderup) Søren Jørgensen från ca 1743.",
      "peopleIds": [
        "johanne-margrethe-larsen",
        "lars-espen-andersen",
        "hansine-hansdatter",
        "anders-espensen-hals",
        "ingeborg-madsdatter-hals",
        "espen-pedersen-hals",
        "kiersten-jensdatter-hals",
        "lars-peter-jorgensen",
        "jorgen-sorensen-horsens",
        "maren-jensdatter-horsens",
        "soren-jorgensen-kinderup",
        "anne-christensdatter-kinderup",
        "karen-larsdatter-hals",
        "jens-jensen-blok",
        "marie-jensdatter-horsens",
        "jens-jensen-horsens-1733",
        "birthe-andersdatter-horsens-1733"
      ],
      "artifactIds": [
        "art-hals-kirke",
        "art-dk-ft1801-hals",
        "art-dk-ft1787-kinderup",
        "art-dk-horsens-1794"
      ]
    },
    {
      "id": "laeso",
      "name": "Vesterø, ön Læsø (Kattegatt · ca 1610–1789)",
      "region": "Læsø herred, Hjørring amt, Danmark",
      "lat": 57.292,
      "lng": 10.928,
      "yearSpan": "ca 1610 – 1789",
      "description": "Äldsta källbelagda platsen på morfar Alfreds danska sida — nu spårad ända ner till ca 1610–1620 och generation 12! Genom Vesterøs unika kyrkbok (från 1646) och Læsø Landfogedskifteprotokol (18 juni 1725, fol. 53) möter vi Poul Lauridsen Thuren (ca 1610–1657) & sonen Laurids Poulsen (Thuren), Laurits Madsen Dam (ca 1634–1692) & Kirsten Bjørnsdatter Bæk (vigda 1659), Markor Joensen & Ingeborg Nielsdatter (vigda 7 jan 1666), Barbara Markorsdatter (döpt 1668) & Peder Olufsen Buch, Mads Lauritsen Dam (1673–1735) & Else Lauridsdatter Thuren (vigda 1694), Svend Hansen Drage & Gjertrud Buch (1694–1754) samt ättlingarna ner till Barbara Larsdatter (döpt 1778).",
      "peopleIds": [
        "poul-lauridsen-thuren",
        "laurids-poulsen-thuren",
        "markor-joensen-laeso",
        "ingeborg-nielsdatter-laeso",
        "laurits-madsen-dam-1634",
        "kirsten-bjornsdatter-bak",
        "peder-olufsen-buch",
        "barbara-markorsdatter",
        "mads-lauritsen-dam",
        "else-lauridsdatter-laeso",
        "laurits-madsen-dam",
        "karen-jespersdatter-laeso",
        "svend-hansen-drage",
        "gjertrud-pedersdatter-buch",
        "hans-svensson-laeso",
        "anne-pedersdatter-laeso",
        "lars-larsen-dam",
        "giertrud-hansdatter-laeso",
        "barbara-larsdatter-laeso",
        "peder-pedersen-gaj",
        "karen-larsdatter-gaj"
      ],
      "artifactIds": [
        "art-vestero-laeso-kirke",
        "art-dk-ft1787-laeso",
        "art-dk-laeso-1751",
        "art-dk-laeso-1726"
      ]
    },
    {
      "id": "soro",
      "name": "Sorø akademi",
      "region": "Själland, Danmark",
      "lat": 55.432,
      "lng": 11.5565,
      "yearSpan": "ca 1600 – 1650",
      "description": "Här studerade Knut Pedersson Månesköld juridik och senare även hans söner Peder och Jörgen under sin exil.",
      "peopleIds": [
        "knut-pedersson-maneskold",
        "jorgen-knutsson-maneskold",
        "skjalm-hvide",
        "ebbe-skjalmsen-hvide",
        "sune-ebbesen-hvide",
        "ebbe-sunesen-hvide",
        "cecilie-ebbesdatter-hvide"
      ],
      "artifactIds": [
        "art-soro",
        "art-soro-klosterkirke-hvide",
        "art-hvide-vapen",
        "art-skjalm-hvide-blyplatta"
      ]
    },
    {
      "id": "snedinge",
      "name": "Snedinge",
      "region": "Själland, Danmark",
      "lat": 55.209,
      "lng": 11.347,
      "yearSpan": "1511",
      "description": "Här styrde Karen Nielsdatter Grubbe som en av Danmarks få kvinnliga länsherrar (bispelensman 1511).",
      "peopleIds": [
        "karen-nielsdatter-grubbe",
        "johannes-mogensen-grubbe"
      ],
      "artifactIds": [
        "art-grubbe-vapen"
      ]
    },
    {
      "id": "ravnstrup-sj",
      "name": "Ravnstrup & Førslev Kirke",
      "region": "Själland, Danmark",
      "lat": 55.31,
      "lng": 11.815,
      "yearSpan": "1388 – 1598",
      "description": "Stamgods för de danska högadelsätterna Daa (Claus Daa till Ravnstrup), Ravensberg och Beck. I Førslev Kirke ligger ännu rentemestern Joachim Becks (stamfar för Beck-Friis) och Anne Ravensbergs gravsten.",
      "peopleIds": [
        "henrik-daa",
        "claus-daa",
        "soren-daa",
        "erik-sorensen-daa",
        "jorgen-eriksen-daa",
        "peder-mogensen-ravensberg",
        "margrethe-ravensberg",
        "joachim-beck",
        "anne-ravensberg"
      ],
      "artifactIds": [
        "art-beck-friis-vapen",
        "art-daa-vapen",
        "art-grubbe-vapen",
        "art-ulfeldt-vapen"
      ]
    },
    {
      "id": "kopenhamn",
      "name": "Dragsholms slott, Själland",
      "region": "Själland, Danmark",
      "lat": 55.771,
      "lng": 11.391,
      "yearSpan": "1557 – 1632",
      "description": "Danska kronans säte där Peder Knutsson var kammarherre och amiral — och Dragsholms fästning där sonen Isak Månesköld fängslades 1626, rymde 1630 och avled 1632.",
      "peopleIds": [
        "peder-knutsson-maneskold"
      ],
      "artifactIds": [
        "art-dragsholm"
      ]
    },
    {
      "id": "vardo",
      "name": "Vardø slott, Finnmark",
      "region": "Nordnorge",
      "lat": 70.3705,
      "lng": 31.1107,
      "yearSpan": "1590 – 1603",
      "description": "Nordens nordligaste fästning — Peder Knutsson Månesköld och sonen Olav förlänades hela Finnmarken med Vardø slott.",
      "peopleIds": [
        "peder-knutsson-maneskold"
      ],
      "artifactIds": [
        "art-vardohus"
      ]
    },
    {
      "id": "hedley",
      "name": "Hedley, British Columbia",
      "region": "Kanada",
      "lat": 49.3578,
      "lng": -120.0772,
      "yearSpan": "1918",
      "description": "Gruvstad i Kanada där en av Samuel Henrikssons söner (f. 19/1 1888 på Galtarby Norrgård) avled på vapenstilleståndsdagen 11 november 1918 i spanska sjukan.",
      "peopleIds": [
        "samuel-henriksson"
      ],
      "artifactIds": [
        "art-hedley-bc"
      ]
    },
    {
      "id": "toronto",
      "name": "Toronto, Ontario",
      "region": "Kanada",
      "lat": 43.6532,
      "lng": -79.3832,
      "yearSpan": "1948 – 2017",
      "description": "Hit emigrerade en av Eira Violas äldre tvillingsystrar (födda 1923 på Galtarby Norrgård) via Björneborg med maken Eino Lepo Leppänen och levde till 2017.",
      "peopleIds": [
        "gustaf-edvin-henriksson"
      ],
      "artifactIds": []
    },
    {
      "id": "forstena",
      "name": "Forstena & Älvsborg",
      "region": "Västra Tunhem, Västergötland, Sverige",
      "lat": 58.329,
      "lng": 12.404,
      "yearSpan": "1440 – 1597",
      "description": "Stamgods för den väl belagda svenska uradelsätten Forstenasläkten (nr 2 på Riddarhuset, från Sven Brynjulfsson 1440 och lagmannen Torsten Brunsson) samt säte för ryttmästaren Sven Andersson Stålhandske — som via dottern Brita gifte in sig med Håkan Larsson Dufva!",
      "peopleIds": [
        "brita-svensdotter-stalhandske",
        "sven-andersson-stalhandske",
        "brita-bengtsdotter-svenske",
        "bengt-pedersson-svenske",
        "gyrith-torstensdotter-forstena",
        "torsten-brunsson-forstena",
        "anna-gudmundsdotter-forstena",
        "brun-svensson-forstena",
        "gudmund-torbjornsson-forstena",
        "sven-brynjulfsson-forstena",
        "elin-lindormsdotter",
        "lindorm-jonsson"
      ],
      "artifactIds": []
    },
    {
      "id": "jelling",
      "name": "Jelling (Jellingstenarna)",
      "region": "Jylland, Danmark",
      "lat": 55.7565,
      "lng": 9.4195,
      "yearSpan": "ca 955 – 1182",
      "description": "Danmarks äldsta kungasäte (UNESCO världsarv) där dina anfäder kung Gorm den gamle och hans son Harald Blåtand reste Jellingstenarna — väl underbyggd linje (ca 97 %, egen bedömning) via Valdemar II Sejr, hertig Knud, Skarsholm, Galen, Bille och Present.",
      "peopleIds": [
        "gorm-den-gamle",
        "harald-blatand",
        "sven-tveskagg",
        "estrid-svensdotter",
        "sven-estridsen",
        "erik-ejegod",
        "knud-lavard",
        "valdemar-i-danmark"
      ],
      "artifactIds": [
        "art-jelling-runesten",
        "art-sven-tveskagg-mynt"
      ]
    },
    {
      "id": "aachen",
      "name": "Aachen (Karl den stores kejsarstad)",
      "region": "Nordrhein-Westfalen, Tyskland",
      "lat": 50.7747,
      "lng": 6.0839,
      "yearSpan": "747 – 840",
      "description": "Kejsar Karl den stores (747/748–814) kejsarstad — nås via en mycket trolig linje (generation 40) genom Bolesław III, Böhmen, Schweinfurt, Kinziggau och Vermandois.",
      "peopleIds": [
        "karl-den-store",
        "gerberga-av-gleiberg",
        "heribert-av-kinziggau",
        "nn-av-vermandois",
        "heribert-i-vermandois",
        "pippin-av-vermandois",
        "bernhard-av-italien",
        "pippin-av-italien"
      ],
      "artifactIds": [
        "art-karl-den-store",
        "art-karl-den-store-mynt-812",
        "art-richeza-koln-1300"
      ]
    },
    {
      "id": "krakow",
      "name": "Kraków & Gniezno",
      "region": "Polen (ätten Piast)",
      "lat": 50.0647,
      "lng": 19.945,
      "yearSpan": "966 – 1159",
      "description": "Polens medeltida kungasäte för ätten Piast — från Mieszko I och Polens förste krönte kung Bolesław I den tappre (1025) till Bolesław III och dottern Richeza av Polen, drottning av Sverige (anfäder, ca 90–95 % via Valdemar II Sejr).",
      "peopleIds": [
        "boleslaw-i-polen",
        "mieszko-i-polen",
        "mieszko-ii-polen",
        "kasimir-i-polen",
        "wladyslaw-i-herman",
        "boleslaw-iii-polen",
        "richeza-av-polen-drottning"
      ],
      "artifactIds": [
        "art-boleslaw-i",
        "art-wladyslaw-ii",
        "art-mieszko-ii-1027",
        "art-wladyslaw-i-denar",
        "art-boleslaw-iii-bulla"
      ]
    },
    {
      "id": "sigtuna",
      "name": "Sigtuna",
      "region": "Uppland, Sverige",
      "lat": 59.6172,
      "lng": 17.7235,
      "yearSpan": "ca 995 – 1022",
      "description": "Här lät Olof Skötkonung prägla Sveriges allra första silvermynt ca 995, och här verkade även kung Inge den äldre — båda i den troliga linjen via Ingeborg av Kiev och Valdemar Sejr.",
      "peopleIds": [
        "olof-skotkonung",
        "erik-segersall",
        "ingegerd-olofsdotter",
        "inge-den-aldre",
        "kristina-ingesdotter"
      ],
      "artifactIds": [
        "art-olof-skotkonung-mynt"
      ]
    },
    {
      "id": "kiev",
      "name": "Kiev (Sofiakatedralen)",
      "region": "Kievriket / Ukraina",
      "lat": 50.4528,
      "lng": 30.5144,
      "yearSpan": "1019 – 1114",
      "description": "Huvudstad i det mäktiga Kievriket, där storfursten Jaroslav den vise och svenska prinsessan Ingegerd Olofsdotter regerade och uppförde Sofiakatedralen. Via sonen Vsevolod I, sonsonen Vladimir Monomach, sonsonssonen Mstislav I och dottern Ingeborg av Kiev (gift med Knud Lavard) går linjen direkt vidare till Valdemar den store och Valdemar II Sejr.",
      "peopleIds": [
        "jaroslav-den-vise",
        "ingegerd-olofsdotter",
        "ingeborg-av-kiev",
        "mstislav-i-av-kiev",
        "vladimir-monomach",
        "vsevolod-i-av-kiev",
        "vladimir-den-store",
        "svjatoslav-i-kiev",
        "igor-av-kiev",
        "olga-av-kiev"
      ],
      "artifactIds": [
        "art-jaroslav-ingegerd-fresk",
        "art-vladimir-den-store",
        "art-jaroslav-sigill",
        "art-mstislav-i-miniatyr",
        "art-vsevolod-i-radziwill"
      ]
    },
    {
      "id": "skarsholm",
      "name": "Skarsholm & Ringsted, Själland",
      "region": "Själland, Danmark",
      "lat": 55.647,
      "lng": 11.354,
      "yearSpan": "1170 – 1432",
      "description": "Borgen Skarsholm vid Skarridsø och kungagraven i Ringsted — kärnan i den väl underbyggda (~97 %) kungalinjen från kung Valdemar II Sejr och hertig Knud via Erik Knudsen, Barnum Eriksen (påvebrev 1329), Erik Barnumsen och Kirstine Skarsholm (arvskifte 1401) vidare till släkterna Galen, Bille och Present.",
      "peopleIds": [
        "valdemar-ii-sejr",
        "hertig-knud-valdemarsen",
        "erik-knudsen-skarsholm",
        "barnum-eriksen-skarsholm",
        "erik-barnumsen-skarsholm",
        "kirstine-eriksdatter-skarsholm",
        "bent-jonsen-bille",
        "inger-torbensdatter-galen",
        "erik-bentsen-bille",
        "sofia-av-minsk",
        "torben-pedersen-galen",
        "peder-torbernsen-galen"
      ],
      "artifactIds": [
        "art-valdemar-ii-sejr",
        "art-valdemar-sejr-karta",
        "art-ringsted-bendts",
        "art-valdemar-sofia-1157",
        "art-sven-estridsen-roskilde",
        "art-knud-lavard-vigersted"
      ]
    },
    {
      "id": "malmo",
      "name": "Malmö (Helgeandshuset)",
      "region": "Skåne (då Danmark)",
      "lat": 55.605,
      "lng": 13.0038,
      "yearSpan": "1471 – 1486",
      "description": "Den 27 mars 1471 skänkte riddaren Niels Jensen Present på Vollerup en tomt till Helgeandshuset i Malmö tillsammans med syskonen Bille som arvingar efter deras morbror Trued Jensen (Due) — nyckelbeviset som knöt ätten Present till Inger Eriksdatter Bille och vidare till kung Valdemar Sejr!",
      "peopleIds": [
        "niels-jensen-present",
        "inger-eriksdatter-bille",
        "torben-nielsen-present",
        "jon-jonsen-litle",
        "torbern-jonsen-galen"
      ],
      "artifactIds": [
        "art-malmo-st-petri",
        "art-bille-vapen"
      ]
    },
    {
      "id": "hastings",
      "name": "Hastings (Battle Abbey)",
      "region": "East Sussex, England",
      "lat": 50.911,
      "lng": 0.487,
      "yearSpan": "1066",
      "description": "Platsen för det världsberömda slaget vid Hastings den 14 oktober 1066, där Englands siste anglosaxiske kung Harald Godwinson stupade mot Vilhelm Erövraren. Hans dotter Gytha av Wessex flydde österut och blev anmoder till Ingeborg av Kiev och Valdemar I den store (anfader, ca 90 %).",
      "peopleIds": [
        "harald-godwinson",
        "gytha-av-wessex"
      ],
      "artifactIds": [
        "art-bayeux-harald-1066"
      ]
    },
    {
      "id": "valla-tjorn",
      "name": "Valla & Efja (Ävja), Tjörn",
      "region": "Tjörn, Bohuslän",
      "lat": 58.0462,
      "lng": 11.7154,
      "yearSpan": "1794 – 1915",
      "description": "Valla socken på östra Tjörn — hembygd för Anna Matilda Ottilia Olausson Roys släktgren på Efja (Ävja), Övre Bråland, Mellby mark och Munkerholm, inklusive båtsmannen Johan Svanberg (1798). Här vigdes Anna med Axel Ivar Johansson i september 1915.",
      "peopleIds": [
        "anna-tolleby",
        "karl-olausson-roy",
        "olaus-johansson-efja",
        "britta-maria-jonasdotter-efja",
        "johannes-johansson-mellby",
        "johan-svanberg",
        "britta-olsdotter-mellby",
        "jonas-mattsson-braland",
        "christina-andersdotter-braland",
        "cecilia-torbjornsdotter",
        "olof-svensson-odegardet",
        "borta-andersdotter-odegardet",
        "mathis-christensson-braland",
        "borta-persdotter-braland",
        "anders-christiansson-lind",
        "margareta-svensdotter-lind"
      ],
      "artifactIds": [
        "art-valla-kyrka",
        "art-vigsel-1915",
        "art-karl-roy-dop-1863"
      ]
    },
    {
      "id": "masthugget",
      "name": "Masthugget, Göteborg",
      "region": "Göteborg, Västergötland",
      "lat": 57.6974,
      "lng": 11.9362,
      "yearSpan": "1886 – 1930",
      "description": "Göteborgsstadsdelen Masthugget, där målaren Karl Olausson Roy och Josefina Matilda Svensdotter bodde med sina sex barn — och där farmors farmor Anna Matilda Ottilia Olausson Roy föddes den 1 september 1886.",
      "peopleIds": [
        "anna-tolleby",
        "karl-olausson-roy",
        "josefina-matilda-svensdotter"
      ],
      "artifactIds": [
        "art-masthugget",
        "art-anna-roy-dop-1886"
      ]
    },
    {
      "id": "pusula",
      "name": "Pusula (Hirvijoki Knapi)",
      "region": "Nyland, Finland",
      "lat": 60.473,
      "lng": 23.983,
      "yearSpan": "ca 1750 – 1857",
      "description": "Socknen Pusula i Nyland, Finland — hembygd för mormors mors (Väini Juliana Holmströms) troliga morslinje via släkterna Pusulin, Händell och Knapi (sekundärkälla via Geni, inväntar kyrkbokskontroll).",
      "peopleIds": [
        "henrik-johan-pusulin",
        "henrik-henriksson-pusula",
        "margareta-pusulin",
        "maria-simonsdotter-pusulin",
        "simon-jacobsson-handell",
        "anna-ericsdotter-knapi"
      ],
      "artifactIds": []
    },
    {
      "id": "prag",
      "name": "Prag (Pragborgen, Böhmen)",
      "region": "Böhmen, Tjeckien",
      "lat": 50.0909,
      "lng": 14.4005,
      "yearSpan": "ca 852 – 1092",
      "description": "Pragborgen — grundad av din anfader hertig Bořivoj I och Heliga Ludmila (Tjeckiens skyddshelgon) på 800-talet! Här regerade även Vratislav I, Boleslav I, Dobrawa av Böhmen (Polens kristnande 966), kung Vratislav II och Judit av Böhmen.",
      "peopleIds": [
        "borivoj-i-bohmen",
        "heliga-ludmila",
        "vratislav-i-bohmen",
        "boleslav-i-bohmen",
        "dobrawa-av-bohmen",
        "judit-av-bohmen",
        "vratislav-ii-bohmen",
        "judit-av-schweinfurt"
      ],
      "artifactIds": [
        "art-heliga-ludmila",
        "art-vratislav-ii-znojmo"
      ]
    },
    {
      "id": "magdeburg",
      "name": "Magdeburg & Quedlinburg (Sachsen)",
      "region": "Sachsen-Anhalt, Tyskland",
      "lat": 52.1205,
      "lng": 11.6276,
      "yearSpan": "ca 876 – 1063",
      "description": "Den ottonska kejsardynastins kärnland! Här verkade kung Henrik I Fågelfängaren, Heliga Matilda, Tysk-romerska rikets grundare kejsar Otto I den store (begravd i Magdeburgs domkyrka), kejsarinnan Adelheid och kejsar Otto II.",
      "peopleIds": [
        "henrik-fagelfangaren",
        "heliga-matilda",
        "kejsar-otto-i",
        "adelheid-av-burgund",
        "kejsar-otto-ii",
        "matilda-av-tyskland",
        "richeza-av-lothringen"
      ],
      "artifactIds": [
        "art-otto-i-den-store",
        "art-otto-ii-theophanu",
        "art-otto-theophanu-972",
        "art-otto-i-elfenben-968",
        "art-henrik-i-sigill",
        "art-adelheid-meissen"
      ]
    },
    {
      "id": "konstantinopel",
      "name": "Konstantinopel (Bysantinska riket)",
      "region": "Istanbul, Turkiet (då Bysans)",
      "lat": 41.0082,
      "lng": 28.9784,
      "yearSpan": "ca 955 – 991",
      "description": "Östromerska (Bysantinska) rikets huvudstad — hemstad för kejsarinnan Theophanu av Bysans (gift 972 i Rom med kejsar Otto II) samt hennes troliga föräldrar Konstantin Skleros och Sofia Phokaina. Här döptes även Heliga Olga av Kiev ca 957!",
      "peopleIds": [
        "theophanu-av-bysans",
        "konstantin-skleros",
        "sofia-phokaina"
      ],
      "artifactIds": [
        "art-otto-ii-theophanu",
        "art-otto-theophanu-972"
      ]
    }
  ],
  "artifacts": [
    {
      "id": "art-maneskold-vapen",
      "title": "Ätten Maaneskiolds vapensköld",
      "category": "heraldry",
      "type": "Heraldiskt vapen",
      "date": "1884 (litografi)",
      "year": 1594,
      "imageUrl": "assets/images/maneskold-vapen.jpg",
      "archiveRef": "Anders Thiset · Danmarks Adels Aarbog (1884)",
      "credit": "Anders Thiset · Danmarks Adels Aarbog (1884), Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:M%C3%A5neskiold_coat_of_arms.jpg",
      "summary": "Originalvapen för den dansk-norska och bohuslänska adelsätten Maaneskiold (Månesköld) från Anders Thisets klassiska Danmarks Adels Aarbog: en halvmåne i blått fält samt två harneskklädda armar med korslagda fanor som hjälmprydnad.",
      "peopleIds": [
        "peder-knutsson-maneskold",
        "knut-pedersson-maneskold",
        "jorgen-knutsson-maneskold",
        "knut-jorgensson-maneskold",
        "olof-knutsson-maneskold"
      ],
      "placeId": "olsnas",
      "compareWith": [
        "art-krumme-1362",
        "art-daa-vapen"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Halvmånen i skölden",
          "x": 0.5,
          "y": 0.72,
          "zoom": 2.3,
          "note": "Ättens namn Månesköld (Maaneskiold) togs av Peder Knutsson på 1500-talet efter halvmåneskölden."
        },
        {
          "id": "h2",
          "label": "Harneskarmar med fanor",
          "x": 0.5,
          "y": 0.24,
          "zoom": 2.3,
          "note": "Hjälmprydnaden med två korslagda blå-gula fältfanor speglar ättens krigar- och sjöofficersroll."
        }
      ],
      "parsedText": {
        "sv": "ÄTTEN MAANESKIOLD (MÅNESKÖLD)\n\nDansk-norsk adelsätt med sätesgården Olsnäs på Tjörn, antagen som släktnamn av amiralen och lagmannen Peder Knutsson (ca 1529–1607). Ej att förväxla med den uppländska ätten Månesköld af Seglinge eller medeltidens Magnus Minnesköld.",
        "notes": "Färglitografi av heraldikern Anders Thiset i Danmarks Adels Aarbog 1884."
      }
    },
    {
      "id": "art-krumme-1362",
      "title": "Ätten Krummes begravningsvapen",
      "category": "heraldry",
      "type": "Heraldiskt vapen · Kyrkofoto",
      "date": "1362 – 1600-tal",
      "year": 1362,
      "imageUrl": "assets/images/krumme-vapen.jpg",
      "archiveRef": "Gladhammars kyrka · Äldre svenska frälsesläkter",
      "credit": "OJH · Gladhammars kyrka, CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Coat_of_arms_of_Krumme,_Sweden.jpg",
      "summary": "Äkta foto av ett snidat trävapen (begravningsvapen) för den medeltida småländska högfrälsesläkten Krumme i Gladhammars kyrka. Skölden visar de säregna tandade gäddkäkarna — din äldsta säkra adelslinje på den svenska sidan tillbaka till Nils Krumme (1362) och Sven Bäk d.ä.",
      "peopleIds": [
        "nils-krumme",
        "gunhild-svensdotter",
        "sven-bak-da",
        "bjorn-nilsson-krumme",
        "kristina-bjornsdotter-krumme"
      ],
      "placeId": "finnveden",
      "compareWith": [
        "art-maneskold-vapen",
        "art-daa-vapen"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Tandade gäddkäkar i blå sköld",
          "x": 0.5,
          "y": 0.62,
          "zoom": 2.4,
          "note": "Ätten Krummes unika sköldmärke från Finnveden i Småland. Ordet 'krumme' betydde både krokig och högmodig."
        },
        {
          "id": "h2",
          "label": "Hjälm & hornprydnad",
          "x": 0.5,
          "y": 0.28,
          "zoom": 2.3,
          "note": "Snidat i trä som begravningsvapen (huvudbaner) i Gladhammars kyrka."
        }
      ],
      "parsedText": {
        "sv": "ÄTTEN KRUMME — FINNVEDEN, SMÅLAND (BELAGD FRÅN 1362)\n\nSläktkedja ner till din linje:\nSven Bäk d.ä. (tidigt 1300-tal) → Gunhild Svensdotter g.m. Nils Krumme (1362–1414) → Sven Bäk Nilsson (1410–1427) → Nils Svensson Krumme i Hjälmaryd (1441–1485) → Björn Nilsson Krumme (fogde i Stockholm 1491–1493) → Kristina Björnsdotter Krumme → Anne Pedersdotter → Peder Knutsson Månesköld.",
        "notes": "Det var efter mormor Kristina Björnsdotter som Peder Knutsson kallade sig Krumme i sin ungdom."
      }
    },
    {
      "id": "art-daa-vapen",
      "title": "Ätten Daas vapensköld",
      "category": "heraldry",
      "type": "Heraldiskt vapen",
      "date": "1890 (litografi)",
      "year": 1388,
      "imageUrl": "assets/images/daa-vapen.jpg",
      "archiveRef": "Anders Thiset · Danmarks Adels Aarbog (1890)",
      "credit": "Anders Thiset · Danmarks Adels Aarbog (1890), Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Coatofarms-Daa.jpg",
      "summary": "Den sönderjyska uradelsätten Daas vapen — en trappstegsformad röd tegelmur mot blått fält och påfågelfjäderprydda horn. Inkom i släktträdet via Else Jörgensdatter Daa (flyktingen till Västergötland) tillbaka till riddaren Henrik Daa 1388.",
      "peopleIds": [
        "henrik-daa",
        "claus-daa",
        "soren-daa",
        "erik-sorensen-daa",
        "jorgen-eriksen-daa",
        "else-jorgensdatter-daa"
      ],
      "placeId": "ravnstrup-sj",
      "compareWith": [
        "art-grubbe-vapen",
        "art-dufva-vapen"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Trappstegsmuren i skölden",
          "x": 0.48,
          "y": 0.72,
          "zoom": 2.3,
          "note": "Uradelsätten Daas klassiska sköldemärke, fört av riksrådet Claus Daa till Ravnstrup och amiralen Jørgen Eriksen Daa."
        },
        {
          "id": "h2",
          "label": "Påfågelfjädrarna på hjälmen",
          "x": 0.5,
          "y": 0.24,
          "zoom": 2.2,
          "note": "Tecknad av Anders Thiset i Danmarks Adels Aarbog 1890."
        }
      ],
      "parsedText": {
        "sv": "ÄTTEN DAA (1388–1600-TAL)\n\nHenrik Daa (riddare, nämnd 1388 & 1411) → Claus Daa till Ravnstrup (riksråd) → Søren Daa → Erik Sørensen Daa (d. 1539) → Jørgen Eriksen Daa (hovman & amiral, 1532–1598) → Else Jörgensdatter Daa (gift med Lars Håkansson Dufva).",
        "notes": "Öppnades i ditt släktträd genom Sture Svengrens genombrott 2003 kring Kerstin Larsdotter Dufva."
      }
    },
    {
      "id": "art-dufva-vapen",
      "title": "Ätten Dufva i Västergötlands vapen",
      "category": "heraldry",
      "type": "Heraldiskt vapen · Nr 183",
      "date": "1600-tal",
      "year": 1630,
      "imageUrl": "assets/images/dufva-vapen.png",
      "archiveRef": "Svenska adelns ättartavlor · Adliga ätten nr 183",
      "credit": "Wikimedia Commons · CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:COA_family_sv_Dufva_i_Vaestergoetland.png",
      "summary": "En vit duva stående på tre röda tegelstenar i blått fält — vapnet för adliga ätten Dufva i Västergötland (nr 183), som löste den 350 år gamla släktgåtan kring Kerstin Larsdotter Dufva.",
      "peopleIds": [
        "lars-hakansson-dufva",
        "kerstin-larsdotter-dufva"
      ],
      "placeId": "kartorp",
      "compareWith": [
        "art-dombok-1647",
        "art-daa-vapen"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Silverduvan på tre tegelstenar",
          "x": 0.5,
          "y": 0.56,
          "zoom": 2.0,
          "note": "Kerstin Larsdotter Dufvas far Lars Håkansson Dufva residerade på Kårtorp i Västergötland."
        }
      ],
      "parsedText": {
        "sv": "DUFVA I VÄSTERGÖTLAND (NR 183)\n\nSläktpärmen kallade felaktigt Knut Pederssons hustru 'Kjerstin Jörgensdotter Due'. År 2003 gjordes det mycket troligt via referat av Faurås härads dombok 1647 (och Elgenstierna tab. 3) att hon var Kerstin Larsdotter Dufva av denna västgötska ätt.",
        "notes": "Godkänd i Svenska adelns ättartavlor, supplement 2008."
      }
    },
    {
      "id": "art-grubbe-vapen",
      "title": "Ätten Grubbes vapensköld (1746)",
      "category": "heraldry",
      "type": "Träsnitt · Wapenbok",
      "date": "1746",
      "year": 1511,
      "imageUrl": "assets/images/grubbe-vapen.jpg",
      "archiveRef": "Sweriges Rikes Ridderskaps Och Adels Wapenbok (1746)",
      "credit": "Adels Wapenbok (1746), Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Grubbe-arms.jpg",
      "summary": "Historiskt träsnitt ur 1746 års adelsvapenbok för ätten Grubbe. Din anmoder Karen Nielsdatter Grubbe var en av Danmarks få kvinnliga länsherrar (bispelensman på Snedinge 1511), sondotter till Oluf Grubbe (nämnd 1418).",
      "peopleIds": [
        "karen-nielsdatter-grubbe",
        "niels-grubbe",
        "oluf-grubbe"
      ],
      "placeId": "snedinge",
      "compareWith": [
        "art-daa-vapen"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Sköld med stjärnor & vinge",
          "x": 0.5,
          "y": 0.66,
          "zoom": 2.2,
          "note": "Ätten Grubbes gamla adelsvapen i 1700-talets träsnitt."
        }
      ],
      "parsedText": {
        "sv": "ÄTTEN GRUBBE (1418–1511)\n\nOluf Grubbe (nämnd 1418–1440) → Niels Grubbe & Kirsten Hennekesdatter Bosendal (levde 1448) → Karen Nielsdatter Grubbe (bispelensman på Snedinge 1511, mor till Erik Sørensen Daa).",
        "notes": "Träsnitt ur 1746 års svenska vapenbok."
      }
    },
    {
      "id": "art-margareta-huitfeldt",
      "title": "Porträtt av Margareta Huitfeldt",
      "category": "heraldry",
      "type": "Oljemålning",
      "date": "1858 (efter 1600-talsförlaga)",
      "year": 1664,
      "imageUrl": "assets/images/margareta-huitfeldt.jpg",
      "archiveRef": "Gustav Brusewitz · Göteborgs stadsmuseum",
      "credit": "Gustav Brusewitz (1858), Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Margareta-Huitfeldt.jpg",
      "summary": "Porträtt av Margareta Huitfeldt (1608–1683) — systerdotterdotter till din anmoder Bodil Lauritsdotter Green! Margareta ärvde släktgården Sundsby säteri och donerade sin enorma förmögenhet till det som idag är Hvitfeldtska gymnasiet i Göteborg.",
      "peopleIds": [
        "bodil-lauritsdotter-green",
        "laurits-olausson-green"
      ],
      "placeId": "sundsby",
      "compareWith": [
        "art-sundsby"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Sundsbys arvtagerska",
          "x": 0.5,
          "y": 0.45,
          "zoom": 2.0,
          "note": "Via Bodil Greens syster Gudrun ärvde Margareta Huitfeldt Sundsby säteri på Mjörn."
        }
      ],
      "parsedText": {
        "sv": "MARGARETA HUITFELDT (1608–1683)\n\nEn av Nordens rikaste jordägare på 1600-talet. Kopplad direkt till din släkt via din anmoder Bodil Lauritsdotter Green (g.m. Peder Knutsson Månesköld) och deras gemensamma släktgård Sundsby säteri.",
        "notes": "Målad av Gustav Brusewitz 1858, förvaras vid Göteborgs stadsmuseum."
      }
    },
    {
      "id": "art-ulfeldt-vapen",
      "title": "Ätten Ulfeldts vapensköld (1884)",
      "category": "heraldry",
      "type": "Heraldiskt vapen",
      "date": "1884 (litografi)",
      "year": 1470,
      "imageUrl": "assets/images/ulfeldt-vapen.jpg",
      "archiveRef": "Anders Thiset · Danmarks Adels Aarbog (1884)",
      "credit": "Anders Thiset · Danmarks Adels Aarbog (1884), Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ulfeldt_coat_of_arms.jpg",
      "summary": "Den berömda danska högadelsätten Ulfeldts vapen — en röd bevingad ulv på silversköld. Inkommer i släktträdet via Inger Torbensdatter Presents mor Ellen Pallesdatter Ulfeldt (dotter till riksrådet Palle Andersen Ulfeldt).",
      "peopleIds": [
        "ellen-pallesdatter-ulfeldt",
        "palle-andersen-ulfeldt",
        "inger-torbensdatter-present"
      ],
      "placeId": "ravnstrup-sj",
      "compareWith": [
        "art-daa-vapen"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Den röda bevingade ulven",
          "x": 0.42,
          "y": 0.72,
          "zoom": 2.3,
          "note": "Riksrådet Palle Andersen Ulfeldt till Mullerup och Lundsgaard (ca 1436–efter 1528)."
        }
      ],
      "parsedText": {
        "sv": "ÄTTEN ULFELDT — VERIFIERAD LÄNK VIA INGER PRESENT\n\nPalle Andersen Ulfeldt (riksråd) & Regitze Olufsdatter Godov → Ellen Pallesdatter Ulfeldt (g.m. Torben Nielsen Present) → Inger Torbensdatter Present (g.m. Erik Sørensen Daa) → Jørgen Eriksen Daa → Else Daa → Kerstin Larsdotter Dufva.",
        "notes": "Färglitografi av Anders Thiset i Danmarks Adels Aarbog 1884."
      }
    },
    {
      "id": "art-boleslaw-i",
      "title": "Kung Bolesław I den tappre (Polens förste kung)",
      "category": "heraldry",
      "type": "Senare fantasibild (ej samtida porträtt)",
      "date": "1890 (avbildar 967–1025)",
      "year": 1025,
      "imageUrl": "assets/images/boleslaw-i.jpg",
      "archiveRef": "Jan Matejko · Poczet królów i książąt polskich",
      "credit": "Jan Matejko (1890), Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Boleslaus_I.jpg",
      "summary": "Polens allra förste krönte kung — Bolesław I Chrobry (967–1025), krönt påsken 1025! Avbildad av Jan Matejko med S:t Mauritius lans. Anfader (ca 90–95 %, egen bedömning) 33 generationer bakåt via Valdemar II Sejr, Sofia av Minsk, drottning Richeza av Polen och Bolesław III.",
      "peopleIds": [
        "boleslaw-i-polen",
        "mieszko-i-polen"
      ],
      "placeId": "krakow",
      "compareWith": [],
      "hotspots": [
        {
          "id": "h1",
          "label": "Polens första kungakrona · 1025",
          "x": 0.52,
          "y": 0.22,
          "zoom": 2.2,
          "note": "Krönt till Polens förste kung år 1025 — 33 generationer före utgångspersonen via Valdemar II Sejr, drottning Sofia av Minsk och drottning Richeza av Polen."
        },
        {
          "id": "h2",
          "label": "S:t Mauritius lans",
          "x": 0.25,
          "y": 0.42,
          "zoom": 2.3,
          "note": "Överlämnad av kejsar Otto III vid mötet i Gniezno år 1000."
        }
      ],
      "parsedText": {
        "sv": "BOLESŁAW I DEN TAPPRE (967–1025) — POLENS FÖRSTE KUNG (ANFADER, CA 90–95 %)\n\nHuvudvägen från Valdemar II Sejr:\nValdemar II Sejr (Gen 26) → Sofia av Minsk (27) → Richeza av Polen, drottning av Sverige (28) → Bolesław III (29) → Władysław I Herman (30) → Kasimir I (31) → Mieszko II (32) → Kung Bolesław I den tappre (Gen 33) → Hertig Mieszko I (Gen 34).",
        "notes": "Till skillnad från den gamla pärmens Birger Jarl-myt bygger detta spår på verklig europeisk adelsforskning."
      }
    },
    {
      "id": "art-jelling-runesten",
      "title": "Jellingstenarna · Gorm den gamle & Harald Blåtand (965)",
      "category": "heraldry",
      "type": "Runsten · UNESCO världsarv",
      "date": "ca 955 – 965",
      "year": 965,
      "imageUrl": "assets/images/jelling-runesten.jpg",
      "archiveRef": "Jelling, Jylland, Danmark · Danmarks dopattest",
      "credit": "Wikimedia Commons · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Harold_Bluetooths_and_Gorm_the_Olds_rune_stones_(9157863685)_(cropped).jpg",
      "summary": "De två världsberömda Jellingstenarna i Danmark: Gorm den gamles lilla runsten över drottning Thyra (första gången namnet Danmark nämns i landet) och sonen Harald Blåtands stora runsten från ca 965. Väl underbyggd linje (anfäder, ca 97 %, egen bedömning) via Valdemar II Sejr, hertig Knud, Skarsholm, Galen, Bille och Present.",
      "peopleIds": [
        "gorm-den-gamle",
        "harald-blatand",
        "sven-tveskagg",
        "valdemar-i-danmark"
      ],
      "placeId": "jelling",
      "compareWith": [
        "art-olof-skotkonung-mynt",
        "art-karl-den-store"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Harald Blåtands stora sten (965)",
          "x": 0.35,
          "y": 0.5,
          "zoom": 2.0,
          "note": "'Harald kung lät göra detta minnesmärke efter Gorm sin far och Thyra sin mor — den Harald som vann sig hela Danmark och Norge och gjorde danerna kristna.'"
        },
        {
          "id": "h2",
          "label": "Gorm den gamles sten",
          "x": 0.72,
          "y": 0.62,
          "zoom": 2.2,
          "note": "Reste ca 955 över hustrun Thyra, kallad 'tanmarkar but' (Danmarks bot)."
        }
      ],
      "parsedText": {
        "sv": "JELLINGSTENARNA (CA 955–965) — ANFÄDER (CA 97 %, EGEN BEDÖMNING)\n\nHuvudvägen från Valdemar II Sejr (Gen 26) bakåt:\nValdemar II Sejr (Gen 26) → Kung Valdemar I den store (Gen 27) → Knud Lavard (Gen 28) → Erik Ejegod (Gen 29) → Sven Estridsen (Gen 30) → Estrid Svensdotter (Gen 31) → Sven Tveskägg (Gen 32) → Harald Blåtand (Gen 33) → Gorm den gamle (Gen 34).\n\nKällnotis: Huvudvägen går via Present → Bille → Galen → Skarsholm → hertig Knud → Valdemar II Sejr (ca 97 %).",
        "notes": "Foto av båda Jellingstenarna i sina skyddande glasmontrar, Public domain."
      }
    },
    {
      "id": "art-karl-den-store",
      "title": "Kejsar Karl den store · Albrecht Dürer (1512)",
      "category": "heraldry",
      "type": "Senare fantasibild (ej samtida porträtt)",
      "date": "1512 (avbildar 747–814)",
      "year": 800,
      "imageUrl": "assets/images/karl-den-store-durer.jpg",
      "archiveRef": "Germanisches Nationalmuseum, Nürnberg · Kröningsregalierna",
      "credit": "Albrecht Dürer (1512) · Wikimedia Commons, CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Duerer_Karl_der_Grosse.jpg",
      "summary": "Albrecht Dürers berömda oljeporträtt från 1512 av kejsar Karl den store (747/748–814) i tysk-romersk kejsarkrona med riksäpplet och rikssvärdet. Generation 40 via den nya troliga huvudvägen (Bolesław III → Böhmen → Schweinfurt → Kinziggau → Vermandois). Observera: Albrecht Dürers målning från 1512 är en senare fantasibild, ej samtida porträtt.",
      "peopleIds": [
        "karl-den-store"
      ],
      "placeId": "aachen",
      "compareWith": [
        "art-jelling-runesten"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Tysk-romerska kejsarkronan",
          "x": 0.5,
          "y": 0.16,
          "zoom": 2.3,
          "note": "Karl den store kröntes till västerlandets förste kejsare på juldagen år 800 i Rom."
        },
        {
          "id": "h2",
          "label": "Riksvapnen (kejsarörn & liljor)",
          "x": 0.8,
          "y": 0.16,
          "zoom": 2.4,
          "note": "Tyska riksörnen och franska liljorna — symboler för att både Frankrike och Tyskland sprang ur hans rike."
        }
      ],
      "parsedText": {
        "sv": "KARL DEN STORE (747/748–814) — TROLIG HUVUDVÄG (GEN 40)\n\nHuvudvägen (märkt Trolig eftersom två mellanled kring Kinziggau/Vermandois är omstridda i forskningen):\nBolesław III (Gen 29) → Judit av Böhmen (30) → Vratislav II (31) → Judit av Schweinfurt (32) → Gerberga (33) → Heribert i Kinziggau (34, omstridd) → N.N. av Vermandois (35, Flodoard 946) → Heribert I av Vermandois (36) → Pippin (37) → Bernhard av Italien (38) → Pippin av Italien (39) → Kejsar Karl den store (Gen 40).",
        "notes": "Albrecht Dürer målade porträttet för staden Nürnberg 1512."
      }
    },
    {
      "id": "art-olof-skotkonung-mynt",
      "title": "Olof Skötkonungs silvermynt (Sigtuna ca 995)",
      "category": "heraldry",
      "type": "Vikingatida silvermynt",
      "date": "ca 995 – 1020",
      "year": 995,
      "imageUrl": "assets/images/olof-skotkonung-mynt.jpg",
      "archiveRef": "Sigtuna myntverk · Sveriges första mynt",
      "credit": "Wikimedia Commons · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Olaf_Scotking_of_Sweden_coin_c_1030.jpg",
      "summary": "Ett äkta vikingatida silvermynt präglat i Sigtuna av Sveriges förste kristne kung Olof Skötkonung (med omskriften OLFA REX ON SIDEI). Via dottern Ingegerd Olofsdotter, Jaroslav den vise och Ingeborg av Kiev länkas han till Valdemar I den store och Valdemar II Sejr (anfader, ca 90 %, egen bedömning).",
      "peopleIds": [
        "olof-skotkonung",
        "erik-segersall",
        "ingegerd-olofsdotter"
      ],
      "placeId": "sigtuna",
      "compareWith": [
        "art-jaroslav-ingegerd-fresk",
        "art-boleslaw-i"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Kungen i profil",
          "x": 0.5,
          "y": 0.52,
          "zoom": 2.2,
          "note": "Sveriges allra första myntning startade i Sigtuna ca 995 under Olof Skötkonung."
        },
        {
          "id": "h2",
          "label": "Omskriften · OLFA REX",
          "x": 0.24,
          "y": 0.3,
          "zoom": 2.5,
          "note": "Präglat med text som anger Olof som kung i Sigtuna."
        }
      ],
      "parsedText": {
        "sv": "OLOF SKÖTKONUNG — SVERIGES FÖRSTA MYNT (SIGTUNA CA 995)\n\nHuvudvägen via Valdemar II Sejr och Kievriket (anfader, ca 90 %, egen bedömning):\nValdemar II Sejr (Gen 26) ← Valdemar I den store (27) ← Ingeborg av Kiev (28) ← Mstislav I (29) ← Vladimir Monomach (30) ← Vsevolod I (31) ← Jaroslav den vise & Ingegerd Olofsdotter (32) ← Kung Olof Skötkonung (Gen 33) ← Kung Erik Segersäll (Gen 34).",
        "notes": "Äkta vikingatida myntfynd, Public domain."
      }
    },
    {
      "id": "art-jaroslav-ingegerd-fresk",
      "title": "1000-talsfresk i Sofiakatedralen i Kiev",
      "category": "heraldry",
      "type": "Medeltida fresk · 1000-tal",
      "date": "1040-tal",
      "year": 1045,
      "imageUrl": "assets/images/jaroslav-ingegerd-fresk.jpg",
      "archiveRef": "Sofiakatedralen i Kiev · Jaroslav den vises familj",
      "credit": "Google Art Project · Sofiakatedralen i Kiev, Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Princely_group_portrait._South_wall_of_the_nave._-_Google_Art_Project.jpg",
      "summary": "Äkta väggfresk från 1000-talet i Sofiakatedralen i Kiev, som avbildar storfurst Jaroslav den vises och svenska prinsessan Ingegerd Olofsdotters kungliga familj i bysantinsk-rysk prakt.",
      "peopleIds": [
        "jaroslav-den-vise",
        "ingegerd-olofsdotter"
      ],
      "placeId": "kiev",
      "compareWith": [
        "art-olof-skotkonung-mynt"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Furstebarnen med vaxljus",
          "x": 0.68,
          "y": 0.45,
          "zoom": 2.2,
          "note": "En nästan 1000 år gammal samtida avbildning av Jaroslavs och Ingegerds familj!"
        }
      ],
      "parsedText": {
        "sv": "SOFIAKATEDRALEN I KIEV — 1000-TALSFRESK\n\nJaroslav den vise och Olof Skötkonungs dotter Ingegerd (helgonförklarad som S:ta Anna) lät måla sin familj på väggarna i Sofiakatedralen. Via sonen Vsevolod I, sonsonen Vladimir Monomach och sonsonssonen Mstislav I gifte sig deras ättling Ingeborg av Kiev med Knud Lavard — och blev mor till Valdemar den store och farmor till Valdemar II Sejr.",
        "notes": "Originalfresk bevarad i Sofiakatedralen i Kiev, Ukraina."
      }
    },
    {
      "id": "art-beck-friis-vapen",
      "title": "Ätten Beck-Friis snidade vapensköld",
      "category": "heraldry",
      "type": "Heraldiskt trävapen · väl belagt",
      "date": "1600–1700-tal",
      "year": 1550,
      "imageUrl": "assets/images/beck-friis-vapen.jpg",
      "archiveRef": "Joachim Becks ättlingar · Svenska grevliga ätten Beck-Friis",
      "credit": "Wikimedia Commons · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vapen_Beck-Friis.jpg",
      "summary": "Snidat och förgyllt adelsvapen för ätten Beck-Friis — ättlingar till din väl belagda förfader, den danske kunglige rentemestern Joachim Beck (ca 1500–1572) på Førslevgaard och hans hustru Anne Jacobsdatter Ravensberg!",
      "peopleIds": [
        "joachim-beck",
        "anne-ravensberg",
        "kirsten-joachimsdatter-beck"
      ],
      "placeId": "ravnstrup-sj",
      "compareWith": [
        "art-daa-vapen",
        "art-dufva-vapen"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Liljan & stormstegen",
          "x": 0.5,
          "y": 0.56,
          "zoom": 2.2,
          "note": "Joachim Becks ätt lever vidare i Sverige som den berömda skånska grevliga ätten Beck-Friis."
        }
      ],
      "parsedText": {
        "sv": "JOACHIM BECK (CA 1500–1572) & ÄTTEN BECK-FRIIS\n\nKunglig rentemester under Kristian III och Fredrik II (1539–1569). Begravd med hustrun Anne Jacobsdatter Ravensberg (d. 23 juni 1573) under deras bevarade gravsten i Førslev Kirke på Själland.",
        "notes": "Väl belagt i Dansk Biografisk Leksikon och Danmarks Adels Aarbog."
      }
    },
    {
      "id": "art-kinne-vedum",
      "title": "Kinne-Vedums medeltidskyrka, Västergötland",
      "category": "places",
      "type": "Platsfoto · Dufvas gravkyrka",
      "date": "1100-tal (gravsättning 1647)",
      "year": 1647,
      "imageUrl": "assets/images/kinne-vedum-kyrka.jpg",
      "archiveRef": "Kinne-Vedums socken, Västergötland · Kårtorp",
      "credit": "Wikimedia Commons · CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kinne-Vedums_kyrka.jpg",
      "summary": "Den vackra 1100-talskyrkan i huggen sandsten i Kinne-Vedum, Västergötland — sockenkyrka för Kårtorps säteri. Här begravdes Lars Håkansson Dufva (son till Håkan Larsson, adlad 1594 av kung Sigismund) år 1647 med sin målade vapensköld (L.H.S.D.).",
      "peopleIds": [
        "lars-hakansson-dufva",
        "hakan-larsson-dufva",
        "kerstin-larsdotter-dufva"
      ],
      "placeId": "kartorp",
      "compareWith": [
        "art-dufva-vapen",
        "art-stenkyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Medeltidskyrkan från 1100-talet",
          "x": 0.52,
          "y": 0.62,
          "zoom": 2.1,
          "note": "Här vilade Kerstin Larsdotter Dufvas far Lars Håkansson Dufva från 1647."
        }
      ],
      "parsedText": {
        "sv": "KINNE-VEDUMS KYRKA, VÄSTERGÖTLAND\n\nSockenkyrka för Kårtorp, där Håkan Larsson (adlad Dufva 1594 av kung Sigismund) och sonen Lars Håkansson Dufva (introducerad på Riddarhuset 1632, d. 1647) hade sitt säte.",
        "notes": "Väl belagt i Gustaf Elgenstiernas Svenska adelns ättartavlor."
      }
    },
    {
      "id": "art-bohus-1713",
      "title": "Bohus fästning & Kungälv · Kopparstick 1713",
      "category": "places",
      "type": "Kopparstick · Suecia Antiqua",
      "date": "1713",
      "year": 1592,
      "imageUrl": "assets/images/bohus-suecia.jpg",
      "archiveRef": "Johannes van den Aveelen · Suecia Antiqua et Hodierna",
      "credit": "Johannes van den Aveelen (1713) · Suecia Antiqua, Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Suecia_3-114_;_Bohus1713.jpg",
      "summary": "Samtida kopparstick av Bohus fästning och Kungälv (Arx Bahusia cum Oppido Kongelf). Här tjänstgjorde din förfader Peder Knutsson Månesköld som kommendant år 1592 — och drygt sextio år senare sårades hans sonson kapten Peder i strid vid samma murar.",
      "peopleIds": [
        "peder-knutsson-maneskold"
      ],
      "placeId": "bohus",
      "compareWith": [
        "art-maneskold-vapen",
        "art-sundsby"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Bohus fästning på klippön",
          "x": 0.67,
          "y": 0.46,
          "zoom": 2.8,
          "note": "Peder Knutsson Månesköld utsågs till kommendant på Bohus slott 1592."
        },
        {
          "id": "h2",
          "label": "Staden Kungälv vid älven",
          "x": 0.28,
          "y": 0.56,
          "zoom": 2.6,
          "note": "Bara några kilometer norr om Surte, där din familj kom att bo nästan 400 år senare!"
        }
      ],
      "parsedText": {
        "sv": "ARX BAHUSIA CUM OPPIDO KONGELF (1713)\n\nUr Erik Dahlberghs praktverk Suecia Antiqua et Hodierna, graverat av Johannes van den Aveelen. Bohus fästning var nyckeln till Bohuslän och låg precis intill Göta älv — bara ett stenkast från Surte.",
        "notes": "Originalkopparsticket är i Public Domain."
      }
    },
    {
      "id": "art-portratt-1606",
      "title": "S:ta Marie kapell på Kållandsö (arkivfoto)",
      "category": "places",
      "type": "Historiskt kyrkofoto",
      "date": "1900-talets början (kapell från 1600-tal)",
      "year": 1606,
      "imageUrl": "assets/images/sankta-marie-kapell.jpg",
      "archiveRef": "Bertil Berthelson · Riksantikvarieämbetet (KMB)",
      "credit": "Bertil Berthelson · Riksantikvarieämbetet, Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Otterstad,_Sankta_Marie_kapell_-_KMB_-_16000200165007.jpg",
      "summary": "Äldre arkivfoto från Riksantikvarieämbetet av S:ta Marie kapell på Kållandsö i Vänern. Inne i detta kapell hänger än i dag det autentiska oljeporträttet från 1606 som avbildar din 11-faldige farfars/morfars far Peder Knutsson Månesköld iförd mantel!",
      "peopleIds": [
        "peder-knutsson-maneskold"
      ],
      "placeId": "kallandso",
      "compareWith": [
        "art-maneskold-vapen",
        "art-stenkyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "S:ta Marie kapell · Kållandsö",
          "x": 0.48,
          "y": 0.52,
          "zoom": 2.2,
          "note": "Öppet besöksmål i Lidköping — här kan du fotografera det äkta oljeporträttet från 1606 vid ett framtida besök!"
        }
      ],
      "parsedText": {
        "sv": "S:TA MARIE KAPELL, OTTERSTADS SOCKEN, KÅLLANDSÖ\n\nI kapellet förvaras det samtida oljeporträttet från år 1606 av Peder Knutsson Månesköld (ca 1529–1607). Porträttet visar honom iförd mantel och nämns bl.a. i Personhistorisk tidskrift (1989).",
        "notes": "Historiskt foto av Bertil Berthelson ur Riksantikvarieämbetets kulturmiljöbild (Public domain)."
      }
    },
    {
      "id": "art-sundsby",
      "title": "Sundsby säteri på Mjörn, Tjörn",
      "category": "places",
      "type": "Platsfoto · Sätesgård",
      "date": "1530-tal – idag",
      "year": 1532,
      "imageUrl": "assets/images/sundsby-sateri.jpg",
      "archiveRef": "Valla socken, Tjörn · Ätten Greens säteri",
      "credit": "Bulver · Wikimedia Commons, CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sundsby_s%C3%A4teri.jpg",
      "summary": "Ätten Greens anrika säteri på Mjörn vid Tjörn. Här föddes Bodil Lauritsdotter Green (ca 1530–35) och hennes bror rikskanslern Anders Green. Än i dag finns den medeltida stenkällaren kvar under mangårdsbyggnaden och säteriet är ett populärt besöksmål!",
      "peopleIds": [
        "bodil-lauritsdotter-green",
        "laurits-olausson-green",
        "benta-jernskjegg-baden"
      ],
      "placeId": "sundsby",
      "compareWith": [
        "art-margareta-huitfeldt",
        "art-stenkyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Den gamla stenkällaren",
          "x": 0.46,
          "y": 0.68,
          "zoom": 2.4,
          "note": "Källarvalven minner om 1500- och 1600-talets stormaktstid på Sundsby."
        }
      ],
      "parsedText": {
        "sv": "SUNDSBY SÄTERI, MJÖRN (TJÖRN)\n\nHem för lagmannen Laurits Olausson och Benta Jernskjegg-Baden samt deras barn Bodil (din anmoder), Anders Green (Norges rikskansler) och Gudrun (mormor till Margareta Huitfeldt).",
        "notes": "Öppet besöksmål på Tjörn med kafé och historiska vandringsleder."
      }
    },
    {
      "id": "art-stenkyrka",
      "title": "Stenkyrka kyrka på Tjörn",
      "category": "places",
      "type": "Platsfoto · Släktens sockenkyrka",
      "date": "1607 – 1900-tal",
      "year": 1607,
      "imageUrl": "assets/images/stenkyrka-kyrka.jpg",
      "archiveRef": "Stenkyrka socken, Tjörn · Bohuslän",
      "credit": "Wikimedia Commons, CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Stenkyrka_kyrka,_Tj%C3%B6rn.JPG",
      "summary": "Släktens centrala sockenkyrka på Tjörn genom mer än 350 år — från Peder Knutsson Månesköld (som 1607 begravdes under altaret i gamla kyrkan i släktens gravkor med vapenprydda ekkistor) ner till Tolleby-generationerna.",
      "peopleIds": [
        "peder-knutsson-maneskold",
        "axel-ivar-johansson",
        "niklas-albin-johansson",
        "johan-nilsson"
      ],
      "placeId": "stenkyrka",
      "compareWith": [
        "art-sundsby",
        "art-dragsmark"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Stenkyrka sockenkyrka",
          "x": 0.45,
          "y": 0.5,
          "zoom": 2.0,
          "note": "Sockenkyrka för Olsnäs, Sunna och Tolleby."
        }
      ],
      "parsedText": {
        "sv": "STENKYRKA KYRKA, TJÖRN\n\nI Stenkyrka gamla kyrka hade ätten Månesköld sitt gravkor under altaret. Samma socken rymde gårdarna Olsnäs, Sunna och Tolleby där minst tio generationer av din släkt levde.",
        "notes": "Foto via Wikimedia Commons."
      }
    },
    {
      "id": "art-dragsmark",
      "title": "Dragsmarks klosterruin",
      "category": "places",
      "type": "Platsfoto · Medeltida kloster",
      "date": "1601 (dokumentkistan)",
      "year": 1601,
      "imageUrl": "assets/images/dragsmarks-kloster.jpg",
      "archiveRef": "Dragsmark, Bohuslän",
      "credit": "Harri Blomberg · Wikimedia Commons, CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dragsmarks_kloster,_den_14_juli_2006,_bild_10.JPG",
      "summary": "Ruinerna av det medeltida premonstratenserklostret i Dragsmark. Hit red Peder Knutsson Månesköld och hans svåger rikskanslern Anders Green år 1601 på den danske kungens uppdrag för att hämta en historisk dokumentkista.",
      "peopleIds": [
        "peder-knutsson-maneskold"
      ],
      "placeId": "dragsmark",
      "compareWith": [
        "art-bohus-1713"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Klosterruinens stenmurar",
          "x": 0.5,
          "y": 0.5,
          "zoom": 2.0,
          "note": "Platsen för kungens arkivuppdrag 1601."
        }
      ],
      "parsedText": {
        "sv": "DRAGSMARKS KLOSTER (1601)\n\nPå uppdrag av kung Kristian IV besökte Peder Knutsson Månesköld och svågern Anders Green klostret i Dragsmark år 1601 för att omhänderta en kista med gamla brev och handlingar.",
        "notes": "Foto av klosterruinen 2006."
      }
    },
    {
      "id": "art-soro",
      "title": "Sorø Akademi · 1800-talsgravyr",
      "category": "places",
      "type": "Historisk gravyr",
      "date": "1800-tal (akademi från 1586)",
      "year": 1600,
      "imageUrl": "assets/images/soro-akademi.jpg",
      "archiveRef": "Theodor Siersted · Sorø, Själland",
      "credit": "Theodor Siersted · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sor%C3%B8_Akademi.jpg",
      "summary": "Historisk gravyr av den anrika adelsakademin i Sorø på Själland. Här studerade Knut Pedersson Månesköld juridik kring år 1600 — och ett halvsekel senare skickades även hans unga söner Peder och Jörgen hit under sin landsflykt undan styvfadern Peder Krabbe.",
      "peopleIds": [
        "knut-pedersson-maneskold",
        "jorgen-knutsson-maneskold"
      ],
      "placeId": "soro",
      "compareWith": [
        "art-dragsholm"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Akademibyggnaden vid Sorø sjö",
          "x": 0.45,
          "y": 0.48,
          "zoom": 2.2,
          "note": "Två generationer Månesköld läste vid Sorø akademi."
        }
      ],
      "parsedText": {
        "sv": "SORØ AKADEMI, SJÄLLAND\n\nGrundat 1586 som Danmarks främsta skola för unga adelsmän. Både Knut Pedersson Månesköld och sönerna Peder & Jörgen har koppling till akademin.",
        "notes": "Gravyr av Theodor Siersted (Public domain)."
      }
    },
    {
      "id": "art-dragsholm",
      "title": "Dragsholm Slot på Själland",
      "category": "places",
      "type": "Platsfoto · Fästning & slott",
      "date": "1626 – 1632",
      "year": 1626,
      "imageUrl": "assets/images/dragsholm-slot.jpg",
      "archiveRef": "Odsherred, Själland, Danmark",
      "credit": "Bococo · Wikimedia Commons, CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:11-10-01-c7_Dragsholm_slotskirke_(Odsherred).jpg",
      "summary": "Det medeltida statsfängelset Dragsholm Slot. Här spärrades Peder Knutssons son Isak Månesköld in 1626 efter svensksympatier och bondeuppvigling i Bohuslän — han rymde dramatiskt 1630, greps igen 1631 och avled här den 30 mars 1632.",
      "peopleIds": [
        "peder-knutsson-maneskold"
      ],
      "placeId": "kopenhamn",
      "compareWith": [
        "art-vardohus"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Slottets medeltida borggård",
          "x": 0.5,
          "y": 0.52,
          "zoom": 2.0,
          "note": "Dragsholm var känt som ett av Danmark-Norges hårdaste adelsfängelser."
        }
      ],
      "parsedText": {
        "sv": "DRAGSHOLM SLOT — ISAK MÅNESKÖLDS FÄNGELSE (1626–1632)\n\nIsak Månesköld, tidigare fartygschef och löjtnant på amiralskeppet Gideon, miste sina gods 1624 och fängslades på Dragsholm 1626. Efter en spektakulär rymning 1630 återfängslades han 1631 och dog där 1632.",
        "notes": "Foto från borggården vid Dragsholm."
      }
    },
    {
      "id": "art-vardohus",
      "title": "Vardøhus festning i Finnmark",
      "category": "places",
      "type": "Platsfoto · Ishavsfästning",
      "date": "1590-tal – 1603",
      "year": 1601,
      "imageUrl": "assets/images/vardohus-festning.jpg",
      "archiveRef": "Vardø, Finnmark, Nordnorge",
      "credit": "Risto Varhe · Wikimedia Commons, CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:An_old_cannon_in_Vard%C3%B6_fortress_Norway,_july_2005_-_panoramio.jpg",
      "summary": "Världens nordligaste fästning vid Barents hav! Både Peder Knutsson Månesköld och hans äldste son Olav (kommendant 1601–1603) hade hela Finnmarken med Vardø slott i förläning från den dansk-norske kungen.",
      "peopleIds": [
        "peder-knutsson-maneskold"
      ],
      "placeId": "vardo",
      "compareWith": [
        "art-bohus-1713"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Fästningsporten & vallarna",
          "x": 0.65,
          "y": 0.52,
          "zoom": 2.2,
          "note": "Härifrån styrde Peder och Olav Månesköld kronans intressen längst uppe vid Ishavet."
        }
      ],
      "parsedText": {
        "sv": "VARDØHUS FESTNING, FINNMARK\n\nFrån Bohuslän och Halland ända upp till 70:e breddgraden vid Ishavet sträckte sig Peder Knutsson Måneskölds och sonen Olavs ämbeten.",
        "notes": "Foto från Vardøhus fästning, Finnmark."
      }
    },
    {
      "id": "art-vastanfjard-kyrka",
      "title": "Västanfjärds gamla träkyrka (1759)",
      "category": "places",
      "type": "Platsfoto · Åbolands skärgård",
      "date": "1759 – 1969",
      "year": 1920,
      "imageUrl": "assets/images/vastanfjard-kyrka.jpg",
      "archiveRef": "Västanfjärd, Kimitoön, Finland",
      "credit": "Wikimedia Commons, CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:V%C3%A4stanfj%C3%A4rd_gamla_kyrka.jpg",
      "summary": "Den röda 1700-talskyrkan med klockstapel i mormor Eira Violas hembygd Västanfjärd på Kimitoön i Åbolands svenskspråkiga skärgård — där släkten Henriksson levde på Galtarby Norrgård i generationer.",
      "peopleIds": [
        "eira-viola-henriksson",
        "gustaf-edvin-henriksson",
        "vaini-juliana-holmstrom",
        "samuel-henriksson",
        "andrietta-maria-johansdotter"
      ],
      "placeId": "vastanfjard",
      "compareWith": [
        "art-vastanfjard-1936",
        "art-orum-kirke"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Träkyrkan från 1759–1760",
          "x": 0.45,
          "y": 0.5,
          "zoom": 2.0,
          "note": "Hjärtat i den svenskspråkiga skärgårdsförsamlingen Västanfjärd."
        },
        {
          "id": "h2",
          "label": "Klockstapeln",
          "x": 0.84,
          "y": 0.5,
          "zoom": 2.3,
          "note": "På Västanfjärds nya begravningsplats jordfästes mormors mor Väini Juliana den 26 januari 1969."
        }
      ],
      "parsedText": {
        "sv": "VÄSTANFJÄRD, KIMITOÖN (ÅBOLAND)\n\nHembygd för Samuel Henriksson (1854–1905), Andrietta Maria Johansdotter (1858–1924), Gustaf Edvin & Väini Juliana Henriksson och deras 16 barn — däribland mormor Eira Viola (f. 29 dec 1936). Här vigdes även Andrietta Marias föräldrar Johan Johansson och Edla Gustava Fagerström den 20 juni 1858.",
        "notes": "Västanfjärds gamla kyrka uppfördes 1759–1760."
      }
    },
    {
      "id": "art-kimito-kyrka",
      "title": "Kimito medeltida stenkyrka (1460-tal)",
      "category": "places",
      "type": "Platsfoto · Moderförsamlingen 1699",
      "date": "ca 1650 – 1754",
      "year": 1699,
      "imageUrl": "assets/images/kimito-kyrka.jpg",
      "archiveRef": "Kimito (Kemiö), S:t Andreas kyrka, Åboland, Finland",
      "credit": "Wikimedia Commons · CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kemi%C3%B6_church.jpg",
      "summary": "Kimito mäktiga medeltida gråstenskyrka (S:t Andreas kyrka från 1460-talet) var moderförsamling för hela Kimitoön. I dess äldsta husförhörslängd 1699–1716 framträder mormors äldsta källbelagda förfäder ända från mitten av 1600-talet — Erik Olofsson (d. 1715) på Tynglax, Matts Mattsson & Elin Eriksdotter i Dalen samt Pehr & Lisa Jöransdotter i Öfver Ölmås!",
      "peopleIds": [
        "erik-olofsson-tynglax",
        "lars-eriksson-tynglax",
        "henrik-larsson-tynglax",
        "matts-mattsson-dalen",
        "johan-mattsson-dalen",
        "pehr-olmas",
        "gabriel-pehrsson-olmas",
        "johan-gabrielsson-kimito",
        "lisa-andersdotter-kimito"
      ],
      "placeId": "kimito",
      "compareWith": [
        "art-dragsfjard-kyrka",
        "art-vastanfjard-kyrka",
        "art-hitis-kyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Gråstenskyrkan från 1460-talet",
          "x": 0.5,
          "y": 0.5,
          "zoom": 2.0,
          "note": "Här döptes Henrik Larsson från Tynglax 1704 och här vigdes Johan Gabrielsson & Galtarby Norrgård-dottern Lisa Andersdotter 1754!"
        }
      ],
      "parsedText": {
        "sv": "KIMITO MODERFÖRSAMLING (KYRKBÖCKER FRÅN 1695–1699)\n\n• 1699–1716 (Rippikirja JK598): Erik Olofsson (d. 1715 under Stora ofreden) & sonen Lars Eriksson på Tynglax Wästergård; Matts Mattsson & Elin Eriksdotter i Dalen; Pehr & Lisa Jöransdotter i Öfver Ölmås.\n• 24 jan 1704: Henrik Larsson (Tynglax) döps här.\n• 3 mar 1754: Johan Gabrielsson (Öfver Ölmås) vigs med bonddottern Lisa Andersdotter från Galtarby Norrgård — gården som ättlingarna återvände till på 1880-talet!",
        "notes": "Samtliga uppgifter är lästa direkt i SSHY:s digitaliserade kyrkböcker för Kimito & Dragsfjärd."
      }
    },
    {
      "id": "art-dragsfjard-kyrka",
      "title": "Dragsfjärds kyrka (1755), Kimitoön",
      "category": "places",
      "type": "Platsfoto · Mormors kyrksocken",
      "date": "1734 – 1860",
      "year": 1755,
      "imageUrl": "assets/images/dragsfjard-kyrka.jpg",
      "archiveRef": "Dragsfjärd, Kimitoön, Åboland, Finland",
      "credit": "Esquilo · Wikimedia Commons, CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dragsfj%C3%A4rds_kyrka.jpg",
      "summary": "Dragsfjärds klassiska röda korskyrka i trä färdigställdes 1755 — samma år som din förfader Johan Eriksson i Tynglax döptes här! I denna kyrka vigdes 61-årige Samuels föräldrar på skottdagen 1844 och här döptes både Samuel Henriksson (1854) och Andrietta Maria Johansdotter (1858).",
      "peopleIds": [
        "samuel-henriksson",
        "andrietta-maria-johansdotter",
        "henrik-eriksson-stusnas",
        "lovisa-danielsdotter",
        "johan-johansson-tynglax",
        "johan-eriksson-tynglax"
      ],
      "placeId": "dragsfjard",
      "compareWith": [
        "art-vastanfjard-kyrka",
        "art-hitis-kyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Korskyrkan från 1753–1755",
          "x": 0.5,
          "y": 0.48,
          "zoom": 2.0,
          "note": "Samtliga fem nyupptäckta generationer i Stusnäs, Tynglax, Björkboda och Lill-Finnhova tillhörde denna församling."
        }
      ],
      "parsedText": {
        "sv": "DRAGSFJÄRDS KYRKA (1755) — KIMITOÖN, ÅBOLAND\n\nSockenkyrka för gårdarna Stusnäs, Tynglax Westergård, Björkboda Nybondas, Lill-Finnhova och Genböle.\n• 1755: Johan Eriksson (Tynglax) döps samma år kyrkan invigs.\n• 29 feb 1844: Skottdagsvigsel mellan Henrik Eriksson och Lovisa Danielsdotter.\n• 2 feb 1854 & 12 dec 1858: Samuel Henriksson och Andrietta Maria Johansdotter döps här.",
        "notes": "Uppgifterna är direktlästa ur SSHY:s digitaliserade kyrkböcker för Dragsfjärd 1730–1885."
      }
    },
    {
      "id": "art-hitis-kyrka",
      "title": "Hitis träkyrka (1686) i ytterskärgården",
      "category": "places",
      "type": "Platsfoto · Åbolands ytterskärgård",
      "date": "1771 – 1826",
      "year": 1804,
      "imageUrl": "assets/images/hitis-kyrka.jpg",
      "archiveRef": "Hitis (Hiittinen), Kimitoön, Åboland, Finland",
      "credit": "Vnnen · Wikimedia Commons, CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hitis_kyrka.jpg",
      "summary": "En av Finlands äldsta bevarade träkyrkor (byggd 1686) långt ute i Åbolands ytterskärgård! Hit rodde och seglade bönderna från Hitis Nybondas och grannön Bolax för att döpa Isak Henriksson Fagerström (1804) och Eva Eriksdotter (1809).",
      "peopleIds": [
        "isak-fagerstrom",
        "eva-eriksdotter-bolax",
        "henrik-mattsson-hitis",
        "erik-svensson-bolax"
      ],
      "placeId": "hitis",
      "compareWith": [
        "art-dragsfjard-kyrka",
        "art-vastanfjard-kyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Hitis kyrka från 1686",
          "x": 0.48,
          "y": 0.5,
          "zoom": 2.0,
          "note": "Här döptes Isak Henriksson (23 dec 1804) och Eva Eriksdotter från Bolax (5 nov 1809) före flytten till Västanfjärd 1826."
        }
      ],
      "parsedText": {
        "sv": "HITIS KYRKA (1686) — ÅBOLANDS YTTERSKÄRGÅRD\n\nFörsamlingskyrka för öarna Hitis och Bolax:\n• 19 dec 1804: Isak Henriksson (Fagerström) föds på Hitis Nybondas.\n• 20 okt 1809: Eva Eriksdotter föds på Bolax Wästergård.\n• 1826: Paret flyttar från ytterskärgården till Norra Mågsholm i Västanfjärd.",
        "notes": "Uppgifterna är direktlästa ur SSHY:s digitaliserade kyrkböcker för Hitis 1788–1833."
      }
    },
    {
      "id": "art-orum-kirke",
      "title": "Ørum Kirke på Nordjylland",
      "category": "places",
      "type": "Platsfoto · Födelseförsamling",
      "date": "1933",
      "year": 1933,
      "imageUrl": "assets/images/orum-kirke.jpg",
      "archiveRef": "Ørum sogn, Dronninglund herred (Brønderslev), Danmark",
      "credit": "ClausNe · Wikimedia Commons, CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kirche_%C3%98rum_(Br%C3%B8nderslev)_I.jpg",
      "summary": "Interiör med den historiska predikstolen i Ørum Kirke i Dronninglund herred på Nordjylland — exakt den kyrka där Martin Andersen Nielsen och Sine Jørgensen vigdes den 1 maj 1923 och där morfar Alfred Nielsen döptes den 7 maj 1933 (född 6 januari på Sønderhede).",
      "peopleIds": [
        "alfred-nielsen",
        "martin-nielsen",
        "sine-nielsen"
      ],
      "placeId": "orum",
      "compareWith": [
        "art-kollerup-kirke",
        "art-hals-kirke",
        "art-vestero-laeso-kirke"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Predikstolen i Ørum Kirke",
          "x": 0.5,
          "y": 0.62,
          "zoom": 2.2,
          "note": "Vigseln 1 maj 1923 (bsid=173909) och Alfreds födelse/dop 1933 (bsid=173910) är nu verifierade i danska Rigsarkivet!"
        }
      ],
      "parsedText": {
        "sv": "ØRUM KIRKE, DRONNINGLUND HERRED (NORDJYLLAND)\n\n• 1 maj 1923: Martin Andersen Nielsen (f. 1899 i Fjerritslev) och Sine Jørgensen (f. 1899 i Allerup) vigs i Ørum Kirke.\n• 6 januari 1933: Morfar Alfred Nielsen föds på Sønderhede i Ørum sogn och döps i Ørum Kirke 7 maj 1933.\n• 5 november 1940: Folketælling 1940 visar hushållet på Ørum Sønderhede (matr. nr 19 c) med sonen Alfred och hans fem äldre/yngre syskon (syskonens namn maskerade av integritetsskäl).",
        "notes": "Verifierat direkt i Rigsarkivet Arkivalieronline (bsid=173909, 173910 & 226817)."
      }
    },
    {
      "id": "art-kollerup-kirke",
      "title": "Kollerup Kirke vid Fjerritslev",
      "category": "places",
      "type": "Platsfoto · Morfars fädernesocken",
      "date": "1843 – 1899",
      "year": 1899,
      "imageUrl": "assets/images/kollerup-kirke.jpg",
      "archiveRef": "Kollerup sogn, Vester Han herred, Nordjylland, Danmark",
      "credit": "Bococo · Wikimedia Commons, CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kollerup_kirke_(Jammerbugt).JPG",
      "summary": "Den vitkalkade romanska medeltidskyrkan i Kollerup strax vid Fjerritslev på Nordjylland! Här vigdes Niels Christian Larsen & Ane Jensdatter (1843), här döptes Jeppe Larsen Nielsen (1847) och vigdes med Nikoline Jensen (1885), och här döptes morfar Alfreds far Martin Andersen Nielsen den 17 september 1899.",
      "peopleIds": [
        "martin-nielsen",
        "jeppe-larsen-nielsen",
        "nikoline-jensen",
        "niels-christian-larsen",
        "ane-jensdatter-kollerup"
      ],
      "placeId": "fjerritslev",
      "compareWith": [
        "art-orum-kirke",
        "art-hals-kirke"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Medeltidskyrkan i Kollerup",
          "x": 0.5,
          "y": 0.52,
          "zoom": 2.0,
          "note": "Tre generationer på morfars fäderne döptes och vigdes här mellan 1843 och 1899."
        }
      ],
      "parsedText": {
        "sv": "KOLLERUP KIRKE — FJERRITSLEV, VESTER HAN HERRED\n\n• 2 jul 1843: Niels Christian Larsen (Kjeldgaard) & Ane Jensdatter vigs här.\n• 18 maj 1847: Sonen Jeppe Larsen Nielsen döps här.\n• 18 dec 1885: Jeppe Larsen Nielsen & Nikoline Jensen (från Lild) vigs här.\n• 17 sep 1899: Sonen Martin Andersen Nielsen döps här.",
        "notes": "Verifierat i Kollerup sogns kyrkböcker via Rigsarkivet & Link-Lives."
      }
    },
    {
      "id": "art-hals-kirke",
      "title": "Hals Kirke vid Limfjordens mynning",
      "category": "places",
      "type": "Platsfoto · Skogvaktarsläkten i Hals",
      "date": "1801 – 1912",
      "year": 1850,
      "imageUrl": "assets/images/hals-kirke.jpg",
      "archiveRef": "Hals sogn, Kær herred, Ålborg amt, Danmark",
      "credit": "Bococo · Wikimedia Commons, CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:07-03-27-q1_Hals_(Aalborg).JPG",
      "summary": "Hals Kirke vid Limfjordens inlopp i Kattegatt — hemförsamling för fyra generationer på morfars möderne! Här begravdes skogvaktaren Espen Pedersen (d. julafton 1826), här vigdes sonen Anders Espensen (1824) och sonsonen Lars Espen Andersen med Hansine Hansdatter (1850), och här döptes Johanne Margrethe Larsen (1868).",
      "peopleIds": [
        "johanne-margrethe-larsen",
        "lars-espen-andersen",
        "hansine-hansdatter",
        "anders-espensen-hals",
        "espen-pedersen-hals"
      ],
      "placeId": "hals",
      "compareWith": [
        "art-vestero-laeso-kirke",
        "art-orum-kirke"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Hals Kirke vid Kattegatt",
          "x": 0.48,
          "y": 0.5,
          "zoom": 2.0,
          "note": "Sockenkyrka för skogvaktaren Espen Pedersen (Syndre Skovhuus 1801) och hans ättlingar i över hundra år."
        }
      ],
      "parsedText": {
        "sv": "HALS KIRKE — VID LIMFJORDENS MYNNING\n\n• 1801: Espen Pedersen är 'Skovfoged' i Syndre Skovhuus (d. julafton 1826).\n• 1824 & 1850: Anders Espensen och sonen Lars Espen Andersen (1827–1912) vigs här.\n• 18 okt 1868: Johanne Margrethe Larsen (morfars mormor) döps i Hals Kirke.",
        "notes": "Verifierat i Hals sogns kyrkböcker och FT 1801–1880 via Rigsarkivet & Link-Lives."
      }
    },
    {
      "id": "art-vestero-laeso-kirke",
      "title": "Vesterø Kirke på ön Læsø i Kattegatt",
      "category": "places",
      "type": "Platsfoto · Äldsta danska spåret",
      "date": "ca 1727 – 1787",
      "year": 1727,
      "imageUrl": "assets/images/vestero-laeso-kirke.jpg",
      "archiveRef": "Vesterø sogn, ön Læsø, Kattegatt, Danmark",
      "credit": "Hideko Bondesen · Wikimedia Commons, CC BY-SA 2.5",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nordenskirker_Vestero(01).jpg",
      "summary": "Medeltidskyrkan i Vesterø sogn på ön Læsø mitt ute i Kattegatt — bara sex mil fågelvägen från pappas Tjörn-förfäder på andra sidan vattnet! Här levde din äldsta källbelagda danska förfader, husmannen och fiskaren Lars Larsen Dam (f. ca 1727), hustrun Giertrud Hansdatter och dottern Barbara enligt Danmarks första folkräkning 1787.",
      "peopleIds": [
        "lars-larsen-dam",
        "giertrud-hansdatter-laeso",
        "barbara-larsdatter-laeso"
      ],
      "placeId": "laeso",
      "compareWith": [
        "art-hals-kirke",
        "art-stenkyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Vesterø medeltidskyrka på Læsø",
          "x": 0.5,
          "y": 0.52,
          "zoom": 2.0,
          "note": "Bara 60 km över Kattegatt från Stenkyrka på Tjörn där Olof Knutsson Månesköld och Rutger Olsson levde samtidigt!"
        }
      ],
      "parsedText": {
        "sv": "VESTERØ SOGN, ÖN LÆSØ — KATTEGATT (FT 1787)\n\nI Danmarks allra första rikstäckande folkräkning 1787 återfinns hushållet i Vesterø på Læsø:\n• Lars Larsen Dam (60 år, f. ca 1727) — Husmand og fisker\n• Giertrud Hansdatter (35 år, f. ca 1752) — Hustru\n• Barbera Larsdatter (8 år, f. ca 1779) — Dotter (flyttade senare till Dronninglund på fastlandet)",
        "notes": "Verifierat i FT 1787 (Link-Lives pa/0-77895) samt Dronninglunds dödbok 1845."
      }
    },
    {
      "id": "art-hedley-bc",
      "title": "Gruvstaden Hedley, British Columbia",
      "category": "places",
      "type": "Platsfoto · Kanadaspåret",
      "date": "1918",
      "year": 1918,
      "imageUrl": "assets/images/hedley-bc.jpg",
      "archiveRef": "Hedley, British Columbia, Kanada",
      "credit": "Gerry Thomasen · Wikimedia Commons, CC BY 2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hedley_BC_Trading_Post_(9190846500).jpg",
      "summary": "Den dramatiska bergsdalen kring den gamla guldgruvstaden Hedley i British Columbia, Kanada. Hit emigrerade Samuel Henrikssons son Henrik Julius Henriksson (f. 19/1 1888 på Galtarby Norrgård) och avled på vapenstilleståndsdagen 11 november 1918 i spanska sjukan.",
      "peopleIds": [
        "samuel-henriksson",
        "gustaf-edvin-henriksson"
      ],
      "placeId": "hedley",
      "compareWith": [
        "art-vastanfjard-kyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Gruvstaden vid bergsväggen",
          "x": 0.45,
          "y": 0.65,
          "zoom": 2.1,
          "note": "Hedley var en av västra Kanadas största guldgruvor kring 1910–1918."
        }
      ],
      "parsedText": {
        "sv": "HEDLEY, BRITISH COLUMBIA (11 NOVEMBER 1918)\n\nSamma dag som första världskriget tog slut avled Gustaf Edvin Henrikssons äldre bror Henrik Julius Henriksson (f. 19/1 1888 på Galtarby Norrgård) här under spanska sjukan — ett gripande emigrantöde tvärs över jorden.",
        "notes": "Foto från Hedley i Similkameen-dalen, BC."
      }
    },
    {
      "id": "art-surte-flygfoto",
      "title": "Surte och Surtesjön vid Göta älv",
      "category": "places",
      "type": "Flygfoto · Hemort",
      "date": "1959 – 1976",
      "year": 1976,
      "imageUrl": "assets/images/surte-glasbruk.jpg",
      "archiveRef": "Surte, Nödinge församling (Ale)",
      "credit": "Averater · Wikimedia Commons, CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Aerial_photo_of_Gothenburg_2013-10-27_451.jpg",
      "summary": "Vy över Surte och Surtesjön strax söder om Bohus fästning. Här i Surte skapade danske Alfred Nielsen och finlandssvenska Eira Viola Henriksson sitt svenska familjehem och blev svenska medborgare den 13 maj 1976.",
      "peopleIds": [
        "alfred-nielsen",
        "eira-viola-henriksson",
        "mor-nielsen"
      ],
      "placeId": "surte",
      "compareWith": [
        "art-medborgarskap-1976",
        "art-bohus-1713"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Surte vid Surtesjön",
          "x": 0.6,
          "y": 0.56,
          "zoom": 2.2,
          "note": "Bara några kilometer från Bohus fästning där pappas sida av släkten styrde 1592!"
        }
      ],
      "parsedText": {
        "sv": "SURTE, NÖDINGE FÖRSAMLING\n\nHär förenades tre nordiska länder: Alfred från Nordjylland, Eira Viola från Kimitoön och familjen i Surte — bokstavligen i skuggan av Bohus fästning på andra sidan älven.",
        "notes": "Flygfoto över Surte och Surtesjön."
      }
    },
    {
      "id": "art-medborgarskap-1976",
      "title": "Medborgarskapsbeslutet i Surte",
      "category": "documents",
      "isReconstructed": true,
      "type": "Myndighetsbeslut (referat)",
      "date": "13 maj 1976",
      "year": 1976,
      "archiveRef": "Länsstyrelsen i Älvsborgs län · Nödinge församling",
      "summary": "Återskapad sammanfattning (ej skanning av originalet): Beslut där både Alfred Nielsen (f. 1933 i Ørum, Danmark) och Eira Viola Nielsen f. Henriksson (f. 1936 i Västanfjärd, Finland) beviljades svenskt medborgarskap samma dag, tillsammans med familjens fem barn.",
      "peopleIds": [
        "alfred-nielsen",
        "eira-viola-henriksson",
        "mor-nielsen"
      ],
      "placeId": "surte",
      "template": "official-1976",
      "compareWith": [
        "art-vastanfjard-1936",
        "art-surte-flygfoto"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Beslutsdatum · 13 maj 1976",
          "x": 0.5,
          "y": 0.24,
          "zoom": 2.3,
          "note": "Ansökan inlämnad 30 april 1976, beviljad 13 maj 1976 av Länsstyrelsen i Älvsborgs län."
        },
        {
          "id": "h2",
          "label": "Alfred & Eira Viola · Surte",
          "x": 0.48,
          "y": 0.45,
          "zoom": 2.4,
          "note": "Bosatta i Surte (Nödinge församling); gatuadress utelämnad på publik sida av integritetsskäl."
        },
        {
          "id": "h3",
          "label": "De fem barnen (f. 1959–1972)",
          "x": 0.5,
          "y": 0.72,
          "zoom": 2.4,
          "note": "Fem medföljande barn (födda 1959–1972; namn och datum dolda av integritetsskäl)."
        }
      ],
      "parsedText": {
        "sv": "LÄNSSTYRELSEN I ÄLVSBORGS LÄN — BESLUT 13 MAJ 1976 (SAMMANFATTNING)\n\nAnsökan ingiven: 30 april 1976.\nHemort: Surte (Nödinge församling).\n\nSökande som beviljas svenskt medborgarskap:\n• Alfred Nielsen, född 6 januari 1933 i Ørum, Hjørring amt, Danmark.\n• Eira Viola Nielsen (f. Henriksson), född 29 december 1936 i Västanfjärd, Finland.\n\nMedföljande barn (födda 1959–1972):\nFem barn (namn och datum dolda av integritetsskäl).",
        "notes": "Integritetsnotis: Gatuadress samt exakta födelsedatum för personer födda efter 1940 har tagits bort i den publika versionen."
      }
    },
    {
      "id": "art-vastanfjard-1936",
      "title": "Ämbetsbetyg från Västanfjärd",
      "category": "documents",
      "isReconstructed": true,
      "type": "Kyrkobokshandling (referat)",
      "date": "29 januari 1936",
      "year": 1936,
      "archiveRef": "Pastorsämbetet i Västanfjärd · Borgå stift · kh Bertel Glade",
      "summary": "Återskapad sammanfattning av ämbetsbetyget utfärdat av kyrkoherde Bertel Glade med handskriven komplettering på baksidan som dokumenterar Gustaf Edvin och Väini Juliana Henrikssons hela barnaskara om 16 barn — inklusive två tvillingpar och marginalkors.",
      "peopleIds": [
        "gustaf-edvin-henriksson",
        "vaini-juliana-holmstrom",
        "eira-viola-henriksson"
      ],
      "placeId": "vastanfjard",
      "template": "parish-1936",
      "compareWith": [
        "art-vastanfjard-kyrka",
        "art-dodsannons-1969"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Kyrkoherde Bertel Glade · 1936",
          "x": 0.5,
          "y": 0.2,
          "zoom": 2.3,
          "note": "Pastorsämbetet i Västanfjärd, Borgå stift, utfärdat 29 januari 1936."
        },
        {
          "id": "h2",
          "label": "Tvillingparet 1923 · Kanadaspåret",
          "x": 0.45,
          "y": 0.44,
          "zoom": 2.5,
          "note": "Gertrud Elise (1923–2017, utvandrade till Toronto) och hennes tvillingsyster, f. 1923."
        },
        {
          "id": "h3",
          "label": "Barn nr 12 · Eira Viola (29/12 1936)",
          "x": 0.52,
          "y": 0.74,
          "zoom": 2.5,
          "note": "Kompletterad på baksidan: Eira Viola (mormor, 1936–2026), följd av syskon (f. 1938), tvillingarna (f. 1939, varav Henry †) samt yngsta syskonet (f. 1941; namn dolda av integritetsskäl)."
        }
      ],
      "parsedText": {
        "sv": "PASTORSÄMBETET I VÄSTANFJÄRD (BORGÅ STIFT) — 29 JANUARI 1936\n\nSmåbrukaren Gustaf Edvin Henriksson (f. 11/9 1896) & hustrun Väini Juliana f. Holmström (f. 5/9 1900). Vigda 22 maj 1920.\n\nBarnlista (endast bekräftat avlidna syskon namnges av integritetsskäl):\n1. Greta Maria (1921, †)  •  2–3. Gertrud Elise (1923–2017) & tvillingsyster (f. 1923, namn dolt)\n4. Gunnar Erland (1926–1976)  •  5. Gunvor Elisabeth (1927–1995)\n6–11. Sex syskon födda 1928–1935 (namn och exakta datum dolda av integritetsskäl)\n12. Eira Viola (1936–2026)  •  13. Syskon (f. 1938, namn dolt)\n14–15. Henry Viking (†) & tvillingbror (f. 1939, namn dolt)  •  16. Yngsta syskonet (f. 1941, namn dolt)",
        "notes": "Kors i marginalen markerar barn som avlidit. Namn och exakta födelsedatum på syskon utan bekräftat dödsår är maskerade av integritetsskäl."
      }
    },
    {
      "id": "art-dodsannons-1969",
      "title": "Dödsannons · Väini Juliana Henriksson",
      "category": "documents",
      "isReconstructed": true,
      "type": "Tidningsurklipp (avskrift)",
      "date": "januari 1969",
      "year": 1969,
      "archiveRef": "Dalsbruk / Västanfjärds nya begravningsplats",
      "summary": "Avskrift av bevarad dödsannons (ej foto av originalurklippet) för Väini Juliana Henriksson (f. Holmström), som avled den 10 januari 1969 i Dalsbruk och jordfästes den 26 januari på Västanfjärds nya begravningsplats.",
      "peopleIds": [
        "vaini-juliana-holmstrom",
        "gustaf-edvin-henriksson"
      ],
      "placeId": "dalsbruk",
      "template": "obituary-1969",
      "compareWith": [
        "art-vastanfjard-1936",
        "art-vastanfjard-kyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Väini Juliana Henriksson (f. Holmström)",
          "x": 0.5,
          "y": 0.44,
          "zoom": 2.3,
          "note": "Född 5 september 1900 i Västanfjärd, död 10 januari 1969 i Dalsbruk."
        },
        {
          "id": "h2",
          "label": "Jordfästning · 26 januari 1969",
          "x": 0.5,
          "y": 0.76,
          "zoom": 2.4,
          "note": "Västanfjärds nya begravningsplats på Kimitoön."
        }
      ],
      "parsedText": {
        "sv": "VÄINI JULIANA HENRIKSSON (f. Holmström)\n* 5 september 1900 i Västanfjärd\n† 10 januari 1969 i Dalsbruk\n\nJordfästning ägde rum den 26 januari 1969 på Västanfjärds nya begravningsplats.",
        "notes": "Ger exakt dödsdatum och begravningsplats för mormors mor på Kimitoön."
      }
    },
    {
      "id": "art-slaktparmen",
      "title": "Niklas Albin Johanssons släktpärm",
      "category": "documents",
      "isReconstructed": true,
      "type": "Maskinskriven släktpärm (referat)",
      "date": "1900-talets mitt",
      "year": 1945,
      "archiveRef": "Familjearkiv · Tolleby & Bö, Tjörn (Led 1–14)",
      "summary": "Återskapad översikt av den maskinskrivna släktpärmen som utgick från farmors farfars bror Niklas Albin Johansson (1880–1942) och som blev startpunkten för hela kartläggningen av Tjörn- och Månesköld-grenen.",
      "peopleIds": [
        "niklas-albin-johansson",
        "axel-ivar-johansson",
        "gustav-johansson",
        "johan-nilsson"
      ],
      "placeId": "tolleby",
      "template": "binder-typewritten",
      "compareWith": [
        "art-dombok-1680",
        "art-dombok-1647"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Utgångsperson · Niklas Albin (Led 13)",
          "x": 0.48,
          "y": 0.25,
          "zoom": 2.4,
          "note": "Sjöman, jordbrukare i Bö och kommunalman. Notera datumskillnaden: 12/8 vs 12/9 1880."
        },
        {
          "id": "h2",
          "label": "Källfel · Birger Jarl & 1550",
          "x": 0.5,
          "y": 0.55,
          "zoom": 2.5,
          "note": "Pärmens äldsta sidor blandar ihop Månesköld med Minnesköld och anger Knut Pederssons födelseår som 1550 istället för ca 1580."
        },
        {
          "id": "h3",
          "label": "Korskontrollerad mot modern forskning",
          "x": 0.5,
          "y": 0.79,
          "zoom": 2.4,
          "note": "Verifierad mot Tjörns släktforskare, Svenska adelns ättartavlor (2008) och Äldre svenska frälsesläkter."
        }
      ],
      "parsedText": {
        "sv": "SLÄKTPÄRMEN (LED 1–14) — SAMMANSTÄLLD KRING NIKLAS ALBIN JOHANSSON\n\nPärmen redovisar fjorton släktled på Tjörn, från de äldre Månesköldarna på Olsnäs och Sunna ner till syskonskaran i Tolleby och Bö.\n\nKända skriv- och sakfel som korrigerats:\n1. Birger Jarl / Magnus Minnesköld: Namnförväxling med Månesköld.\n2. Knut Pedersson: Står f. 1550 (verkligt ca 1580).\n3. Kerstin Dufva: Kallas felaktigt \"Kjerstin Jörgensdotter Due\".\n4. Jörgen Knutsson: Skönmålas trots domboken 1680.\n5. Birgittas dödsår: Skrivmaskinsfel \"1947\" istället för 1647.\n6. Rutger Olsson: 1756 på förstasidan men korrekt 1749 på detaljsidan.\n7. Niklas Albin: 12/9 1880 i barnlistan mot 12/8 1880 i biografin.",
        "notes": "Ladda gärna upp foton av de verkliga maskinskrivna sidorna via '+'-knappen!"
      }
    },
    {
      "id": "art-dombok-1680",
      "title": "Orusts och Tjörns dombok · 1680",
      "category": "documents",
      "isReconstructed": true,
      "type": "Domboksreferat",
      "date": "december 1680",
      "year": 1680,
      "archiveRef": "Orusts och Tjörns häradsrätt · Dombok dec 1680",
      "summary": "Återskapad sammanfattning av tingsprotokollet som avslöjar verkligheten bakom släktpärmens skönmålning: Jörgen Knutsson Månesköld beskrivs av sin egen bror som oförmögen att föra sin talan, medan Jörgens hustru Börta Green trädde fram och räddade gårdarna.",
      "peopleIds": [
        "jorgen-knutsson-maneskold",
        "borta-olofsdotter-green"
      ],
      "placeId": "olsnas",
      "template": "manuscript-1680",
      "compareWith": [
        "art-slaktparmen",
        "art-pantbrev-1633"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "December 1680 · Tinget på Tjörn",
          "x": 0.5,
          "y": 0.22,
          "zoom": 2.3,
          "note": "Vintertinget för Orusts och Tjörns härader."
        },
        {
          "id": "h2",
          "label": "\"Ofullkomlig och omyndig\"",
          "x": 0.5,
          "y": 0.54,
          "zoom": 2.5,
          "note": "Brodern kapten Peder vittnade om att Jörgen ej var man att stå något före."
        },
        {
          "id": "h3",
          "label": "Börta Greens försvar av godsen",
          "x": 0.48,
          "y": 0.78,
          "zoom": 2.4,
          "note": "Jörgens hustru Börta Olofsdotter Green förde familjens talan och räddade Olsnäs och de övriga hemmanen."
        }
      ],
      "parsedText": {
        "sv": "ORUSTS OCH TJÖRNS HÄRADSRÄTT — DECEMBER 1680 (REFERAT)\n\nI protokollet uppger Jörgen Knutsson Måneskölds egen bror (kapten Peder) att Jörgen är \"ofullkomlig och omyndig och ej man att stå något före\" (sannolikt en funktionsnedsättning).\n\nJörgens hustru Börta Olofsdotter Green till Rossö förde istället familjens talan inför tinget och lyckades försvara innehavet av släktgårdarna på Tjörn.",
        "notes": "Ett utmärkt exempel på hur primärkällor ger en mer mänsklig och sanningsenlig bild än senare familjekrönikor."
      }
    },
    {
      "id": "art-dombok-1647",
      "title": "Faurås härads dombok · Dufva-kopplingen",
      "category": "documents",
      "isReconstructed": true,
      "type": "Domboksreferat",
      "date": "19 juni 1647",
      "year": 1647,
      "archiveRef": "Faurås härads dombok · 19 juni 1647 · Sture Svengren (2003)",
      "summary": "Återskapad sammanfattning av detektivgåtans lösning: I protokollet handlar styvfadern Peder Krabbe med sin svåger \"Anders Due\" (= Anders Larsson Dufva), vilket 2003 gjorde det mycket troligt att Knut Pederssons hustru var Kerstin Larsdotter Dufva och knöt trädet till dansk högadel.",
      "peopleIds": [
        "kerstin-larsdotter-dufva",
        "lars-hakansson-dufva",
        "else-jorgensdatter-daa",
        "knut-pedersson-maneskold"
      ],
      "placeId": "falkenberg",
      "template": "manuscript-1647",
      "compareWith": [
        "art-dufva-vapen",
        "art-daa-vapen"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "19 juni 1647 · Faurås härad",
          "x": 0.5,
          "y": 0.22,
          "zoom": 2.3,
          "note": "Tingsförhandling i Halland som avgjorde en 350 år gammal släktgåta."
        },
        {
          "id": "h2",
          "label": "Svågern \"Anders Due\" = Anders Larsson Dufva",
          "x": 0.5,
          "y": 0.55,
          "zoom": 2.5,
          "note": "Godkänt i Svenska adelns ättartavlor (supplement 2008)."
        }
      ],
      "parsedText": {
        "sv": "FAURÅS HÄRADS DOMBOK — 19 JUNI 1647 (REFERAT)\n\nPeder Krabbe (Kerstins andre make) uppträder i affärshandling med sin svåger \"Anders Due\", identifierad av släktforskaren Sture Svengren (2003) som Anders Larsson Dufva.\n\nTillsammans med Elgenstierna (tab. 3) gör detta det mycket troligt att Kerstin var dotter till Lars Håkansson Dufva på Kårtorp och Else Jörgensdatter Daa — vilket förbinder Tjörn-släkten med ätterna Daa (1388), Grubbe (1418) och Beck/Ravensberg (1442).",
        "notes": "Publikation: Svenska adelns ättartavlor, supplementband 2008."
      }
    },
    {
      "id": "art-pantbrev-1633",
      "title": "Pantbrevet på Sunna · 166 silverdaler",
      "category": "documents",
      "isReconstructed": true,
      "type": "Pantbrev (referat)",
      "date": "30 januari 1633",
      "year": 1633,
      "archiveRef": "Tjörn · Pantförskrivning av Sunna, Rössmet, Sumpen & Steffansholmen",
      "summary": "Återskapad sammanfattning (ej originalhandling): Den 30 januari 1633 tvingades Knut Pedersson Månesköld pantsätta Sunna och kringliggande ägor för 166 danska silverdaler. Det skulle dröja 130 år innan ättlingen Rutger Olsson åter kunde flytta in på gården.",
      "peopleIds": [
        "knut-pedersson-maneskold",
        "rutger-olsson"
      ],
      "placeId": "sunna",
      "template": "deed-1633",
      "compareWith": [
        "art-dombok-1680",
        "art-soro"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "30 januari 1633",
          "x": 0.5,
          "y": 0.22,
          "zoom": 2.3,
          "note": "Datumet då pantbrevet utfärdades under dansk tid i Bohuslän."
        },
        {
          "id": "h2",
          "label": "166 danska silverdaler",
          "x": 0.5,
          "y": 0.54,
          "zoom": 2.5,
          "note": "Pantsatta gårdar: Sunna, Rössmet, Sumpen och Steffansholmen."
        },
        {
          "id": "h3",
          "label": "130 års väntan",
          "x": 0.5,
          "y": 0.78,
          "zoom": 2.4,
          "note": "Först i slutet av 1700-talet återvände Rutger Olsson som första Månesköld-ättling på Sunna Östergård."
        }
      ],
      "parsedText": {
        "sv": "PANTBREVET PÅ SUNNA — 30 JANUARI 1633 (SAMMANFATTNING)\n\nKnut Pedersson Månesköld till Olsnäs pantsatte Sunna, Rössmet, Sumpen samt Steffansholmen för summan 166 danska silverdaler.\n\nEfterdyning: Panten kom att bli en följetong över fyra generationer och löstes slutgiltigt tillbaka först omkring 130 år senare, varefter Rutger Olsson (f. 1749) åter bosatte sig på Sunna Östergård.",
        "notes": "Visar hur en enda ekonomisk kris 1633 formade familjens historia ända in på 1800-talet."
      }
    },
    {
      "id": "art-krokstads-kyrka",
      "title": "Krokstads kyrka · Hedekas, Bohuslän",
      "category": "places",
      "type": "Historiskt fotografi · Riksantikvarieämbetet",
      "date": "Krokstad socken (släktens hembygd 1730–1949)",
      "year": 1880,
      "imageUrl": "assets/images/krokstads-kyrka.jpg",
      "archiveRef": "Riksantikvarieämbetet · Kulturmiljöbild (KMB 16000200006828)",
      "credit": "Riksantikvarieämbetet / KMB · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Krokstads_kyrka_-_KMB_-_16000200006828.jpg",
      "summary": "Krokstads kyrka i Hedekas (Sörbygden, Munkedals kommun) — sockenkyrkan för farfars släktgren Sandblom under över tvåhundra år. Här döptes och vigdes generationer från rusthållaren Rasmus Svensson Fiman (1728–1785) och soldaten Edvin Tobiasson Sandblom (f. 1866) till Herder Natanael Sandblom (f. 1925).",
      "peopleIds": [
        "herder-sandblom",
        "anders-ragnar-sandblom",
        "edvin-tobiasson-sandblom",
        "rasmus-svensson-siman"
      ],
      "placeId": "krokstad",
      "compareWith": [
        "art-skogskyrkogarden"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Krokstads kyrka · Sörbygden",
          "x": 0.5,
          "y": 0.45,
          "zoom": 2.0,
          "note": "Sockenkyrka för gårdarna Röd Lilla, Hoffoss, Ältnäs och Långekärr i Hedekas där Sandblom-grenen levde i över 200 år."
        }
      ],
      "parsedText": {
        "sv": "KROKSTADS KYRKA — HEDEKAS, BOHUSLÄN\n\nKyrkan ligger i hjärtat av Sörbygden i mellersta Bohuslän och var församlingscentrum för farfars släkt från åtminstone 1730-talet fram till 1900-talets mitt.\n\nI Krokstads kyrkböcker återfinns bl.a. soldaten Edvin Tobiasson (f. 1866 på Hoffoss) som tog släktnamnet Sandblom på 1880-talet, samt sonen Anders Ragnar (1901–1991) och sonsonen Herder Natanael (f. 1925 på Röd Lilla).",
        "notes": "Historiskt fotografi ur Riksantikvarieämbetets arkiv (Kulturmiljöbild)."
      }
    },
    {
      "id": "art-skogskyrkogarden",
      "title": "Skogskyrkogården · Stockholm",
      "branch": "ff",
      "category": "places",
      "type": "Fotografi · Världsarv",
      "date": "2006 (Herder Sandbloms viloplats 1994)",
      "year": 1994,
      "imageUrl": "assets/images/skogskyrkogarden.jpg",
      "archiveRef": "Skogskyrkogården, Enskede · UNESCO världsarv",
      "credit": "Wikimedia Commons · CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Skogskyrk_Grav_2006.jpg",
      "summary": "Skogskyrkogården i södra Stockholm, ritad av Gunnar Asplund och Sigurd Lewerentz. Här vilar farfars far Herder Natanael Sandblom (1925–1994), som flyttade från Hedekas i Bohuslän till Stockholm.",
      "peopleIds": [
        "herder-sandblom",
        "anders-ragnar-sandblom"
      ],
      "placeId": "stockholm-skogskyrkogarden",
      "compareWith": [
        "art-krokstads-kyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Skogskyrkogården · Stockholm",
          "x": 0.5,
          "y": 0.5,
          "zoom": 2.0,
          "note": "Viloplats för Herder Natanael Sandblom (1925–1994) efter flytten från Bohuslän till huvudstaden."
        }
      ],
      "parsedText": {
        "sv": "SKOGSKYRKOGÅRDEN — STOCKHOLM\n\nEn av världens mest kända kyrkogårdar, upptagen på UNESCO:s världsarvslista 1994 — samma år som Herder Natanael Sandblom gick bort i Stockholm (29 november 1994).",
        "notes": "Markerar steget i farfars släktgren från Sörbygden i Bohuslän till Stockholm."
      }
    },
    {
      "id": "art-bagge-av-berga-vapen",
      "title": "Ätten Bagge af Berga · Sparre över blad",
      "category": "heraldry",
      "type": "Adligt släktvapen · Nr 118",
      "date": "Ca 1390 (Abjörnssönernas ätt)",
      "year": 1390,
      "imageUrl": "assets/images/bagge-av-berga-vapen.png",
      "archiveRef": "Äldre svenska frälsesläkter · Adliga ätten Bagge af Berga nr 118",
      "credit": "Dan Koehl / Wikimedia Commons · CC BY 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:COA_family_sv-Bagge_af_Berga.png",
      "summary": "Vapenbilden \"sparre över blad\" för Abjörnssönernas ätt (senare adliga ätten Bagge af Berga nr 118). Stamfadern Abjörn Nockesson (Gen 21, 1340-talet) förde ursprungligen en sexuddig stjärna i sitt vaxsigill, men sonen Jöns Abjörnsson övertog omkring 1390 sin mors vapen — sparre över blad.",
      "peopleIds": [
        "abjorn-nockesson",
        "jons-abjornsson",
        "abjorn-jonsson",
        "marta-abjornsdotter"
      ],
      "placeId": "finnveden",
      "compareWith": [
        "art-krumme-1362",
        "art-maneskold-vapen"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Sparre över blad",
          "x": 0.5,
          "y": 0.52,
          "zoom": 2.1,
          "note": "Övertaget ca 1390 av Jöns Abjörnsson från hans mor Ragnhild Lindormsdotter (Lindormssönernas ätt), efter att fadern Abjörn Nockesson tidigare fört en sexuddig stjärna i sitt sigill."
        }
      ],
      "parsedText": {
        "sv": "ABJÖRNSSÖNERNAS ÄTT / BAGGE AF BERGA — SPARRE ÖVER BLAD\n\n• Abjörn Nockesson (Gen 21, nämnd 1340-talet): Förde en sexuddig stjärna i sitt personliga vaxsigill.\n• Jöns Abjörnsson (Gen 20): Förde först faderns stjärna, men bytte omkring 1390 till sin mors släktvapen — en sparre över ett blad.\n• Ättlingen Märta Abjörnsdotter (Gen 18) gifte sig med Nils Svensson Krumme och förde därmed in denna väl belagda medeltidsätt i släktträdet.",
        "notes": "Källbelagt i Äldre svenska frälsesläkter (ÄSF)."
      }
    },
    {
      "id": "art-bayeux-harald-1066",
      "title": "Bayeux-tapeten · Kung Harald Godwinson vid Hastings 1066",
      "branch": "fm",
      "category": "heraldry",
      "type": "Nästan samtida broderi · ca 1070-tal (Bayeux-tapeten)",
      "date": "14 oktober 1066 (Bayeux-tapeten, scen 57)",
      "year": 1066,
      "imageUrl": "assets/images/bayeux-harald-1066.jpg",
      "archiveRef": "Musée de la Tapisserie de Bayeux · Scen 57 (HAROLD REX INTERFECTUS EST)",
      "credit": "Bayeux-tapeten (1070-tal) · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bayeux_Tapestry_scene57_Harold_death.jpg",
      "summary": "En av världshistoriens mest berömda bildkällor: Scen 57 ur Bayeux-tapeten visar Englands kung Harald Godwinsons död i slaget vid Hastings den 14 oktober 1066 (\"HAROLD REX INTERFECTUS EST\"). Via hans dotter Gytha av Wessex, Mstislav I och Ingeborg av Kiev löper en trolig linje ner till Valdemar II Sejr och Tjörn.",
      "peopleIds": [
        "harald-godwinson",
        "gytha-av-wessex",
        "mstislav-i-av-kiev"
      ],
      "placeId": "hastings",
      "compareWith": [
        "art-valdemar-ii-sejr",
        "art-boleslaw-i"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "HAROLD REX INTERFECTUS EST",
          "x": 0.45,
          "y": 0.22,
          "zoom": 2.3,
          "note": "\"Kung Harald är dräpt\" — broderat i ull på linne bara något årtionde efter slaget vid Hastings 1066."
        }
      ],
      "parsedText": {
        "sv": "BAYEUX-TAPETEN, SCEN 57 — SLAGET VID HASTINGS (14 OKTOBER 1066)\n\nInskription: HAROLD REX INTERFECTUS EST (\"Kung Harald är dräpt\").\n\nEfter slaget flydde Haralds dotter Gytha av Wessex till Skandinavien och giftes bort med Vladimir Monomach av Kiev. Deras son Mstislav I (i Norden kallad Harald efter sin morfar!) blev far till Ingeborg av Kiev — mor till kung Valdemar I den store.",
        "notes": "Ingår i den troliga linjen via Present → Bille → Skarsholm → Valdemar II Sejr."
      }
    },
    {
      "id": "art-valdemar-ii-sejr",
      "title": "Kung Valdemar II Sejrs silvermynt · 1200-tal",
      "branch": "fm",
      "category": "heraldry",
      "type": "Samtida silvermynt · 1200-tal (Nationalmuseet)",
      "date": "1202–1241 (Valdemar Sejrs regeringstid)",
      "year": 1220,
      "imageUrl": "assets/images/valdemar-ii-sejr.jpg",
      "archiveRef": "Nationalmuseet, Köpenhamn · Valdemar II Sejrs rigsmønt",
      "credit": "Nationalmuseet Danmark · CC BY 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Valdemar_II_Sejrs_rigsm%C3%B8nt,_1200-tallet.jpg",
      "summary": "Äkta 1200-tals silvermynt präglade av kung Valdemar II Sejr av Danmark (\"VALDEMARUS REX DANORUM\"). Valdemar Sejr är nyckelgestalten i den väl underbyggda (~97 %, egen bedömning) kungalinjen via sonen hertig Knud, Skarsholm-ätten, Galen, Bille och Present.",
      "peopleIds": [
        "valdemar-ii-sejr",
        "hertig-knud-valdemarsen",
        "erik-knudsen-skarsholm",
        "barnum-eriksen-skarsholm"
      ],
      "placeId": "skarsholm",
      "compareWith": [
        "art-valdemar-sejr-karta",
        "art-jelling-runesten"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "VALDEMARUS REX DANORUM",
          "x": 0.65,
          "y": 0.25,
          "zoom": 2.3,
          "note": "Kung Valdemar II Sejr regerade Danmark 1202–1241 och byggde ett Östersjövälde från Holstein till Estland."
        }
      ],
      "parsedText": {
        "sv": "KUNG VALDEMAR II SEJRS RIGSMØNT (1200-TALET)\n\nKedjan från Tjörn (väl underbyggd, ca 97 %, egen bedömning):\nKerstin Dufva → Else Daa → Jørgen Daa → Inger Present → Torben Present (dom 1537) → Inger Bille (brev 1471) → Erik Bille → Inger Galen → Kirstine Skarsholm (arvskifte 1401) → Erik Barnumsen (brev 1407) → Barnum Eriksen (påvebrev 1329) → hertig Erik Knudsen → hertig Knud → Kung Valdemar II Sejr.",
        "notes": "Föremål i Nationalmuseet i Köpenhamn."
      }
    },
    {
      "id": "art-valdemar-sejr-karta",
      "title": "Valdemar II Sejrs Östersjövälde · Historisk karta",
      "branch": "fm",
      "category": "places",
      "type": "Historisk kartplansch · 1800-tal",
      "date": "Avbildar 1202–1241 (Danmark, Skåne, Halland & Estland)",
      "year": 1219,
      "imageUrl": "assets/images/valdemar-sejr-karta.jpg",
      "archiveRef": "F. W. Putzger · Historischer Schul-Atlas (Reich Waldemars II.)",
      "credit": "F. W. Putzger · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Putz85.jpg",
      "summary": "Historisk 1800-talskarta över kung Valdemar II Sejrs rike 1202–1241 — inklusive Danmark, Skåne, Halland, Blekinge, Rügen och Estland (där hans son hertig Knud Valdemarsen bar hertigtiteln!).",
      "peopleIds": [
        "valdemar-ii-sejr",
        "hertig-knud-valdemarsen"
      ],
      "placeId": "skarsholm",
      "compareWith": [
        "art-valdemar-ii-sejr"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Estland & Blekinge · Hertig Knuds län",
          "x": 0.78,
          "y": 0.28,
          "zoom": 2.2,
          "note": "Valdemar Sejrs son hertig Knud var hertig av Estland, Blekinge och Lolland."
        }
      ],
      "parsedText": {
        "sv": "REICH WALDEMARS II. (1202–1241)\n\nVisar det danska Östersjöväldet under Valdemar II Sejr — inklusive Skåne, Halland, Blekinge och Estland, där hans son hertig Knud Valdemarsen (d. 1260) och sonsonen hertig Erik Knudsen till Skarsholm spelade framträdande roller.",
        "notes": "Historisk kartplansch ur Putzgers atlas."
      }
    },
    {
      "id": "art-valla-kyrka",
      "title": "Valla kyrka · Tjörn, Bohuslän",
      "branch": "fm",
      "category": "places",
      "type": "Historiskt fotografi · Riksantikvarieämbetet",
      "date": "Valla socken (Anna Olausson Roys släkt 1794–1915)",
      "year": 1915,
      "imageUrl": "assets/images/valla-kyrka-tjorn.jpg",
      "archiveRef": "Riksantikvarieämbetet · Kulturmiljöbild (KMB 16000200006271)",
      "credit": "Riksantikvarieämbetet / KMB · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Valla_kyrka_-_KMB_-_16000200006271.jpg",
      "summary": "Historiskt glasplåtsfotografi av Valla kyrka på Tjörn — sockenkyrkan för farmors farmor Anna Matilda Ottilia Olausson Roys bohuslänska anor på Efja (Ävja), Övre Bråland, Mellby mark och Munkerholm (inkl. båtsman Johan Svanberg 1798). Här vigdes Anna med Axel Ivar Johansson i september 1915.",
      "peopleIds": [
        "anna-tolleby",
        "karl-olausson-roy",
        "olaus-johansson-efja",
        "britta-maria-jonasdotter-efja",
        "johan-svanberg"
      ],
      "placeId": "valla-tjorn",
      "compareWith": [
        "art-maneskold-vapen",
        "art-krokstads-kyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Valla kyrka · Tjörn",
          "x": 0.5,
          "y": 0.45,
          "zoom": 2.0,
          "note": "Sockenkyrka för Efja, Bråland och Mellby — kyrkböckerna här (SE/GLA/13608) bekräftar fyra generationer ner till 1794."
        }
      ],
      "parsedText": {
        "sv": "VALLA KYRKA — TJÖRN, BOHUSLÄN\n\nI Valla kyrkas födelse-, vigsel- och husförhörslängder (SE/GLA/13608) har fyra generationer på Anna Olausson Roys sida bekräftats från vigseln 1915 tillbaka till båtsmannen Johan Svanberg (1798) och Britta Olsdotter (1794).",
        "notes": "Historiskt fotografi ur Riksantikvarieämbetets arkiv (KMB)."
      }
    },
    {
      "id": "art-masthugget",
      "title": "Masthuggskyrkan & Masthugget · Göteborg",
      "branch": "fm",
      "category": "places",
      "type": "Fotografi · Göteborg",
      "date": "Masthugget (Anna Olausson Roys födelseförsamling 1886)",
      "year": 1886,
      "imageUrl": "assets/images/masthugget-goteborg.jpg",
      "archiveRef": "Masthuggets församling, Göteborg",
      "credit": "Wikimedia Commons · CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Goteborg_kosciol_Masthugget_01.jpg",
      "summary": "Masthugget i Göteborg — arbetar- och sjöfartsstadsdelen där målaren Karl Olausson Roy och Josefina Matilda Svensdotter bodde med sina sex barn och där Anna Matilda Ottilia Olausson Roy föddes den 1 september 1886 innan hon flyttade till sin faster på Efja på Tjörn.",
      "peopleIds": [
        "anna-tolleby",
        "karl-olausson-roy",
        "josefina-matilda-svensdotter"
      ],
      "placeId": "masthugget",
      "compareWith": [
        "art-valla-kyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Masthugget · Göteborg",
          "x": 0.42,
          "y": 0.45,
          "zoom": 2.0,
          "note": "Annas födelseförsamling 1 september 1886 (SCB Masthugg nr 432)."
        }
      ],
      "parsedText": {
        "sv": "MASTHUGGET — GÖTEBORG (1886–1930)\n\nMålaren Karl Olausson Roy (f. 1863 i Valla) flyttade från Tjörn till Masthugget i Göteborg, där han och hustrun Josefina Matilda Svensdotter (f. 1854 i Skepplanda) fick sex barn — bland dem Anna Matilda Ottilia den 1 september 1886.",
        "notes": "Bekräftat i SCB Masthuggs födelsebok 1886 och folkräkningarna 1900, 1910 och 1930."
      }
    },
    {
      "id": "art-otto-ii-theophanu",
      "title": "Kejsar Otto II & Theophanu av Bysans · Elfenbensrelief 982",
      "branch": "fm",
      "category": "heraldry",
      "type": "Samtida bysantinsk elfenbensrelief",
      "date": "982–983 (vigselbrev 972)",
      "year": 982,
      "imageUrl": "assets/images/otto-ii-theophanu.jpg",
      "archiveRef": "Musée de Cluny, Paris · Cl. 392",
      "credit": "Musée de Cluny / Wikimedia Commons · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Otton_II_et_Th%C3%A9ophano.JPG",
      "summary": "En av medeltidens mest berömda konstskatter: Bysantinsk elfenbensrelief (ca 982) där Kristus kröner dina anfäder kejsar Otto II och den bysantinska kejsarinnan Theophanu! Via deras dotter Matilda och Polens drottning Richeza av Lothringen knyts ditt släktträd direkt till både Tysk-romerska riket och Konstantinopel.",
      "peopleIds": [
        "kejsar-otto-ii",
        "theophanu-av-bysans",
        "matilda-av-tyskland",
        "richeza-av-lothringen"
      ],
      "placeId": "konstantinopel",
      "compareWith": [
        "art-otto-i-den-store",
        "art-valdemar-ii-sejr"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Otto II & Theophanu kröns",
          "x": 0.5,
          "y": 0.48,
          "zoom": 2.1,
          "note": "Grekisk och latinsk inskrift: OTTO IMPERATOR AUGUSTUS och THEOPHANU IMPERATRIX."
        }
      ],
      "parsedText": {
        "sv": "OTTO II & THEOPHANU AV BYSANS — ELFENBENSRELIEF (982–983)\n\nTill vänster kejsar Otto II (955–983), till höger kejsarinnan Theophanu från Konstantinopel (d. 991), krönta av Kristus.\n\nKedjan (ca 90 %): Valdemar II Sejr → Sofia av Minsk → Richeza av Polen → Bolesław III → Władysław I Herman → Kasimir I → Mieszko II & Richeza av Lothringen → Matilda → Kejsar Otto II & Theophanu!",
        "notes": "Förvaras i Musée de Cluny (Medeltidsmuseet) i Paris."
      }
    },
    {
      "id": "art-otto-i-den-store",
      "title": "Kejsar Otto I den store · Magdeburgryttaren",
      "branch": "fm",
      "category": "places",
      "type": "Senare skulptur (ej samtida porträtt)",
      "date": "ca 1240 (avbildar Otto den store, 912–973)",
      "year": 962,
      "imageUrl": "assets/images/otto-i-den-store.jpg",
      "archiveRef": "Alter Markt, Magdeburg (original i Kulturhistorisches Museum)",
      "credit": "Wikimedia Commons · CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Magdeburger_Reiter.jpg",
      "summary": "Magdeburgryttaren — Europas äldsta fristående medeltida ryttarstaty, skapad till minne av Tysk-romerska rikets grundare kejsar Otto I den store (912–973), far till Otto II och son till Henrik Fågelfängaren & Heliga Matilda.",
      "peopleIds": [
        "kejsar-otto-i",
        "adelheid-av-burgund",
        "henrik-fagelfangaren",
        "heliga-matilda"
      ],
      "placeId": "magdeburg",
      "compareWith": [
        "art-otto-ii-theophanu",
        "art-karl-den-store"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Kejsar Otto I den store",
          "x": 0.5,
          "y": 0.52,
          "zoom": 2.1,
          "note": "Grundade Tysk-romerska riket 962 och gjorde Magdeburg till sitt kejsarsäte."
        }
      ],
      "parsedText": {
        "sv": "KEJSAR OTTO I DEN STORE (912–973)\n\nKröntes till tysk-romersk kejsare i Rom 962. Tillsammans med kejsarinnan Adelheid av Burgund blev han far till Otto II och farfar till Matilda av Tyskland.",
        "notes": "Vilar i Magdeburgs domkyrka."
      }
    },
    {
      "id": "art-vladimir-den-store",
      "title": "Vladimir den stores silvermynt (Srebrenik · ca 1000)",
      "branch": "fm",
      "category": "heraldry",
      "type": "Samtida silvermynt (srebrenik)",
      "date": "ca 988–1015 (Kievrikets kristnande)",
      "year": 988,
      "imageUrl": "assets/images/vladimir-den-store.jpg",
      "archiveRef": "Kievriket · Vladimir den stores srebrenik med tryzub",
      "credit": "Wikimedia Commons · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Coin_of_Vladimir_the_Great.JPG",
      "summary": "Äkta silvermynt (srebrenik) slaget av storfurst Vladimir I den store (d. 1015), som kristnade Kievriket 988! Myntet visar fursten med korsstav och Rurikidernas treudd (tryzub — i dag Ukrainas riksvapen).",
      "peopleIds": [
        "vladimir-den-store",
        "svjatoslav-i-kiev",
        "igor-av-kiev",
        "olga-av-kiev",
        "jaroslav-den-vise"
      ],
      "placeId": "kiev",
      "compareWith": [
        "art-jaroslav-ingegerd-fresk",
        "art-olof-skotkonung-mynt"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Vladimir & treudden (tryzub)",
          "x": 0.65,
          "y": 0.45,
          "zoom": 2.2,
          "note": "Treudden (tryzub) var Vladimir den stores personliga furstetecken och blev 900 år senare Ukrainas nationalvapen."
        }
      ],
      "parsedText": {
        "sv": "VLADIMIR DEN STORES SILVERMYNT (CA 988–1015)\n\nKievrikets första egna mynt. Kedjan bakåt från Valdemar den store: Ingeborg av Kiev → Mstislav I → Vladimir Monomach → Vsevolod I → Jaroslav den vise → Vladimir den store (988) → Svjatoslav I → Igor & Heliga Olga av Kiev!",
        "notes": "Uppgraderad till väl underbyggd anfader (~90 %) via Valdemar Sejr."
      }
    },
    {
      "id": "art-soro-klosterkirke-hvide",
      "title": "Sorø Klosterkirke · Skjalm Hvides gravkyrka",
      "branch": "fm",
      "category": "places",
      "type": "Fotografi · Medeltida klosterkyrka",
      "date": "1161–1201 (Hvide-ättens gravkyrka)",
      "year": 1161,
      "imageUrl": "assets/images/soro-klosterkirke-hvide.jpg",
      "archiveRef": "Sorø Klosterkirke, Själland, Danmark",
      "credit": "Wikimedia Commons · CC BY-SA 4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sor%C3%B8_Klosterkirke.jpg",
      "summary": "Den monumentala tegelkyrkan i Sorø på Själland — grundad av din anfader Ebbe Skjalmsen och hans bröder, och gravkyrka för både Skjalm Hvide (d. ca 1113), Sune Ebbesen (d. 1186) och ärkebiskop Absalon.",
      "peopleIds": [
        "skjalm-hvide",
        "ebbe-skjalmsen-hvide",
        "sune-ebbesen-hvide",
        "ebbe-sunesen-hvide",
        "cecilie-ebbesdatter-hvide"
      ],
      "placeId": "soro",
      "compareWith": [
        "art-soro",
        "art-valdemar-ii-sejr"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Sorø Klosterkirke · Hvide-ätten",
          "x": 0.5,
          "y": 0.48,
          "zoom": 2.0,
          "note": "Här vilar Skjalm Hvide och flera generationer av Danmarks mäktigaste medeltidsätt."
        }
      ],
      "parsedText": {
        "sv": "SORØ KLOSTERKIRKE — HVIDESLÆGTENS KÄRNA\n\nKlostret grundades av Skjalm Hvides söner (bl.a. din anfader Ebbe Skjalmsen) och byggdes ut till Danmarks största klosterkyrka.\n\nKedjan (ca 90 %): Inger Galen → Torben Pedersen Galen → Peder Torbernsen → Torbern Jonsen → Jon Jonsen Litle (gældker 1264) → Cecilie Ebbesdatter → Ebbe Sunesen (Lena 1208) → Sune Ebbesen → Ebbe Skjalmsen → Skjalm Hvide.",
        "notes": "Ärkebiskop Absalon vilar bakom högaltaret (sidogrenssläkting, ej anfader)."
      }
    },
    {
      "id": "art-heliga-ludmila",
      "title": "Heliga Ludmila av Böhmen · Tjeckiens skyddshelgon",
      "branch": "fm",
      "category": "heraldry",
      "type": "Senare konstverk (modern glasmålning, ej samtida porträtt)",
      "date": "ca 860–921 (Bořivoj I & Heliga Ludmila)",
      "year": 921,
      "imageUrl": "assets/images/heliga-ludmila.jpg",
      "archiveRef": "Böhmen · Hertiginnan & martyren Heliga Ludmila (d. 921)",
      "credit": "Wikimedia Commons · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:StLudmilaWindowCedarRapidsSep2001.jpg",
      "summary": "Heliga Ludmila (ca 860–921) — gift med Böhmens förste historiske hertig Bořivoj I, mor till Vratislav I, farmor till Boleslav I och farfars mor till Dobrawa (Polens kristnande 966). Vördas i dag som Böhmens och Tjeckiens skyddshelgon.",
      "peopleIds": [
        "heliga-ludmila",
        "borivoj-i-bohmen",
        "vratislav-i-bohmen",
        "boleslav-i-bohmen",
        "dobrawa-av-bohmen"
      ],
      "placeId": "prag",
      "compareWith": [
        "art-otto-ii-theophanu",
        "art-boleslaw-i"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Heliga Ludmila (d. 921)",
          "x": 0.5,
          "y": 0.42,
          "zoom": 2.0,
          "note": "Generation 37 — en av de allra äldsta väl underbyggda anmödrarna i ditt släktträd."
        }
      ],
      "parsedText": {
        "sv": "HELIGA LUDMILA & BOŘIVOJ I AV BÖHMEN (800–921)\n\nKedjan (ca 90 %): Valdemar II Sejr → Sofia av Minsk → Richeza av Polen → Bolesław III → Władysław I → Kasimir I → Mieszko II → Bolesław I → Dobrawa av Böhmen → Boleslav I → Vratislav I → Bořivoj I & Heliga Ludmila.",
        "notes": "Vilar i S:t Georgsbasilikan på Pragborgen."
      }
    },
    {
      "id": "art-malmo-st-petri",
      "title": "S:t Petri kyrka i medeltida Malmö",
      "branch": "fm",
      "category": "places",
      "type": "Platsfoto · Medeltida kyrka (1300-tal)",
      "date": "1300-tal · Brevet 27 mars 1471",
      "year": 1471,
      "imageUrl": "assets/images/malmo-st-petri.jpg",
      "archiveRef": "Malmö · Granne med Helgeandshuset (gåvobrevet 1471)",
      "credit": "Wikimedia Commons · CC BY-SA 3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sankt_Petri_kyrka,_Malm%C3%B6,_mars_2015.jpg",
      "summary": "Malmös medeltida tegelkyrka S:t Petri från 1300-talet, bara ett stenkast från Helgeandshuset där riddaren Niels Jensen Present på Vollerup den 27 mars 1471 skänkte en tomt tillsammans med syskonen Bille som arvingar efter deras morbror Trued Jensen (Due).",
      "peopleIds": [
        "niels-jensen-present",
        "inger-eriksdatter-bille",
        "torben-nielsen-present"
      ],
      "placeId": "malmo",
      "compareWith": [
        "art-valdemar-ii-sejr",
        "art-daa-vapen"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Medeltida Malmö (1471)",
          "x": 0.48,
          "y": 0.55,
          "zoom": 2.0,
          "note": "Gåvobrevet den 27 mars 1471 till Helgeandshuset i Malmö (Lunds ärkestifts urkundsbok 4:152) knyter Niels Jensen Present till syskonen Bille."
        }
      ],
      "parsedText": {
        "sv": "GÅVOBREVET I MALMÖ — 27 MARS 1471\n\nNiels Jensen till Vollerup skänker en tomt till Helgeandshuset i Malmö tillsammans med syskonen Jørgen, Jens, Kirstine och Katrine Bille, som arvingar efter deras morbror dekanen Trued Jensen (Due) i Lund.\n\nKälla: Kenth Hansen, Medeltida stadsaristokrati (Lund 2020), s. 354 nr 83 (Lunds ärkestifts urkundsbok 4:152).",
        "notes": "Nutida foto av S:t Petri kyrka i Malmö (CC BY-SA 3.0)."
      }
    },
    {
      "id": "art-tjorn-bondgard",
      "title": "Historiskt kulturlandskap på Tjörn",
      "branch": "fm",
      "category": "places",
      "type": "Äldre arkivfoto · Bohuslän",
      "date": "Tidigt 1900-tal · Bö & Tolleby, Tjörn",
      "year": 1942,
      "imageUrl": "assets/images/tjorn-bondgard-arkiv.jpg",
      "archiveRef": "Tjörn, Bohuslän · Stenmurar, väderkvarn & bondgårdar",
      "credit": "Wikimedia Commons · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tj%C3%B6rn,_Bohusl%C3%A4n,_Sweden_(12923436893).jpg",
      "summary": "Äldre svartvitt arkivfoto av det bohuslänska jordbrukslandskapet på Tjörn — samma stenmurar, hagar och gårdar som präglade bröderna Niklas Albin Johansson i Bö (1880–1942) och Axel Ivar Johansson i Tolleby (1882–1958).",
      "peopleIds": [
        "niklas-albin-johansson",
        "axel-ivar-johansson",
        "gustav-johansson"
      ],
      "placeId": "bo-tjorn",
      "compareWith": [
        "art-slaktparmen",
        "art-stenkyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Jordbrukslandskapet på Tjörn",
          "x": 0.55,
          "y": 0.52,
          "zoom": 2.0,
          "note": "Niklas Albin Johansson köpte gård i Bö 1919 och förde vidare släktpärmen som blev nyckeln till hela Tjörn-grenen."
        }
      ],
      "parsedText": {
        "sv": "TJÖRN UNDER TIDIGT 1900-TAL\n\nÄldre arkivfotografi från Tjörn i Bohuslän (Public domain). Visar det öppna betes- och gårdlandskapet kring gårdarna i Stenkyrka socken (Tolleby, Bö, Sunna och Olsnäs).",
        "notes": "Public domain arkivfotografi via Wikimedia Commons."
      }
    },
    {
      "id": "art-edvin-dop-1866",
      "title": "Originalscan · Edvin Tobiasson Sandbloms dopnotis (1866)",
      "branch": "ff",
      "category": "documents",
      "type": "Originalkyrkbok · Riksarkivet",
      "date": "2 & 10 maj 1866",
      "year": 1866,
      "imageUrl": "assets/images/edvin-sandblom-dop-1866.jpg",
      "archiveRef": "Krokstads kyrkoarkiv, C/7 (1861–1869), s. 71, nr 40 · Bild A0019121_00040",
      "credit": "Riksarkivet · Landsarkivet i Göteborg (Public domain)",
      "sourceUrl": "https://sok.riksarkivet.se/bildvisning/A0019121_00040",
      "summary": "Skannat originaluppslag ur 1866 års födelse- och dopbok för Krokstads Moder-Församling. På rad nr 40 står Edvin (född 2 maj, döpt 10 maj), son till torparen Tobias Andersson och hustrun Maria (Maja) Nilsdotter (38 år) på Hoffoss — mannen som på 1880-talet antog soldatnamnet Sandblom! På exakt samma sida finns dessutom två andra direkta anfamiljer: rad nr 38 (Johannes Eriksson & Anna Maria Johansdotter på Åseröd) och rad nr 43 (Edvins blivande svärfar Carl Nilsson på Bodilsröd).",
      "peopleIds": [
        "edvin-tobiasson-sandblom",
        "tobias-andersson-krokstad",
        "maja-nilsdotter-krokstad",
        "carl-nilsson-krokstad",
        "johannes-eriksson-aserod",
        "anna-maria-johansdotter-aserod"
      ],
      "placeId": "krokstad",
      "compareWith": [
        "art-krokstads-kyrka",
        "art-sanne-kyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Nr 40 · Edvin (2 maj 1866)",
          "x": 0.28,
          "y": 0.62,
          "zoom": 2.4,
          "note": "Nr 40: Född Maj 2, döpt Maj 10 — Edvin. Föräldrar: Torp. Tobias Andersson & H. Maja Nilsdr, pag 115 Hoffoss (modrens ålder 38 år)."
        },
        {
          "id": "h2",
          "label": "Nr 38 · Åseröd (Johannes Eriksson)",
          "x": 0.34,
          "y": 0.32,
          "zoom": 2.4,
          "note": "Nr 38 (Augusta Mathilda, syster till din anmoder Anna Lisa): bekräftar tydligt faderns namn 'Torp. Johs Eriksson' och 'Anna Maja Johansdr, pag 266 Åseröd'."
        },
        {
          "id": "h3",
          "label": "Nr 43 · Carl Nilsson (Bodilsröd)",
          "x": 0.34,
          "y": 0.9,
          "zoom": 2.4,
          "note": "Nr 43: Torp. Carl Nilsson på Bodilsröd — Maja Nilsdotters äldre bror och Edvins blivande svärfar (far till Augusta Carlsdotter, 1872)!"
        }
      ],
      "parsedText": {
        "sv": "1866 ÅRS FÖDELSE- OCH DOPBOK FÖR KROKSTADS MODER-FÖRSAMLING (s. 71)\n\nNr 40 · Födelse: Maj 2 · Döpelse: Maj 10 · Kön: m.\nDopnamn: Edvin\nFöräldrar: Torp. Tobias Andersson & H. Maja Nilsdr\nHemvist: pag 115 Hoffoss · Modrens ålder: 38\nDopvittnen: Häg. And. Hermansson i Söbbön & h. Brita Andersdr i Söbbön\nDöpt af G. L. Dahl.\n\nKälla: Riksarkivet, Krokstads kyrkoarkiv SE/GLA/13290/C/7, s. 71, bild A0019121_00040.",
        "notes": "Autentiskt beskuret originalutdrag ur Riksarkivets öppna digitala kyrkboksarkiv (1866, över 150 år gammalt)."
      }
    },
    {
      "id": "art-sanne-kyrka",
      "title": "Sanne kyrka · Stora Lersäter & Ulkeröd",
      "branch": "ff",
      "category": "places",
      "type": "Platsfoto · Bohuslän",
      "date": "Anor ca 1650–1800",
      "year": 1650,
      "imageUrl": "assets/images/sanne-kyrka.jpg",
      "archiveRef": "Sanne socken, Sörbygden, Munkedals kommun",
      "credit": "Tony Martinsson · Wikimedia Commons (CC BY-SA 4.0)",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sanne_kyrka,_2014.jpg",
      "summary": "Sanne kyrka i Sörbygden i norra Bohuslän — hemsocken för de äldsta kända anorna på farfars Sandblom-sida! På Stora Lersäter i Sanne levde Göde Jonsson (ca 1650–1740, 90 år) och Karin Jonsdotter (ca 1665–1719), vilkas dotter Ingeborg Gödesdotter döptes här 1701 och vigdes 1722 med Sven Rasmusson. Här på Ulkeröd föddes även Nils Pehrsson 1793 (gemensam anfar i kusingiftet mellan Edvin Sandblom och Augusta Carlsdotter).",
      "peopleIds": [
        "gode-jonsson-lersater",
        "karin-jonsdotter-lersater",
        "ingeborg-godesdotter-sanne",
        "rasmus-svensson-siman",
        "per-hansson-ulkerod",
        "marta-nilsdotter-ulkerod",
        "nils-pehrsson-sanne"
      ],
      "placeId": "sanne",
      "compareWith": [
        "art-krokstads-kyrka",
        "art-rannelanda-kyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Sanne sockenkyrka",
          "x": 0.45,
          "y": 0.48,
          "zoom": 1.9,
          "note": "Här i Sanne kyrkböcker (SE/GLA/13456) finns dop, vigslar och begravningar för familjerna på Stora Lersäter (1650–1766) och Ulkeröd (1753–1800)."
        }
      ],
      "parsedText": {
        "sv": "SANNE SOCKEN I SÖRBYGDEN (ca 1650–1800)\n\n• Stora Lersäter: Göde Jonsson (ca 1650–1740) & Karin Jonsdotter (ca 1665–1719); dottern Ingeborg Gödesdotter (döpt 20 okt 1701, vigd 28 dec 1722); trolige sonen Rasmus (döpt 6 aug 1728).\n• Ulkeröd: Per Hansson (ca 1753–1800) & Marta Nilsdotter; sonen Nils Pehrsson (f. 12 aug 1793).",
        "notes": "Foto 2014 av Tony Martinsson via Wikimedia Commons (CC BY-SA 4.0)."
      }
    },
    {
      "id": "art-rannelanda-kyrka",
      "title": "Rännelanda kyrka · Härö & Sälgfjället (Dalsland)",
      "branch": "ff",
      "category": "places",
      "type": "Platsfoto · Dalsland",
      "date": "Anor ca 1700–1735",
      "year": 1722,
      "imageUrl": "assets/images/rannelanda-kyrka.jpg",
      "archiveRef": "Rännelanda socken, Valbo härad, Dalsland",
      "credit": "Wikimedia Commons (CC0 Public domain)",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:R%C3%A4nnelanda_kyrka.jpg",
      "summary": "Rännelanda kyrka i Dalsland, strax över landskapsgränsen öster om Sanne och Krokstad. Härifrån — från gården Härö — kom Sven Rasmusson när han den 28 december 1722 vigdes i Sanne med Ingeborg Gödesdotter från Stora Lersäter. År 1735 bodde paret åter i Rännelanda, på Sälgfjället.",
      "peopleIds": [
        "sven-rasmusson-rannelanda",
        "ingeborg-godesdotter-sanne"
      ],
      "placeId": "rannelanda",
      "compareWith": [
        "art-sanne-kyrka",
        "art-krokstads-kyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Rännelanda (Härö & Sälgfjället)",
          "x": 0.48,
          "y": 0.45,
          "zoom": 1.9,
          "note": "Sven Rasmusson från Härö i Rännelanda (vigselnotis Sanne 1722-12-28) och bosatt på Sälgfjället i Rännelanda 1735."
        }
      ],
      "parsedText": {
        "sv": "RÄNNELANDA SOCKEN, DALSLAND\n\nSven Rasmusson (från Härö i Rännelanda) vigdes 28 december 1722 i Sanne med Ingeborg Gödesdotter från Stora Lersäter. Troliga föräldrar till Rasmus Svensson Fiman i Österbön.",
        "notes": "Foto via Wikimedia Commons (CC0)."
      }
    },
    {
      "id": "art-eva-dop-1839",
      "title": "Originalscan · Eva \"Stinasdotter\" Laxells dopnotis (1839)",
      "branch": "mm",
      "category": "documents",
      "type": "Originalkyrkbok · SSHY Finland",
      "date": "17 & 21 juli 1839",
      "year": 1839,
      "imageUrl": "assets/images/eva-laxell-dop-1839.jpg",
      "archiveRef": "Hitis församling (Hiittinen), Födda och döpta 1839, bild 53 · SSHY",
      "credit": "Finlands Släkthistoriska Förening (SSHY · Public domain)",
      "sourceUrl": "https://www.sukuhistoria.fi/sshy/kirjat/Kirkonkirjat/hiittinen/syntyneet_1829-1860_jk403/53.htm",
      "summary": "Originaluppslag ur Hitis församlings födelse- och dopbok år 1839 (Åbolands ytterskärgård). Nere under gårdsnamnet 'Vänoxa' står nyckelnotisen som löste släktgåtan: 'Mellangårds Pigan Hedda Stinas oägta barn Eva föddes den 17 och döptes den 21 Julii' — utan angiven far! Modern Hedda Stina Höglund gifte sig med sjömannen Gustaf Adolf Laxell först nästan två år senare (1841), vilket visade att Ullner-linjen på nätet inte kunde räknas som biologiska anor.",
      "peopleIds": [
        "eva-laxell",
        "hedvig-christina-hoglund",
        "gustaf-adolf-laxell"
      ],
      "placeId": "hitis",
      "compareWith": [
        "art-hitis-kyrka",
        "art-dragsfjard-kyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Vänoxa · 17 juli 1839 (Eva)",
          "x": 0.48,
          "y": 0.72,
          "zoom": 2.4,
          "note": "'Vänoxa: Mellangårds Pigan Hedda Stinas oägta barn Eva föddes den 17 och döptes den 21 Julii.' Ingen far är inskriven."
        }
      ],
      "parsedText": {
        "sv": "HITIS FÖRSAMLING — FÖDDE OCH DÖPTE ÅR 1839 (bild 53)\n\nVänoxa: Mellangårds Pigan Hedda Stinas oägta barn Eva föddes den 17 och döptes den 21 Julii. Faddrar: Skräddaren Henrik Sandell med Hustru Hedda, Snickaren Anders Blomqvist med Hustru Hedda. M. 28 år gl.\n\nKälla: SSHY, Hitis (Hiittinen) syntyneet 1829–1860 (JK403), bild 53.",
        "notes": "Autentiskt utdrag ur Hitis födelsebok 1839 (över 185 år gammal handling, fri att återge)."
      }
    },
    {
      "id": "art-hellevad-kirke",
      "title": "Hellevad Kirke · Allerup i Vendsyssel (Nordjylland)",
      "branch": "mf",
      "category": "places",
      "type": "Platsfoto · Nordjylland",
      "date": "Anor 1800-tal · 1900-tal",
      "year": 1889,
      "imageUrl": "assets/images/hellevad-kirke.jpg",
      "archiveRef": "Hellevad sogn, Dronninglund herred, Hjørring amt",
      "credit": "Tomasz Sienicki · Wikimedia Commons (CC BY-SA 3.0)",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hellevad_Kirke_juni_2010_ubt-11.JPG",
      "summary": "Hellevad medeltida landsortskyrka i Vendsyssel på Nordjylland, med murankare från 1759 på tornet. I byn Allerup i Hellevad socken föddes morfars mor Sine Nielsen (f. Jørgensen 1889) samt hennes far Jakob Jørgensen — en central knutpunkt för nio anor på morfars danska sida.",
      "peopleIds": [
        "sine-nielsen",
        "jakob-jorgensen",
        "lars-peter-jorgensen",
        "marie-jensdatter-bronderslev"
      ],
      "placeId": "hellevad",
      "compareWith": [
        "art-orum-kirke",
        "art-hals-kirke"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Hellevad Kirke (Allerup)",
          "x": 0.42,
          "y": 0.48,
          "zoom": 1.9,
          "note": "Sockenkyrka för Allerup i Hellevad sogn, där Sine Jørgensen (1889–1981) och Jakob Jørgensen (1860–1940) föddes."
        }
      ],
      "parsedText": {
        "sv": "HELLEVAD SOGN, HJØRRING AMT (NORDJYLLAND)\n\nHemsocken för Allerup, där Sine Nielsen (f. Jørgensen 1889) och hennes far Jakob Jørgensen (1860–1940) hade sina rötter.",
        "notes": "Foto juni 2010 via Wikimedia Commons (CC BY-SA 3.0)."
      }
    },
    {
      "id": "art-klovedal-kyrka",
      "title": "Klövedals kyrka · Sunna på Tjörn",
      "branch": "fm",
      "category": "places",
      "type": "Platsfoto · Tjörn, Bohuslän",
      "date": "Dop 1789 · Sunna Östergård",
      "year": 1789,
      "imageUrl": "assets/images/klovedal-kyrka.jpg",
      "archiveRef": "Klövedals socken, Tjörn · SE/GLA/13286/C/3",
      "credit": "Wikimedia Commons (CC BY 1.0)",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kl%C3%B6vedals_kyrka_3.jpg",
      "summary": "Klövedals kyrka på västra Tjörn — sockenkyrkan för gården Sunna Östergård! I Klövedals födelsebok (C/3, s. 45, bild C0041330_00032) löstes gåtan om Anna Rutgersdotter: Rutger Olsson och Helena Persdotter i Sunna fick dottern Annika den 24 april 1789 (exakt 36 år gammal när Anders Samuel föddes 1825!), medan en yngre syster Anna född 1792 hade ett dödskors vid namnet.",
      "peopleIds": [
        "rutger-olsson",
        "anna-rutgersdotter"
      ],
      "placeId": "sunna",
      "compareWith": [
        "art-stenkyrka",
        "art-valla-kyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Klövedals kyrka (Sunna)",
          "x": 0.5,
          "y": 0.55,
          "zoom": 1.9,
          "note": "Sockenkyrka för Sunna på Tjörn, där släkten Måneskölds ättlingar bodde i generationer."
        }
      ],
      "parsedText": {
        "sv": "KLÖVEDALS KYRKOARKIV — SUNNA ÖSTERGÅRD\n\nI Klövedals födelsebok C/3 (bild C0041330_00032) föddes Annika den 24 april 1789 i Sunna som dotter till Rutger Olsson och Helena Persdotter — länken som knyter släkten vidare till Månesköld på Olsnäs.",
        "notes": "Foto via Wikimedia Commons (CC BY 1.0)."
      }
    },
    {
      "id": "art-ringsted-bendts",
      "title": "S:t Bendts Kirke i Ringsted · Valdemarernas gravkyrka",
      "branch": "fm",
      "category": "places",
      "type": "Platsfoto · Medeltida kungakyrka",
      "date": "Invigd 1170 · Ringsted, Själland",
      "year": 1170,
      "imageUrl": "assets/images/ringsted-bendts.jpg",
      "archiveRef": "Sankt Bendts Kirke, Ringsted, Själland, Danmark",
      "credit": "Wikimedia Commons (CC BY 3.0)",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sankt_Bendts_Kirke.jpg",
      "summary": "S:t Bendts Kirke i Ringsted — Skandinaviens första stora tegelkyrka, invigd midsommaren 1170 vid en storslagen ceremoni där hertig Knud Lavard helgonförklarades samtidigt som hans sonson kröntes. Under kyrkgolvet vilar flera av dina väl belagda danska kunganor i obruten rad: Knud Lavard (d. 1131), Valdemar I den store (d. 1182), drottning Sofia av Minsk (d. 1198) och Valdemar II Sejr (d. 1241)!",
      "peopleIds": [
        "knud-lavard",
        "valdemar-i-danmark",
        "sofia-av-minsk",
        "valdemar-ii-sejr",
        "hertig-knud-valdemarsen"
      ],
      "placeId": "skarsholm",
      "compareWith": [
        "art-valdemar-sofia-1157",
        "art-soro-klosterkirke-hvide"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Kungagravarna i Ringsted",
          "x": 0.42,
          "y": 0.54,
          "zoom": 1.9,
          "note": "Här i S:t Bendts Kirke vilar både Knud Lavard, Valdemar I den store, drottning Sofia och Valdemar II Sejr."
        }
      ],
      "parsedText": {
        "sv": "S:T BENDTS KIRKE, RINGSTED (INVIGD 1170)\n\nValdemarernas kungliga gravkyrka på Själland. Invigdes 25 juni 1170 när Knud Lavards skrin lades på högaltaret av ärkebiskop Eskil och Valdemar I den store.",
        "notes": "Foto via Wikimedia Commons (CC BY 3.0)."
      }
    },
    {
      "id": "art-valdemar-sofia-1157",
      "title": "Bröllopsmyntet 1157 · Valdemar den store & Sofia av Minsk",
      "branch": "fm",
      "category": "documents",
      "type": "Samtida silvermynt (brakteat) · 1157",
      "date": "1157",
      "year": 1157,
      "imageUrl": "assets/images/valdemar-sofia-1157.jpg",
      "archiveRef": "Nationalmuseet, Köpenhamn · Den Kongelige Mønt- og Medaillesamling (KMM-57736)",
      "credit": "Nationalmuseet · Wikimedia Commons (CC BY-SA 4.0)",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:1157_brakteat_til_minde_om_brylluppet_mellem_Valdemar_den_Store_og_Sophie_af_MinskKMM-57736.jpg",
      "summary": "En unik, äkta samtida silverbrakteat präglad 1157 till minne av kungabröllopet i Viborg mellan kung Valdemar I den store (till vänster med krona och svärd) och drottning Sofia av Minsk (till höger, dotter till drottning Richeza av Polen)! Båda är dina direkta anor i generation 27 (väl underbyggd väg ~97 % via Valdemar Sejr) — och myntet visar två av dina 1100-talsanor avbildade mitt i samtiden.",
      "peopleIds": [
        "valdemar-i-danmark",
        "sofia-av-minsk",
        "valdemar-ii-sejr"
      ],
      "placeId": "skarsholm",
      "compareWith": [
        "art-valdemar-ii-sejr",
        "art-sven-tveskagg-mynt"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Kung Valdemar I & Drottning Sofia",
          "x": 0.5,
          "y": 0.45,
          "zoom": 2.0,
          "note": "Präglat 1157 efter slaget på Grathe Hede, då Valdemar den store blev ensam kung av Danmark och gifte sig med Sofia av Minsk."
        }
      ],
      "parsedText": {
        "sv": "SAMTIDA BRÖLLOPSBRAKTEAT — DANMARK 1157\n\nSilvermynt präglat vid Valdemar I den stores och Sofia av Minsks giftermål år 1157. Ett av Nordens mest anmärkningsvärda samtida medeltidsmynt.\n\nSamling: Den Kongelige Mønt- og Medaillesamling, Nationalmuseet (KMM-57736).",
        "notes": "Äkta samtida museifotografi från Nationalmuseet i Köpenhamn (CC BY-SA 4.0)."
      }
    },
    {
      "id": "art-sven-tveskagg-mynt",
      "title": "Sven Tveskäggs silverpenning (ca 995) · Nordens äldsta kungamynt",
      "branch": "fm",
      "category": "documents",
      "type": "Samtida vikingamynt · ca 995",
      "date": "ca 995",
      "year": 995,
      "imageUrl": "assets/images/sven-tveskagg-mynt.png",
      "archiveRef": "Silverpenning · Inskrift: +ZVEN REX AD DENER / +GODWINE M-AN DNER",
      "credit": "Nationalmuseet / Wikimedia Commons (CC BY 4.0)",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Swein_Forkbeard_silver_penning_995.png",
      "summary": "En äkta samtida silverpenning präglad omkring 995 för vikingakungen Sven Tveskägg (Harald Blåtands son och erövrare av England 1013). Inskriften '+ZVEN REX AD DENER' ('Sven, danernas kung') gör detta till det allra första myntet i Danmarks historia som bär kungens eget namn — präglat ungefär samtidigt som hans svärson/samtida Olof Skötkonung slog Sveriges första mynt i Sigtuna!",
      "peopleIds": [
        "sven-tveskagg",
        "harald-blatand",
        "estrid-svensdotter"
      ],
      "placeId": "jelling",
      "compareWith": [
        "art-olof-skotkonung-mynt",
        "art-jelling-runesten"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "+ZVEN REX AD DENER",
          "x": 0.29,
          "y": 0.5,
          "zoom": 2.2,
          "note": "Åtsidan bär kungens porträtt och inskriften '+ZVEN REX AD DENER' — Sven, danernas kung — slaget av myntmästaren Godwine ca 995."
        }
      ],
      "parsedText": {
        "sv": "SVEN TVESKÄGGS SILVERPENNING (ca 995)\n\nÅtsida: +ZVEN REX AD DENER (Sven, kung över danerna)\nFrånsida: +GODWINE M-AN DNER (Myntmästare Godwine i Danmark)\n\nPräglat samtidigt som Olof Skötkonungs Sigtunamynt — båda kungarna är dina väl underbyggda 900-talsanor!",
        "notes": "Samtida vikingatida silvermynt, Wikimedia Commons (CC BY 4.0)."
      }
    },
    {
      "id": "art-bille-vapen",
      "title": "Ätten Billes vapensköld · Danmarks Adels Aarbog",
      "branch": "fm",
      "category": "heraldry",
      "type": "Heraldiskt vapen · Dansk uradel",
      "date": "1300–1500-tal · Litografi 1890",
      "year": 1471,
      "imageUrl": "assets/images/bille-vapen.jpg",
      "archiveRef": "Danmarks Adels Aarbog (1890) · Ätten Bille",
      "credit": "Danmarks Adels Aarbog · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Coatofarms-Bille.jpg",
      "summary": "Den urgamla danska stormannasläkten Billes vapensköld (kluven och tre gånger delad i silver och rött, med vildman som sköldhållare). Det är via Inger Eriksdatter Bille (änka på Vollerup 1486, knuten till syskonen Bille genom gåvobrevet i Malmö 27 mars 1471), hennes far Erik Bille och farfar Bent Jonsen Bille som huvudvägen (~97 %) leder vidare till Skarsholm och kung Valdemar II Sejr!",
      "peopleIds": [
        "inger-eriksdatter-bille",
        "erik-bentsen-bille",
        "bent-jonsen-bille"
      ],
      "placeId": "malmo",
      "compareWith": [
        "art-hvide-vapen",
        "art-daa-vapen"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Billes sköldmärke",
          "x": 0.56,
          "y": 0.65,
          "zoom": 2.0,
          "note": "Ätten Billes schackrutade vapensköld i rött och silver, en av Danmarks mest inflytelserika adelsätter under senmedeltiden."
        }
      ],
      "parsedText": {
        "sv": "ÄTTEN BILLE (DANSK URADEL)\n\nHuvudlänken i din ~97 %-väg till Valdemar Sejr:\nTorben Nielsen Present → Inger Eriksdatter Bille (nämnd som änka på Vollerup 1486; brevet i Malmö 1471) → Erik Bille → Bent Jonsen Bille g.m. Inger Torbensdatter Galen.",
        "notes": "Färglitografi ur Danmarks Adels Aarbog (Public domain)."
      }
    },
    {
      "id": "art-hvide-vapen",
      "title": "Ätten Hvides vapensköld · Skjalm Hvides ätt",
      "branch": "fm",
      "category": "heraldry",
      "type": "Heraldiskt vapen · Dansk stormannaätt",
      "date": "1100–1300-tal · Litografi 1800-tal",
      "year": 1150,
      "imageUrl": "assets/images/hvide-vapen.jpg",
      "archiveRef": "Danmarks Adels Aarbog · Hvidesläkten",
      "credit": "Wikimedia Commons · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Coatofarms-Hvide.jpg",
      "summary": "En sjuuddig stjärna i silver på blå sköld — ett av Hvidesläktens heraldiska märken (senare även fört i olika grenar under medeltiden). Via Inger Galens far Torben Pedersen Galen, kungliga rådet Jon Jonsen Litle, Cecilie Ebbesdatter, Ebbe Sunesen (stupad vid Lena 1208), Sune Ebbesen och Ebbe Skjalmsen når din släkt (~90 %) ända upp till Skjalm Hvide (d. ca 1113), Knud Lavards fosterfar.",
      "peopleIds": [
        "skjalm-hvide",
        "ebbe-skjalmsen-hvide",
        "sune-ebbesen-hvide",
        "ebbe-sunesen-hvide",
        "cecilie-ebbesdatter-hvide"
      ],
      "placeId": "soro",
      "compareWith": [
        "art-bille-vapen",
        "art-soro-klosterkirke-hvide"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Hvidesläktens vapen",
          "x": 0.5,
          "y": 0.72,
          "zoom": 2.0,
          "note": "Skjalm Hvides ätt dominerade Själland under 1100- och 1200-talen och grundade Sorø kloster (ärkebiskop Absalon tillhörde en sidogren)."
        }
      ],
      "parsedText": {
        "sv": "HVIDESLÄKTEN (SKJALM HVIDES ÄTT)\n\nGenom Inger Torbensdatter Galens far Torben Pedersen Galen leder en väl belagd kedja (~90 %) via Jon Jonsen Litle och Ebbe Sunesen (stupad 1208) upp till Skjalm Hvide (d. ca 1113).",
        "notes": "Äldre dansk vapenlitografi, Public domain."
      }
    },
    {
      "id": "art-kungslena-1208",
      "title": "Minnesstenen vid Kungslena · Slaget vid Lena (1208)",
      "branch": "fm",
      "category": "places",
      "type": "Platsfoto · Medeltida slagfält",
      "date": "31 januari 1208",
      "year": 1208,
      "imageUrl": "assets/images/kungslena-1208.jpg",
      "archiveRef": "Kungslena, Tidaholms kommun, Västergötland",
      "credit": "Wikimedia Commons (CC BY-SA 3.0)",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Battle_of_Lena_memorial.jpg",
      "summary": "Minnesmonumentet vid Kungslena i Västergötland, där det berömda slaget vid Lena stod den 31 januari 1208. Den danska hjälphären som skulle återinsätta kung Sverker den yngre leddes av dina direkta förfäders bröder och din anfar Ebbe Sunesen Hvide — som stupade här på slagfältet tillsammans med sin bror Lars Sunesen!",
      "peopleIds": [
        "ebbe-sunesen-hvide",
        "sune-ebbesen-hvide",
        "cecilie-ebbesdatter-hvide"
      ],
      "placeId": "kartorp",
      "compareWith": [
        "art-hvide-vapen",
        "art-soro-klosterkirke-hvide"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Slaget vid Lena (31 jan 1208)",
          "x": 0.49,
          "y": 0.48,
          "zoom": 1.9,
          "note": "Här stupade din anfar Ebbe Sunesen (Hvide) den 31 januari 1208 när den svenska bonde- och ryttarhären under Erik Knutsson besegrade den danska hären."
        }
      ],
      "parsedText": {
        "sv": "SLAGET VID LENA — 31 JANUARI 1208\n\nI Kungslena i Västergötland möttes Erik Knutssons svenska här och kung Sverker den yngres danska hjälphär under ledning av Ebbe Sunesen Hvide (svärfar till Sverker och din direkta anfar i generation 27). Ebbe Sunesen stupade i slaget.",
        "notes": "Foto av minnesstenen vid Kungslena, Wikimedia Commons (CC BY-SA 3.0)."
      }
    },
    {
      "id": "art-augusta-dop-1872",
      "title": "Originalscan · Augusta Carlsdotters dopnotis (1872)",
      "branch": "ff",
      "category": "documents",
      "type": "Originalkyrkbok · Riksarkivet",
      "date": "20 & 29 september 1872",
      "year": 1872,
      "imageUrl": "assets/images/augusta-carlsdotter-dop-1872.jpg",
      "archiveRef": "Krokstads kyrkoarkiv, C/8 (1870–1880), s. 17, nr 57 · Bild A0019122_00022",
      "credit": "Riksarkivet · Landsarkivet i Göteborg (Public domain)",
      "sourceUrl": "https://sok.riksarkivet.se/bildvisning/A0019122_00022",
      "summary": "Skannat originaluppslag ur 1872 års födelse- och dopbok för Krokstads Moder-Församling. På rad nr 57 står Augusta (född 20 september, döpt 29 september), dotter till inhyseshjonet Carl Nilsson och hustrun Johanna Andersdotter på Bodilsröd (pag. 38) — kvinnan som gifte sig med sin kusin, soldaten Edvin Tobiasson Sandblom!",
      "peopleIds": [
        "augusta-carlsdotter-sandblom",
        "carl-nilsson-krokstad",
        "johanna-andersdotter-krokstad"
      ],
      "placeId": "krokstad",
      "compareWith": [
        "art-edvin-dop-1866",
        "art-anna-lisa-dop-1862"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Nr 57 · Augusta (20 sep 1872)",
          "x": 0.34,
          "y": 0.62,
          "zoom": 2.4,
          "note": "Nr 57: Född Sept 20, döpt 29 — Augusta. Föräldrar: Nilsson Carl, Inh. o. d. h. Andersdr Johanna, pag. 38 Bodilsröd."
        }
      ],
      "parsedText": {
        "sv": "1872 ÅRS FÖDELSE- OCH DOPBOK FÖR KROKSTADS MODER-FÖRSAMLING (s. 17)\n\nNr 57 · Födelse: Sept 20 · Döpelse: 29 · Kön: q.\nDopnamn: Augusta\nFöräldrar: Nilsson Carl, Inh. o. d. h. Andersdr Johanna\nHemvist: pag. 38 Bodilsröd\nDopvittnen: Jonasson Johannes, Häg. o. d. h. Åkerman Maja Greta i Bodilsröd. Döpt af H. Berg.\n\nKälla: Riksarkivet, Krokstad C/8, bild A0019122_00022.",
        "notes": "Originalscan från Riksarkivet (1872, Public domain)."
      }
    },
    {
      "id": "art-anna-lisa-dop-1862",
      "title": "Originalscan · Anna Lisa Johannesdotters dopnotis (1862)",
      "branch": "ff",
      "category": "documents",
      "type": "Originalkyrkbok · Riksarkivet",
      "date": "28 november & 2 december 1862",
      "year": 1862,
      "imageUrl": "assets/images/anna-lisa-dop-1862.jpg",
      "archiveRef": "Krokstads kyrkoarkiv, C/7 (1861–1869), s. 25, nr 110 · Bild A0019121_00017",
      "credit": "Riksarkivet · Landsarkivet i Göteborg (Public domain)",
      "sourceUrl": "https://sok.riksarkivet.se/bildvisning/A0019121_00017",
      "summary": "Originaluppslag ur 1862 års födelse- och dopbok för Krokstads Moder-Församling. Rad nr 110 gav det avgörande beviset för farfars farmors mor Anna Lisa Johannesdotter (född 28 nov 1862 på Åseröd): fadern var torparen Johannes Eriksson (inte Johannes Olofsson i Borgen) och modern Anna Maria Johansdotter (37 år, pag. 266 Åseröd).",
      "peopleIds": [
        "anna-lisa-johannesdotter-krokstad",
        "johannes-eriksson-aserod",
        "anna-maria-johansdotter-aserod"
      ],
      "placeId": "krokstad",
      "compareWith": [
        "art-edvin-dop-1866",
        "art-augusta-dop-1872"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Nr 110 · Anna Lisa (28 nov 1862)",
          "x": 0.34,
          "y": 0.68,
          "zoom": 2.4,
          "note": "Nr 110: Nov 28, döpt Dec 2 — Anna Lisa. Föräldrar: Eriksson Johannes, Torp. u. Åseröd / Johansdr Anna Maria hu, pag. 266 (modrens ålder 37)."
        }
      ],
      "parsedText": {
        "sv": "1862 ÅRS FÖDELSE- OCH DOPBOK FÖR KROKSTADS MODER-FÖRSAMLING (s. 25)\n\nNr 110 · Födelse: Nov 28 · Döpelse: Dec 2 · Kön: q.\nDopnamn: Anna Lisa\nFöräldrar: Eriksson Johannes, Torp. u. Åseröd / Johansdr Anna Maria hu.\nHemvist: pag. 266 · Modrens ålder: 37\n\nKälla: Riksarkivet, Krokstad C/7, bild A0019121_00017.",
        "notes": "Originalscan från Riksarkivet (1862, Public domain)."
      }
    },
    {
      "id": "art-axel-ivar-dop-1882",
      "title": "Originalscan · Axel Ivar Johanssons dopnotis (1882)",
      "branch": "fm",
      "category": "documents",
      "type": "Originalkyrkbok · Riksarkivet",
      "date": "29 december 1882 & 6 januari 1883",
      "year": 1882,
      "imageUrl": "assets/images/axel-ivar-dop-1882.jpg",
      "archiveRef": "Stenkyrka kyrkoarkiv (Tjörn), C/7 (1876–1893), nr 105 · Bild A0019453_00100",
      "credit": "Riksarkivet · Landsarkivet i Göteborg (Public domain)",
      "sourceUrl": "https://sok.riksarkivet.se/bildvisning/A0019453_00100",
      "summary": "Skannat originaluppslag ur Stenkyrka församlings födelse- och dopbok på Tjörn år 1882. På näst sista raden (nr 105) bekräftas Gustav Johanssons far Axel Ivar (född 29 dec 1882, döpt 6 jan 1883) som son till hemmansägaren Johan Nilsson och hustrun Anna Gustava Samuelsdotter i Tolleby (pag. 424) — en av nyckellänkarna i hela den 98 %-bekräftade Tjörnstammen!",
      "peopleIds": [
        "axel-ivar-johansson",
        "johan-nilsson",
        "anna-gustava-samuelsdotter"
      ],
      "placeId": "tolleby",
      "compareWith": [
        "art-vigsel-1915",
        "art-stenkyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Nr 105 · Axel Ivar (29 dec 1882)",
          "x": 0.34,
          "y": 0.83,
          "zoom": 2.4,
          "note": "Nr 105: Dec 29, döpt Jan 6 — Axel Ivar. Föräldrar: Nilsson Johan, hemm. äg. & h. Anna Gustava Samuelsdr, Tolleby pag. 424."
        }
      ],
      "parsedText": {
        "sv": "STENKYRKA FÖRSAMLING (TJÖRN) — FÖDELSE- OCH DOPBOK 1882\n\nNr 105 · Födelse: Dec 29 · Döpelse: Jan 6 (1883) · Kön: m.\nDopnamn: Axel Ivar\nFöräldrar: Nilsson Johan, hemmansägare & h. Anna Gustava Samuelsdotter\nHemvist: Tolleby, pag. 424\n\nKälla: Riksarkivet, Stenkyrka C/7 (SE/GLA/13501/C/7), bild A0019453_00100.",
        "notes": "Originalscan från Riksarkivet (1882, Public domain)."
      }
    },
    {
      "id": "art-anna-roy-dop-1886",
      "title": "Originalscan · Anna Matilda Ottilia Olausson Roys födelsenotis (1886)",
      "branch": "fm",
      "category": "documents",
      "type": "Originalkyrkbok · Riksarkivet SCB",
      "date": "1 september 1886",
      "year": 1886,
      "imageUrl": "assets/images/anna-roy-dop-1886.jpg",
      "archiveRef": "SCB Utdrag ur 1886 års födelsebok, Göteborgs Masthugg, nr 432 · Bild A0036366_00462",
      "credit": "Riksarkivet · SCB Utdrag (Public domain)",
      "sourceUrl": "https://sok.riksarkivet.se/bildvisning/A0036366_00462",
      "summary": "Originalutdrag ur 1886 års födelsebok för Göteborgs Masthuggs församling. Överst på sidan (nr 432) står farmors farmor Anna Matilda Ottilia, född 1 september 1886 som dotter till målaren Carl Olausson Roy och hustrun Josefina Matilda Svensdotter — upptäckten som öppnade en helt ny gren på farmors sida!",
      "peopleIds": [
        "anna-tolleby",
        "karl-olausson-roy",
        "josefina-matilda-svensdotter"
      ],
      "placeId": "masthugget",
      "compareWith": [
        "art-vigsel-1915",
        "art-karl-roy-dop-1863"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Nr 432 · Anna Mathilda Ottilia (1 sep 1886)",
          "x": 0.42,
          "y": 0.25,
          "zoom": 2.4,
          "note": "Nr 432: 1886 Sept 1 — Anna Mathilda Ottilia. Föräldrar: Roy Olausson, Carl målare & H:u Josefina Mathilda Svensdotter."
        }
      ],
      "parsedText": {
        "sv": "UTDRAG UR 1886 ÅRS FÖDELSEBOK FÖR MASTHUGGS FÖRSAMLING, GÖTEBORG\n\nNr 432 · 1886 Sept 1 · Anna Mathilda Ottilia\nFöräldrar: Roy Olausson, Carl, målare & H:u Josefina Mathilda Svensdotter\n\nKälla: Riksarkivet, SCB SE/RA/420401/01/H 1 AA/867, bild A0036366_00462.",
        "notes": "Originalscan från Riksarkivet (1886, Public domain)."
      }
    },
    {
      "id": "art-vigsel-1915",
      "title": "Originalscan · Vigselnotisen Axel Ivar & Anna Olausson Roy (1915)",
      "branch": "fm",
      "category": "documents",
      "type": "Originalkyrkbok · Riksarkivet SCB",
      "date": "14 september 1915",
      "year": 1915,
      "imageUrl": "assets/images/vigsel-axel-anna-1915.jpg",
      "archiveRef": "SCB Utdrag ur 1915 års lysnings- och vigselbok, Valla (Tjörn), nr 4 · Bild A0031172_00097",
      "credit": "Riksarkivet · SCB Utdrag (Public domain)",
      "sourceUrl": "https://sok.riksarkivet.se/bildvisning/A0031172_00097",
      "summary": "Originalutdrag ur 1915 års lysnings- och vigselbok för Valla församling på Tjörn. Rad nr 4 knäckte gåtan om Gustav Johanssons mors efternamn: den 14 september 1915 vigde kyrkoherde Valdus Bengtsson hemmanssonen Axel Ivar Johansson (f. 29/12 1882, Tolleby Mellangård) och hemmansägardottern Anna Matilda Ottilia Olausson Roy (f. 1/9 1886, från gården Efja)!",
      "peopleIds": [
        "axel-ivar-johansson",
        "anna-tolleby"
      ],
      "placeId": "valla-tjorn",
      "compareWith": [
        "art-axel-ivar-dop-1882",
        "art-anna-roy-dop-1886"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Nr 4 · Axel Ivar & Anna (14 sep 1915)",
          "x": 0.34,
          "y": 0.48,
          "zoom": 2.3,
          "note": "Nr 4: M. Axel Ivar Johansson, hem.son fr. Tolleby Mellang. i Stenkyrka (82 29/12) & Kv. Anna Matilda Ottilia Olausson Roy, hem.dotter fr. Efja (86 1/9), vigda 14 sept 1915."
        }
      ],
      "parsedText": {
        "sv": "UTDRAG UR 1915 ÅRS LYSNINGS- OCH VIGSELBOK FÖR VALLA FÖRSAMLING (TJÖRN)\n\nNr 4 · Vigda: 14 sept 1915 (Vigselförrättare: Valdus Bengtsson, Kyrkoherde)\nM.: Axel Ivar Johansson, hem.son, fr. Tolleby Mellang. i Stenkyrka, f. 82 29/12\nKv.: Anna Matilda Ottilia Olausson Roy, hem.dotter, fr. Efja, f. 86 1/9\n\nKälla: Riksarkivet, SCB SE/RA/420401/01/H 1 AA/1930, bild A0031172_00097.",
        "notes": "Originalscan från Riksarkivet (1915, över 110 år gammalt)."
      }
    },
    {
      "id": "art-karl-roy-dop-1863",
      "title": "Originalscan · Karl Olausson Roys dopnotis på Efja (1863)",
      "branch": "fm",
      "category": "documents",
      "type": "Originalkyrkbok · Riksarkivet",
      "date": "10 & 13 juni 1863",
      "year": 1863,
      "imageUrl": "assets/images/karl-roy-dop-1863.jpg",
      "archiveRef": "Valla kyrkoarkiv (Tjörn), C/5 (1861–1875), nr 36 · Bild A0027194_00014",
      "credit": "Riksarkivet · Landsarkivet i Göteborg (Public domain)",
      "sourceUrl": "https://sok.riksarkivet.se/bildvisning/A0027194_00014",
      "summary": "Skannat originaluppslag ur 1863 års födelse- och dopbok för Valla annexförsamling på Tjörn. Längst ner på sidan (nr 36) står Carl (född 10 juni, döpt 13 juni 1863), son till bonden Olaus Johansson och hustrun Britta Maria Jonasdotter (32 år) på gården Efja (p. 21) — målaren Karl Olausson Roy som senare flyttade till Masthugget i Göteborg!",
      "peopleIds": [
        "karl-olausson-roy",
        "olaus-johansson-efja",
        "britta-maria-jonasdotter-efja"
      ],
      "placeId": "valla-tjorn",
      "compareWith": [
        "art-anna-roy-dop-1886",
        "art-valla-kyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Nr 36 · Carl på Efja (10 jun 1863)",
          "x": 0.34,
          "y": 0.9,
          "zoom": 2.4,
          "note": "Nr 36: Juni 10, döpt Juni 13 — Carl. Föräldrar: Johansson Olaus, Bonde, och hans H. Britta Maria Jonasdotter, Efja p. 21 (modrens ålder 32)."
        }
      ],
      "parsedText": {
        "sv": "1863 ÅRS FÖDELSE- OCH DOPBOK FÖR VALLA ANNEXFÖRSAMLING (TJÖRN)\n\nNr 36 · Födelse: Juni 10 · Döpelse: Juni 13 · Kön: m.\nDopnamn: Carl\nFöräldrar: Johansson Olaus, Bonde, och hans H. Britta Maria Jonasdotter\nHemvist: Efja p. 21 · Modrens ålder: 32\n\nKälla: Riksarkivet, Valla C/5 (SE/GLA/13608/C/5), bild A0027194_00014.",
        "notes": "Originalscan från Riksarkivet (1863, Public domain)."
      }
    },
    {
      "id": "art-otto-theophanu-972",
      "title": "Originalpergament · Kejsar Otto II & Theophanus purpurfärgade vigselbrev (972)",
      "branch": "fm",
      "category": "documents",
      "type": "Samtida kejserligt originalpergament · 972",
      "date": "14 april 972",
      "year": 972,
      "imageUrl": "assets/images/otto-theophanu-vigselbrev-972.jpg",
      "archiveRef": "Niedersächsisches Landesarchiv, Staatsarchiv Wolfenbüttel (6 Urk 11)",
      "credit": "Staatsarchiv Wolfenbüttel · Wikimedia Commons (Public domain)",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Urkunde01.jpg",
      "summary": "Ett av medeltidens allra mest berömda bevarade originaldokument — 144,5 cm långt, färgat i kejserlig purpur med bysantinska djurmedaljonger och textad i äkta guldskrift! Den 14 april 972 utfärdades denna morgongåvourkund i Rom vid bröllopet mellan dina direkta 900-talsanor kejsar Otto II och den bysantinska prinsessan Theophanu (i närvaro av Otto I den store och påven Johannes XIII).",
      "peopleIds": [
        "kejsar-otto-ii",
        "theophanu-av-bysans",
        "kejsar-otto-i"
      ],
      "placeId": "magdeburg",
      "compareWith": [
        "art-otto-ii-theophanu",
        "art-otto-i-den-store"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Kejsar Otto II & Theophanu (guldskrift)",
          "x": 0.5,
          "y": 0.25,
          "zoom": 2.2,
          "note": "Inleds med 'IN NOMINE SCE ET INDIVIDUAE TRINITATIS OTTO DIVINA FAVENTE CLEMENTIA IMPERATOR AUGUSTUS' och nämner bruden 'THEOPHANU' i äkta guldskrift."
        },
        {
          "id": "h2",
          "label": "Bysantinska purpurmedaljonger & datum 972",
          "x": 0.5,
          "y": 0.8,
          "zoom": 2.2,
          "note": "Längst ner står dateringen den 14 april 972 (XVIII kl. maii, Anno dominice incarnationis DCCCCLXXII) samt Otto I:s och Otto II:s kejserliga monogram."
        }
      ],
      "parsedText": {
        "sv": "KEJSAR OTTO II & KEJSARINNAN THEOPHANUS VIGSELBREV — ROM 14 APRIL 972\n\nOriginalurkund i äkta guldskrift på purpurfärgat pergament (144,5 × 39,5 cm), utställd i Rom den 14 april 972 när kejsar Otto II gifte sig med den bysantinska prinsessan Theophanu (morgongåva med bl.a. gods i Istrien, Walcheren och Nederländerna).\n\nFörvaras i original: Niedersächsisches Landesarchiv, Staatsarchiv Wolfenbüttel (Signatur 6 Urk 11).",
        "notes": "Högupplöst reproduktion av originalpergamentet från 972 (Public domain)."
      }
    },
    {
      "id": "art-hedda-stina-dop-1812",
      "title": "Originalscan · Hedda Stina Höglunds dopnotis i Purunpää (1812)",
      "branch": "mm",
      "category": "documents",
      "type": "Originalkyrkbok · SSHY Finland",
      "date": "9 & 10 september 1812",
      "year": 1812,
      "imageUrl": "assets/images/hedda-stina-dop-1812.jpg",
      "archiveRef": "Dragsfjärds församling, Födda och döpta 1812, nr 24, bild 156 · SSHY",
      "credit": "Finlands Släkthistoriska Förening (SSHY · Public domain)",
      "sourceUrl": "https://www.sukuhistoria.fi/sshy/kirjat/Kirkonkirjat/dragsfjard/syntyneet_1780-1824_jk400/156.htm",
      "summary": "Originaluppslag ur Dragsfjärds födelse- och dopbok för september 1812. Under nr 24 ('Purunpää Hedda Stina') rättades det tidigare felaktiga födelseåret 1809: Hedvig Christina föddes den 9 och döptes den 10 september 1812 på Purunpää Östergård som dotter till drängen Johan Ersson och hans hustru Maria Eriksdotter (vigda fem veckor tidigare)!",
      "peopleIds": [
        "hedvig-christina-hoglund",
        "johan-ersson-rosendal",
        "maria-eriksdotter-stusnas"
      ],
      "placeId": "dragsfjard",
      "compareWith": [
        "art-dragsfjard-hfl-1812",
        "art-eva-dop-1839"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Nr 24 · Purunpää Hedda Stina (9 sep 1812)",
          "x": 0.45,
          "y": 0.62,
          "zoom": 2.3,
          "note": "Nr 24 (September): '9. 10. Purunpää Österg. Drängen Johan Erssons och dess Hustru Maria Eriksdotters barn Hedvig Christina.'"
        }
      ],
      "parsedText": {
        "sv": "DRAGSFJÄRDS FÖRSAMLING — FÖDDA OCH DÖPTA SEPTEMBER 1812 (bild 156)\n\nNr 24 · Purunpää, Hedda Stina · Född 9, döpt 10 september 1812\nPurunpää Österg. Drängen Johan Erssons och dess Hustru Maria Eriksdotters barn Hedvig Christina.\n\nKälla: SSHY, Dragsfjärd syntyneet 1780–1824 (JK400), bild 156.",
        "notes": "Originalscan från finska SSHY (1812, Public domain)."
      }
    },
    {
      "id": "art-dragsfjard-hfl-1812",
      "title": "Originalscan · Husförhörslängd Nordanå s. 130 (Dragsfjärd 1812–1819)",
      "branch": "mm",
      "category": "documents",
      "type": "Originalkyrkbok · SSHY Finland",
      "date": "1812–1819",
      "year": 1815,
      "imageUrl": "assets/images/dragsfjard-hfl-1812-s130.jpg",
      "archiveRef": "Dragsfjärds församling, Kommunionbok 1812–1819, s. 130 (Nordanå), bild 133 · SSHY",
      "credit": "Finlands Släkthistoriska Förening (SSHY · Public domain)",
      "sourceUrl": "https://www.sukuhistoria.fi/sshy/kirjat/Kirkonkirjat/dragsfjard/rippikirja_1812-1819_jk399/133.htm",
      "summary": "Nyckelsidan ur Dragsfjärds kommunionbok (husförhörslängd) 1812–1819, sida 130 (Nordanå). På tre rader direkt under varandra knyts hela mormors moderslinje ihop över tre gårdar: 'Dr. Joh. Ersson' (f. 1783, Rosendal), 'Hu. Maja Ersdr' (f. 1790, Stusnäs) och dottern 'Hedda Stina' (f. 1812, Purunpää) — vilket bevisade vägen bakåt till Rosendal och Stusnäs på 1600-talet!",
      "peopleIds": [
        "johan-ersson-rosendal",
        "maria-eriksdotter-stusnas",
        "hedvig-christina-hoglund"
      ],
      "placeId": "dragsfjard",
      "compareWith": [
        "art-hedda-stina-dop-1812",
        "art-dragsfjard-kyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Johan (Rosendal), Maria (Stusnäs) & Hedda Stina (Purunpää)",
          "x": 0.42,
          "y": 0.65,
          "zoom": 2.3,
          "note": "Tre rader som knyter ihop hela kedjan: Dr. Joh. Ersson (1783, Rosendal), Hu. Maja Ersdr (1790, Stusnäs) och Dr. Hedda Stina (1812, Purunpää)."
        }
      ],
      "parsedText": {
        "sv": "DRAGSFJÄRDS KOMMUNIONBOK 1812–1819 — SIDA 130 (NORDANÅ, bild 133)\n\n• Dr. Joh. Ersson — f. 1783 — Rosendal\n• Hu. Maja Ersdr — f. 1790 — Stusnäs\n• Dr. Hedda Stina — f. 1812 — Purunpää\n\nKälla: SSHY, Dragsfjärd rippikirja 1812–1819 (JK399), s. 130, bild 133.",
        "notes": "Originalscan från finska SSHY (1812–1819, Public domain)."
      }
    },
    {
      "id": "art-karl-den-store-mynt-812",
      "title": "Karl den stores samtida silverdenar (Mainz 812–814)",
      "branch": "fm",
      "category": "portraits",
      "type": "Samtida silvermynt · 812–814",
      "date": "812–814",
      "year": 812,
      "imageUrl": "assets/images/karl-den-store-mynt-812.jpg",
      "archiveRef": "Silverdenar präglad i Mainz · Inskrift: KAROLVS IMP AVG",
      "credit": "Wikimedia Commons · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Charlemagne_denier_Mayence_812_814.jpg",
      "summary": "En äkta, samtida silverdenar slagen under Karl den stores sista levnadsår (812–814) i Mainz. Till skillnad från Albrecht Dürers målning 700 år senare visar detta mynt kejsarens profilporträtt med lagerkrans och inskriften 'KAROLVS IMP AVG' medan han själv levde! (Linjen till Karl den store är märkt som trolig, gen 40.)",
      "peopleIds": [
        "karl-den-store"
      ],
      "placeId": "aachen",
      "compareWith": [
        "art-karl-den-store",
        "art-sven-tveskagg-mynt"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "KAROLVS IMP AVG (812–814)",
          "x": 0.5,
          "y": 0.48,
          "zoom": 2.0,
          "note": "Samtida profilporträtt av Karl den store med romersk kejsarkrans, slaget i Mainz 812–814."
        }
      ],
      "parsedText": {
        "sv": "KARL DEN STORES SILVERDENAR (812–814)\n\nInskrift: KAROLVS IMP AVG (Karolus Imperator Augustus).\nPräglad under Karl den stores livstid — en av de mycket få bevarade samtida avbildningarna av kejsaren.",
        "notes": "Public domain, Wikimedia Commons."
      }
    },
    {
      "id": "art-mieszko-ii-1027",
      "title": "Kung Mieszko II av Polen (Codex Mathildis · förlaga ca 1027)",
      "branch": "fm",
      "category": "portraits",
      "type": "1800-talsavritning av samtida bokmålning ca 1027",
      "date": "Förlaga ca 1027 (faksimil 1842)",
      "year": 1027,
      "imageUrl": "assets/images/mieszko-ii-1027.jpg",
      "archiveRef": "Codex Mathildis (original ca 1027, förkommet; avritat 1842)",
      "credit": "Wikimedia Commons · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Darstellung_Mieszkos_und_Mathildes_von_Schwaben.jpg",
      "summary": "Hertiginnan Mathilde av Schwaben överräcker den liturgiska boken 'Ordo Romanus' till kung Mieszko II Lambert av Polen (990–1034), som sitter krönt på tronen med spira. Originalminiatyren målades medan Mieszko II levde (ca 1027) och räddades åt eftervärlden genom denna noggranna akvarellkopia från 1842.",
      "peopleIds": [
        "mieszko-ii-polen",
        "richeza-av-lothringen"
      ],
      "placeId": "krakow",
      "compareWith": [
        "art-richeza-koln-1300",
        "art-boleslaw-i"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Kung Mieszko II på tronen",
          "x": 0.68,
          "y": 0.36,
          "zoom": 2.0,
          "note": "Mieszko II Lambert av Polen (gen 32), gift med Richeza av Lothringen och far till Kasimir I."
        }
      ],
      "parsedText": {
        "sv": "CODEX MATHILDIS (CA 1027)\n\nSamtida dedikationsbild av kung Mieszko II av Polen, bevarad genom 1842 års avritning.",
        "notes": "Public domain, Wikimedia Commons."
      }
    },
    {
      "id": "art-otto-i-elfenben-968",
      "title": "Kejsar Otto I den store · Samtida elfenbensrelief (ca 968)",
      "branch": "fm",
      "category": "portraits",
      "type": "Samtida elfenbensrelief · ca 968",
      "date": "ca 962–968",
      "year": 968,
      "imageUrl": "assets/images/otto-i-elfenben-968.jpg",
      "archiveRef": "Metropolitan Museum of Art, New York (41.100.157) · Magdeburgs antependium",
      "credit": "The Metropolitan Museum of Art · Open Access (Public domain)",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Christ_Magdeburg_Cathedral_Met_41.100.157.jpg",
      "summary": "En av 900-talets främsta bevarade samtida avbildningar av kejsar Otto I den store (912–973), skuren i elfenben redan under hans livstid för Magdeburgs domkyrka! Till vänster knäböjer den krönte kejsaren Otto I och överräcker en modell av Magdeburgs domkyrka till Kristus på tronen.",
      "peopleIds": [
        "kejsar-otto-i",
        "adelheid-av-burgund"
      ],
      "placeId": "magdeburg",
      "compareWith": [
        "art-otto-i-den-store",
        "art-otto-ii-theophanu"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Kejsar Otto I med Magdeburgs domkyrka",
          "x": 0.25,
          "y": 0.52,
          "zoom": 2.1,
          "note": "Den krönte figuren till vänster som håller kyrkomodellen är kejsar Otto I den store (ca 968)."
        }
      ],
      "parsedText": {
        "sv": "MAGDEBURGS ELFENBENSRELIEF (ca 968)\n\nKejsar Otto I den store (912–973) skänker Magdeburgs domkyrka till Kristus. Förvaras idag på Metropolitan Museum of Art i New York.",
        "notes": "Metropolitan Museum of Art Open Access (Public domain)."
      }
    },
    {
      "id": "art-henrik-i-sigill",
      "title": "Kung Henrik I Fågelfängarens samtida sigill (919–936)",
      "branch": "fm",
      "category": "portraits",
      "type": "Samtida kungasigill · 920-tal",
      "date": "919–936",
      "year": 925,
      "imageUrl": "assets/images/henrik-i-sigill.jpg",
      "archiveRef": "Otto Posse, Die Siegel der deutschen Kaiser und Könige · HEINRICVS REX",
      "credit": "Wikimedia Commons · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Siegel_Heinrich_I_Posse.JPG",
      "summary": "Det östfrankiska rikets förste saxiske kung Henrik I Fågelfängarens (876–936) eget samtida kungasigill, med inskriften 'HEINRICVS REX' runt kungens bild med lans och sköld. Far till kejsar Otto I den store.",
      "peopleIds": [
        "henrik-fagelfangaren",
        "heliga-matilda"
      ],
      "placeId": "magdeburg",
      "compareWith": [
        "art-otto-i-elfenben-968",
        "art-otto-theophanu-972"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "HEINRICVS REX",
          "x": 0.52,
          "y": 0.45,
          "zoom": 2.0,
          "note": "Samtida kungasigill för Henrik I Fågelfängaren (regerade 919–936)."
        }
      ],
      "parsedText": {
        "sv": "KUNG HENRIK I:S SIGILL (919–936)\n\nInskrift: HEINRICVS REX. Återgivet i Otto Posses standardverk om de tyska kungarnas sigill.",
        "notes": "Public domain, Wikimedia Commons."
      }
    },
    {
      "id": "art-jaroslav-sigill",
      "title": "Storfurst Jaroslav den vises samtida sigill (1000-tal)",
      "branch": "fm",
      "category": "portraits",
      "type": "Samtida furstesigill (avritning) · 1000-tal",
      "date": "ca 1019–1054",
      "year": 1030,
      "imageUrl": "assets/images/jaroslav-sigill.jpg",
      "archiveRef": "Novgorodfyndet (1994) · Jaroslav den vises blysigill",
      "credit": "Wikimedia Commons · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:YaroslavWiseSeal.jpg",
      "summary": "Avritning av det enda kända samtida blysigillet från Kievrikets storfurste Jaroslav den vise (978–1054, gift med svenska prinsessan Ingegerd Olofsdotter), arkeologiskt återfunnet i Novgorod 1994! Visar fursten i spetsig hjälm/furstehatt omgärdad av hans namn på fornslaviska.",
      "peopleIds": [
        "jaroslav-den-vise",
        "ingegerd-olofsdotter"
      ],
      "placeId": "kiev",
      "compareWith": [
        "art-jaroslav-ingegerd-fresk",
        "art-vladimir-den-store"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Jaroslavs sigill (Novgorod)",
          "x": 0.5,
          "y": 0.5,
          "zoom": 2.0,
          "note": "Samtida furstesigill tillhörigt Jaroslav den vise, funnet vid utgrävningarna i Novgorod 1994."
        }
      ],
      "parsedText": {
        "sv": "JAROSLAV DEN VISES BLYSIGILL (1000-TAL)\n\nFunnet vid arkeologiska utgrävningar i Novgorod 1994. Gift med Ingegerd Olofsdotter, dotter till Olof Skötkonung.",
        "notes": "Public domain, Wikimedia Commons."
      }
    },
    {
      "id": "art-wladyslaw-i-denar",
      "title": "Hertig Władysław I Hermans samtida silverdenar (ca 1080)",
      "branch": "fm",
      "category": "portraits",
      "type": "Samtida silvermynt · ca 1080–1102",
      "date": "ca 1080–1102",
      "year": 1085,
      "imageUrl": "assets/images/wladyslaw-i-denar.jpg",
      "archiveRef": "Polsk silverdenar · Första emissionen under Władysław I Herman",
      "credit": "Wikimedia Commons (CC BY-SA 4.0)",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Denar_W%C5%82adys%C5%82aw_I_Herman_pierwsza_emisja.jpg",
      "summary": "En knivskarp, äkta samtida silverdenar slagen för hertig Władysław I Herman av Polen (regerade 1079–1102), med hertigens porträtt i profil på åtsidan och en kyrkofasad med tre kors på frånsidan. Far till Bolesław III Snedmynt och farfars far till drottning Sofia av Minsk.",
      "peopleIds": [
        "wladyslaw-i-herman",
        "boleslaw-iii-polen"
      ],
      "placeId": "krakow",
      "compareWith": [
        "art-boleslaw-iii-bulla",
        "art-sven-tveskagg-mynt"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Hertig Władysław I Herman (profil)",
          "x": 0.25,
          "y": 0.5,
          "zoom": 2.0,
          "note": "Samtida profilporträtt av hertig Władysław I Herman av Polen (1079–1102)."
        }
      ],
      "parsedText": {
        "sv": "WŁADYSŁAW I HERMANS SILVERDENAR (ca 1080–1102)\n\nSamtida polskt silvermynt med hertigens profilbild.",
        "notes": "Foto via Wikimedia Commons (CC BY-SA 4.0)."
      }
    },
    {
      "id": "art-boleslaw-iii-bulla",
      "title": "Hertig Bolesław III Snedmynts samtida blysigill (1100-tal)",
      "branch": "fm",
      "category": "portraits",
      "type": "Samtida blysigill (bulla) · 1100-tal",
      "date": "1102–1138",
      "year": 1120,
      "imageUrl": "assets/images/boleslaw-iii-bulla.jpg",
      "archiveRef": "Arkeologiskt fynd · Hertig Bolesław III:s blybulla",
      "credit": "Wikimedia Commons (CC BY 3.0)",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bulla_Krzywoustego.jpg",
      "summary": "Äkta samtida blysigill (bulla) från hertig Bolesław III Snedmynt av Polen (1086–1138), far till drottning Richeza av Polen och morfar till Valdemar den stores drottning Sofia av Minsk! Visar hertigen stående med lans och sköld.",
      "peopleIds": [
        "boleslaw-iii-polen",
        "richeza-av-polen-drottning"
      ],
      "placeId": "krakow",
      "compareWith": [
        "art-wladyslaw-i-denar",
        "art-valdemar-sofia-1157"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Bolesław III:s blysigill",
          "x": 0.5,
          "y": 0.52,
          "zoom": 2.0,
          "note": "Samtida furstebulla för Bolesław III Snedmynt (1086–1138)."
        }
      ],
      "parsedText": {
        "sv": "BOLESŁAW III SNEDMYNTS BLYSIGILL (1102–1138)\n\nSamtida furstebulla som använts för att försegla hertigens brev.",
        "notes": "Wikimedia Commons (CC BY 3.0)."
      }
    },
    {
      "id": "art-skjalm-hvide-blyplatta",
      "title": "Skjalm Hvides gravplatta i bly · Sorø Klosterkirke",
      "branch": "fm",
      "category": "documents",
      "type": "Medeltida gravplatta i bly · 1100-tal",
      "date": "ca 1160-tal (för Skjalm d. ca 1113)",
      "year": 1113,
      "imageUrl": "assets/images/skjalm-hvide-blyplatta.jpg",
      "archiveRef": "Sorø Klosterkirke / Nationalmuseet · Inskrift: HIC IACET SCELMO AVVS DOMI ABSALONI ARCHIEPI",
      "credit": "Wikimedia Commons (CC BY 3.0)",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Skjalm_(blyplade).jpg",
      "summary": "Den äkta medeltida blyplattan från din anfar Skjalm Hvides (d. ca 1113) egen grav i Sorø Klosterkirke! När sonsonen ärkebiskop Absalon flyttade Skjalms kvarlevor till det nybyggda släktklostret i Sorø lades denna platta i graven med inskriften: 'HIC IACET SCELMO AVVS DOMI ABSALONI ARCHIEPI' ('Här vilar Skjalm, ärkebiskop herr Absalons farfar').",
      "peopleIds": [
        "skjalm-hvide",
        "ebbe-skjalmsen-hvide"
      ],
      "placeId": "soro",
      "compareWith": [
        "art-soro-klosterkirke-hvide",
        "art-hvide-vapen"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "HIC IACET SCELMO...",
          "x": 0.5,
          "y": 0.45,
          "zoom": 2.0,
          "note": "Latinsk gravinskrift i bly: 'Här vilar Skjalm, ärkebiskop Absalons farfar'."
        }
      ],
      "parsedText": {
        "sv": "SKJALM HVIDES GRAVPLATTA I BLY (SORØ)\n\nInskrift: HIC IACET SCELMO AV[VS] DOMI ABSALONI ARCHIEPI.\n(Här vilar Skjalm, ärkebiskop herr Absalons farfar.)",
        "notes": "Foto via Wikimedia Commons (CC BY 3.0)."
      }
    },
    {
      "id": "art-sven-estridsen-roskilde",
      "title": "Kung Sven Estridsen · Kalkmålning i Roskilde domkyrka",
      "branch": "fm",
      "category": "portraits",
      "type": "Kyrkomålning vid kungens grav · Roskilde (1500-tal)",
      "date": "1500-talsmålning (restaurerad 1800-tal; ej samtida)",
      "year": 1076,
      "imageUrl": "assets/images/sven-estridsen-roskilde.jpg",
      "archiveRef": "Roskilde Domkirke · Korpelaren där Sven Estridsen (d. 1076) vilar",
      "credit": "Wikimedia Commons · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Svend_Estridsen_(Roskilde_Domkirke).JPG",
      "summary": "Det berömda kungaporträttet målat direkt på den medeltida korpelaren i Roskilde domkyrka där kung Sven Estridsen (d. 1076, son till Estrid Svensdotter och sonson till Sven Tveskägg) ligger inmurningsbegravd. Målningen tillkom under 1500-talet (inte samtida, men gjord på själva gravplatsen).",
      "peopleIds": [
        "sven-estridsen",
        "erik-ejegod"
      ],
      "placeId": "skarsholm",
      "compareWith": [
        "art-knud-lavard-vigersted",
        "art-ringsted-bendts"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Kung Sven Estridsen (Roskilde)",
          "x": 0.48,
          "y": 0.44,
          "zoom": 1.9,
          "note": "Kalkmålning på pelaren vid Sven Estridsens grav i Roskilde domkyrka (1500-tal, ej samtida porträtt)."
        }
      ],
      "parsedText": {
        "sv": "KUNG SVEN ESTRIDSEN (ROSKILDE DOMKYRKA)\n\nMålad på den pelare i koret där kung Sven Estridsen (d. 1076) vilar — stamfar för alla danska kungar i tre sekler.",
        "notes": "Public domain, Wikimedia Commons (1500-talsmålning, ej samtida med 1000-talet)."
      }
    },
    {
      "id": "art-knud-lavard-vigersted",
      "title": "Sankt Knud Lavard · Medeltida kalkmålning i Vigersted kirke",
      "branch": "fm",
      "category": "portraits",
      "type": "Medeltida kalkmålning · 1400-tal",
      "date": "ca 1450 (Knud d. 1131)",
      "year": 1131,
      "imageUrl": "assets/images/knud-lavard-vigersted.jpg",
      "archiveRef": "Vigersted Kirke, nära Ringsted på Själland",
      "credit": "Wikimedia Commons (CC BY-SA 3.0)",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Knut_Lavard.jpg",
      "summary": "Medeltida kalkmålning från 1400-talet i Vigersted kirke — bara några kilometer från Haraldsted skog där din anfar hertig Knud Lavard (1096–1131, far till Valdemar I den store) mördades den 7 januari 1131! Språkbandet ovanför hans gloria bär namnet 'Canutus'.",
      "peopleIds": [
        "knud-lavard",
        "ingeborg-av-kiev",
        "valdemar-i-danmark"
      ],
      "placeId": "skarsholm",
      "compareWith": [
        "art-ringsted-bendts",
        "art-sven-estridsen-roskilde"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Sankt Knud Lavard ('Canutus')",
          "x": 0.46,
          "y": 0.3,
          "zoom": 2.0,
          "note": "Medeltida helgonmålning av hertig Knud Lavard i Vigersted kirke på Själland."
        }
      ],
      "parsedText": {
        "sv": "SANKT KNUD LAVARD — VIGERSTED KIRKE (1400-TAL)\n\nKalkmålning i grannsocknen till mordplatsen i Haraldsted skog (1131) och gravkyrkan i Ringsted.",
        "notes": "Wikimedia Commons (CC BY-SA 3.0)."
      }
    },
    {
      "id": "art-richeza-koln-1300",
      "title": "Drottning Richeza av Lothringen · 1300-talsmålning i Kölns domkyrka",
      "branch": "fm",
      "category": "portraits",
      "type": "Medeltida pannåmålning · 1300-tal",
      "date": "1300-tal (Richeza d. 1063)",
      "year": 1063,
      "imageUrl": "assets/images/richeza-koln-1300.jpg",
      "archiveRef": "Kölns domkyrka (Kölner Dom) · Inskrift: RICHEZA REGINA",
      "credit": "Wikimedia Commons · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Richeza_14.Jh_K%C3%B6lner_Dom.jpg",
      "summary": "En äkta 1300-talsmålning vid drottning Richeza av Lothringens (ca 995–1063) grav i Kölns domkyrka, med inskriften 'RICHEZA REGINA' längst ner! Richeza var dotterdotter till kejsar Otto II & Theophanu av Bysans, gift med kung Mieszko II av Polen och länken som knyter ditt träd från Polen till det tysk-romerska kejsarhuset.",
      "peopleIds": [
        "richeza-av-lothringen",
        "mieszko-ii-polen",
        "kasimir-i-polen"
      ],
      "placeId": "aachen",
      "compareWith": [
        "art-mieszko-ii-1027",
        "art-otto-ii-theophanu"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "RICHEZA REGINA (Kölns domkyrka)",
          "x": 0.48,
          "y": 0.25,
          "zoom": 2.0,
          "note": "Medeltida gravmålning (1300-tal) av Polens drottning Richeza av Lothringen i Kölns domkyrka."
        }
      ],
      "parsedText": {
        "sv": "DROTTNING RICHEZA AV LOTHRINGEN (KÖLNS DOMKYRKA)\n\nMedeltida målning från 1300-talet vid drottningens gravplats i Kölns domkyrka. Inskrift: RICHEZA REGINA.",
        "notes": "Public domain, Wikimedia Commons."
      }
    },
    {
      "id": "art-adelheid-meissen",
      "title": "Kejsarinnan Adelheid av Burgund · 1200-talsstaty i Meißens domkyrka",
      "branch": "fm",
      "category": "portraits",
      "type": "Medeltida katedralskulptur · ca 1260",
      "date": "ca 1260 (Adelheid d. 999)",
      "year": 999,
      "imageUrl": "assets/images/adelheid-meissen.jpg",
      "archiveRef": "Meißner Dom, Sachsen · Stifterfigur av kejsarinnan Adelheid",
      "credit": "Brück & Sohn · Wikimedia Commons (CC BY-SA 3.0)",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:30563-Mei%C3%9Fen-1985-Dom,_Adelheid-Br%C3%BCck_%26_Sohn_Kunstverlag.jpg",
      "summary": "Den berömda gotiska stiftarstatyn (ca 1260) i Meißens domkyrka som avbildar kejsarinnan Adelheid av Burgund (931–999) — kejsar Otto I den stores hustru, mor till kejsar Otto II och helgonförklarad 1097. Ett av den tyska höggotikens mest kända kvinnoporträtt.",
      "peopleIds": [
        "adelheid-av-burgund",
        "kejsar-otto-i",
        "kejsar-otto-ii"
      ],
      "placeId": "magdeburg",
      "compareWith": [
        "art-otto-i-elfenben-968",
        "art-otto-i-den-store"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Kejsarinnan Adelheid (ca 1260)",
          "x": 0.5,
          "y": 0.42,
          "zoom": 1.9,
          "note": "Medeltida stiftarskulptur av kejsarinnan Adelheid av Burgund i Meißens domkyrka."
        }
      ],
      "parsedText": {
        "sv": "KEJSARINNAN ADELHEID AV BURGUND (MEISSENS DOMKYRKA, CA 1260)\n\nGotisk katedralskulptur av kejsar Otto I:s hustru Adelheid (931–999).",
        "notes": "Wikimedia Commons (CC BY-SA 3.0)."
      }
    },
    {
      "id": "art-vratislav-ii-znojmo",
      "title": "Kung Vratislav II av Böhmen · 1134 års fresk i Znojmo-rotundan",
      "branch": "fm",
      "category": "portraits",
      "type": "Nära samtida medeltida fresk · 1134",
      "date": "1134 (Vratislav II d. 1092)",
      "year": 1134,
      "imageUrl": "assets/images/vratislav-ii-znojmo.jpg",
      "archiveRef": "S:ta Katarinas rotunda i Znojmo, Mähren (Tjeckien) · Přemyslid-freskerna 1134",
      "credit": "Wikimedia Commons · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vratislav_II.PNG",
      "summary": "Enastående romansk väggfresk målad redan år 1134 — bara 42 år efter kungens död — i S:ta Katarinas rotunda i Znojmo! Avbildar Böhmens allra förste kung, Vratislav II (d. 1092), iklädd ringbrynja, krona, sköld och hertigfana. Far till Judit av Böhmen (länken till Bolesław III av Polen och den troliga karolingiska grenen).",
      "peopleIds": [
        "vratislav-ii-bohmen",
        "judit-av-bohmen"
      ],
      "placeId": "prag",
      "compareWith": [
        "art-heliga-ludmila",
        "art-boleslaw-iii-bulla"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Kung Vratislav II av Böhmen (1134)",
          "x": 0.48,
          "y": 0.25,
          "zoom": 2.0,
          "note": "Romansk väggmålning från 1134 i Znojmo-rotundan, Tjeckien."
        }
      ],
      "parsedText": {
        "sv": "KUNG VRATISLAV II AV BÖHMEN — ZNOJMO-ROTUNDAN (1134)\n\nMålad år 1134 på uppdrag av Přemyslid-dynastin, bara en generation efter Böhmens förste kung Vratislav II (d. 1092).",
        "notes": "Public domain, Wikimedia Commons."
      }
    },
    {
      "id": "art-mstislav-i-miniatyr",
      "title": "Storfurst Mstislav I av Kiev · Medeltida bokminiatyr (Radziwiłł-krönikan)",
      "branch": "fm",
      "category": "portraits",
      "type": "Medeltida handskriftsminiatyr · 1400-tal",
      "date": "1400-tal (Mstislav I d. 1132)",
      "year": 1132,
      "imageUrl": "assets/images/mstislav-i-miniatyr.jpg",
      "archiveRef": "Radziwiłł-krönikan (1400-tal, kopia efter 1200-talsförlaga)",
      "credit": "Wikimedia Commons (CC BY-SA 4.0)",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mstislav1.jpg",
      "summary": "Medeltida bokminiatyr ur den illustrerade Radziwiłł-krönikan föreställande storfursten Mstislav I den store av Kiev (1076–1132) på sin tron. Mstislav var son till Vladimir Monomach & Gytha av Wessex (Harald Godwinsons dotter), gift med svenska kungadottern Kristina Ingesdotter och far till Ingeborg av Kiev (Valdemar den stores mor)!",
      "peopleIds": [
        "mstislav-i-av-kiev",
        "kristina-ingesdotter",
        "ingeborg-av-kiev"
      ],
      "placeId": "kiev",
      "compareWith": [
        "art-vsevolod-i-radziwill",
        "art-jaroslav-ingegerd-fresk"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Storfurst Mstislav I på tronen",
          "x": 0.36,
          "y": 0.38,
          "zoom": 2.0,
          "note": "Mstislav I (i nordiska källor kallad Harald efter sin morfar kung Harald Godwinson!) avbildad i Radziwiłł-krönikan."
        }
      ],
      "parsedText": {
        "sv": "STORFURST MSTISLAV I AV KIEV (RADZIWIŁŁ-KRÖNIKAN)\n\nMedeltida krönikeminiatyr. I de nordiska sagorna kallades Mstislav för 'Harald' efter sin morfar, kung Harald Godwinson av England.",
        "notes": "Wikimedia Commons (CC BY-SA 4.0)."
      }
    },
    {
      "id": "art-vsevolod-i-radziwill",
      "title": "Storfurst Vsevolod I av Kiev · Radziwiłł-krönikan (1400-tal)",
      "branch": "fm",
      "category": "portraits",
      "type": "Medeltida handskriftsminiatyr · 1400-tal",
      "date": "1400-tal (händelse år 1091)",
      "year": 1091,
      "imageUrl": "assets/images/vsevolod-i-radziwill.jpg",
      "archiveRef": "Radziwiłł-krönikan, bl. 245 · Vsevolod I på jakt 1091",
      "credit": "Wikimedia Commons · Public domain",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Radzivill_chronicle_245-crop.jpg",
      "summary": "Färgstark medeltida krönikebild ur Radziwiłł-krönikan (1400-tal) föreställande storfursten Vsevolod I av Kiev (1030–1093, son till Jaroslav den vise & Ingegerd Olofsdotter och far till Vladimir Monomach) till häst under en berömd krönikeepisod år 1091 då ett himlatecken visade sig under jakten.",
      "peopleIds": [
        "vsevolod-i-av-kiev",
        "vladimir-monomach"
      ],
      "placeId": "kiev",
      "compareWith": [
        "art-mstislav-i-miniatyr",
        "art-jaroslav-sigill"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Storfurst Vsevolod I till häst",
          "x": 0.22,
          "y": 0.52,
          "zoom": 2.0,
          "note": "Vsevolod I av Kiev (1030–1093), som enligt Nestorskrönikan talade fem språk."
        }
      ],
      "parsedText": {
        "sv": "STORFURST VSEVOLOD I AV KIEV (RADZIWIŁŁ-KRÖNIKAN)\n\nSon till Jaroslav den vise & Ingegerd Olofsdotter; far till Vladimir Monomach.",
        "notes": "Public domain, Wikimedia Commons."
      }
    },
    {
      "id": "art-dk-ft1801-hals",
      "title": "Originalscan · Skogvaktaren Espen Pedersen i Hals (FT 1801)",
      "branch": "mf",
      "category": "documents",
      "type": "Originalfolkräkning · Rigsarkivet Danmark",
      "date": "1 februari 1801",
      "year": 1801,
      "imageUrl": "assets/images/dk-ft1801-hals-skovfoged.jpg",
      "archiveRef": "Rigsarkivet Danmark, Folketælling 1801, Ålborg amt, Kær herred, Hals sogn, s. 78 · Syndre Skovhuus",
      "credit": "Rigsarkivet Danmark · Arkivalieronline (Public domain)",
      "sourceUrl": "https://arkivalieronline.rigsarkivet.dk/da/billedviser?bsid=26049#26049,2895460",
      "summary": "Knivskarpt originalscan ur 1801 års danska folkräkning för Hals sogn (sida 78). Högst upp på sidan under bostadsnamnet 'Syndre Skovhuus' (Södra Skogshuset) står morfars anfar Espen Pedersen (42 år, 'Skovfoged'), hustrun Kiersten Jensdatter (41 år) och deras fem söner: Peder (16), Niels (12), Laurs (6), din anfar Anders Espensen (3) och lillbrodern Christen (1)!",
      "peopleIds": [
        "espen-pedersen-hals",
        "kiersten-jensdatter-hals",
        "anders-espensen-hals"
      ],
      "placeId": "hals",
      "compareWith": [
        "art-dk-ft1850-fjerritslev",
        "art-hals-kirke"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Syndre Skovhuus · Espen Pedersen, Skovfoged (42)",
          "x": 0.45,
          "y": 0.42,
          "zoom": 2.1,
          "note": "Syndre Skovhuus: Espen Pedersen (Huusbonde, 42, Skovfoged), Kiersten Jensdatter (41) och de fem sönerna inkl. 3-årige Anders Espensen."
        }
      ],
      "parsedText": {
        "sv": "DANSKA FOLKRÄKNINGEN 1801 — HALS SOGN, KÆR HERRED, SIDA 78\n\nSyndre Skovhuus:\n• Espen Pedersen — Huusbonde — 42 år — Begge i 1te ægteskab — Skovfoged\n• Kiersten Jensdatter — hands Konne — 41 år\n• Deres Børn (ugifte): Peder Espensen (16), Niels Espensen (12), Laurs Espensen (6), Anders Espensen (3), Christen Espensen (1).\n\nKälla: Rigsarkivet Danmark, Arkivalieronline (bsid 26049, opslag 25 / bild 2895460).",
        "notes": "Äkta danskt originalscan från 1801 (Public domain)."
      }
    },
    {
      "id": "art-dk-ft1850-fjerritslev",
      "title": "Originalscan · Tre generationer Kjeldgaard i Fjerritslev (FT 1850)",
      "branch": "mf",
      "category": "documents",
      "type": "Originalfolkräkning · Rigsarkivet Danmark",
      "date": "1 februari 1850",
      "year": 1850,
      "imageUrl": "assets/images/dk-ft1850-fjerritslev-kjeldgaard.jpg",
      "archiveRef": "Rigsarkivet Danmark, Folketælling 1850, Thisted amt, Kollerup sogn (Fjerritslev), s. 93 · Nr 114",
      "credit": "Rigsarkivet Danmark · Arkivalieronline (Public domain)",
      "sourceUrl": "https://arkivalieronline.rigsarkivet.dk/da/billedviser?bsid=114247#114247,17272529",
      "summary": "Fantastiskt originaluppslag ur 1850 års danska folkräkning för Fjerritslev i Kollerup sogn (sida 93, gård nr 114) som fångar TRE hela generationer av morfar Alfreds raka fädernelinje på ett och samma papper! Längst ner står gårdmannen Niels Christian Larsen Kjeldgaard (37, f. Kettrup), hustrun Ane Jensdatter (37), 3-årige sonen Jeppe Larsen Nielsen (morfar Alfreds farfar!) — samt Anes båda gamla föräldrar på undantag: Jens Christensen (80) och Kirsten Nielsdatter (72)!",
      "peopleIds": [
        "niels-christian-larsen",
        "ane-jensdatter-kollerup",
        "jeppe-larsen-nielsen",
        "jens-christensen-kollerup",
        "kirsten-nielsdatter-kollerup"
      ],
      "placeId": "fjerritslev",
      "compareWith": [
        "art-dk-ft1801-hals",
        "art-kollerup-kirke"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Nr 114 · Niels Christian Kjeldgaard & 3-årige Jeppe",
          "x": 0.42,
          "y": 0.85,
          "zoom": 2.4,
          "note": "Gård nr 114: Niels Christian Larsen Kjeldgaard (37, Kettrup), Ane Jensdatter (37), barnen Marie Kirstine (6), Jeppe Larsen Nielsen (3), Christiane (1) — plus svärföräldrarna Jens Christensen (80) & Kirsten Nielsdatter (72)!"
        }
      ],
      "parsedText": {
        "sv": "DANSKA FOLKRÄKNINGEN 1850 — FJERRITSLEV, KOLLERUP SOGN, SIDA 93\n\nNr 114 · En Gaard:\n• Niels Christian Larsen Kjeldgaard — 37 — gift — Kettrup Sogn — Gaardmand, Huusfader\n• Ane Jensdatter — 37 — gift — her i Sognet — hans Kone\n• Deres Børn: Marie Kirstine Nielsen (6), Jeppe Larsen Nielsen (3), Christiane Nielsen (1)\n• Aftægtsfolk: Jens Christensen (80, gift, Aftægtsmand) & Kirsten Nielsdatter (72, hans Kone)\n\nKälla: Rigsarkivet Danmark, Arkivalieronline (bsid 114247, opslag 14 / bild 17272529).",
        "notes": "Äkta danskt originalscan från 1850 (Public domain)."
      }
    },
    {
      "id": "art-dk-ft1787-kinderup",
      "title": "Originalscan · Søren Jørgensen & Anne Christensdatter i Kinderup (FT 1787)",
      "branch": "mf",
      "category": "documents",
      "type": "Originalfolkräkning · Rigsarkivet Danmark",
      "date": "1 juli 1787",
      "year": 1787,
      "imageUrl": "assets/images/dk-ft1787-kinderup-soren.jpg",
      "archiveRef": "Rigsarkivet Danmark, Folketælling 1787, Ålborg amt, Kær herred, Horsens sogn (Kinderup), s. 74 · Fam. 5",
      "credit": "Rigsarkivet Danmark · Arkivalieronline (Public domain)",
      "sourceUrl": "https://arkivalieronline.rigsarkivet.dk/da/billedviser?bsid=591#591,52189",
      "summary": "Originalscan från Danmarks allra första allmänna folkräkning år 1787! På sida 74 under byn Kinderup (Horsens sogn, familj nr 5) står din 1700-talsanfar Søren Jørgensen (40 år, 'Bonde og Gaardmand') och hans hustru Anne Christensdatter (26 år), båda i första äktenskapet — tre år innan deras son Jørgen Sørensen föddes.",
      "peopleIds": [
        "soren-jorgensen-kinderup",
        "anne-christensdatter-kinderup"
      ],
      "placeId": "hals",
      "compareWith": [
        "art-dk-ft1801-hals",
        "art-dk-ft1850-fjerritslev"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Fam. 5 · Søren Jørgensen (40) & Anne Christensdatter (26)",
          "x": 0.42,
          "y": 0.48,
          "zoom": 2.3,
          "note": "Kinderup, Fam. 5: Søren Jørgensen (Mand, 40, Bonde og Gaardmand) & Anne Christensdatter (hands Konne, 26), med tre tjänstefolk."
        }
      ],
      "parsedText": {
        "sv": "DANSKA FOLKRÄKNINGEN 1787 — KINDERUP BYE, HORSENS SOGN, SIDA 74\n\nFamilj nr 5:\n• Søren Jørgensen — Mand — 40 år — Begge i 1te Ægteskab — Bonde og Gaardmand\n• Anne Christensdatter — hands Konne — 26 år\n• Tjenestefolk: Jørgen Rasmussen (19), Peder Rasmussen (11), Karen Christensdatter (28)\n\nKälla: Rigsarkivet Danmark, Arkivalieronline (bsid 591, opslag 11 / bild 52189).",
        "notes": "Äkta originalscan från Danmarks första folkräkning 1787 (Public domain)."
      }
    },
    {
      "id": "art-dk-ft1787-kettrup",
      "title": "Originalscan · Gården Øster Kjeldgaard i Kettrup (FT 1787)",
      "branch": "mf",
      "category": "documents",
      "type": "Originalfolkräkning i färg · Rigsarkivet Danmark",
      "date": "1 juli 1787",
      "year": 1787,
      "imageUrl": "assets/images/dk-ft1787-kettrup-kjeldgaard.jpg",
      "archiveRef": "Rigsarkivet Danmark, Folketælling 1787, Thisted amt, Vester Han herred, Kettrup sogn, s. 176 · Øster Kieldgaard",
      "credit": "Rigsarkivet Danmark · Arkivalieronline (Public domain)",
      "sourceUrl": "https://arkivalieronline.rigsarkivet.dk/da/billedviser?bsid=534585#534585,90283221",
      "summary": "Fantastiskt originalblad i färg från Danmarks allra första folkräkning den 1 juli 1787 (Kettrup sogn, s. 176)! Mitt på vänstersidan under gårdsnamnet 'Øster Kieldgaard' står morfar Alfreds 1700-talsanor Jeppe Iversen (57 år, Gaardmand), Inger Nielsdatter (47 år) och 7-åriga dottern Maren Jepsdatter — exakt den gård som gav släkten både namnet Kjeldgaard och förnamnet Jeppe!",
      "peopleIds": [
        "jeppe-iversen-kettrup",
        "inger-nielsdatter-kettrup",
        "maren-jeppesdatter-kettrup"
      ],
      "placeId": "fjerritslev",
      "compareWith": [
        "art-dk-ft1850-fjerritslev",
        "art-dk-ft1787-laeso"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Øster Kieldgaard · Jeppe Iversen (57), Inger (47) & Maren (7)",
          "x": 0.42,
          "y": 0.42,
          "zoom": 2.3,
          "note": "Øster Kieldgaard, 1. Familie: Jeppe Iversen (hosbonde, 57, Gaardmand), Inger Nielsdatter (madmoder, 47), Niels Jepsen (16), Anna Jepsdatter (14) och Maren Jepsdatter (7)."
        }
      ],
      "parsedText": {
        "sv": "DANSKA FOLKRÄKNINGEN 1787 — KETTRUP SOGN, THISTED AMT, SIDA 176\n\nØster Kieldgaard (1. Familie):\n• Jeppe Iversen — hosbonde — 57 år — begge i 1. ægteskab — Gaardmand\n• Inger Nielsdatter — madmoder — 47 år\n• Deres Børn: Niels Jepsen (16), Anna Jepsdatter (14), Maren Jepsdatter (7)\n\nKälla: Rigsarkivet Danmark, Arkivalieronline (bsid 534585, opslag 8 / bild 90283221).",
        "notes": "Äkta originalscan i färg från 1787 (Public domain)."
      }
    },
    {
      "id": "art-dk-ft1787-laeso",
      "title": "Originalscan · Fiskarfamiljen Dam i Vesterø på ön Læsø (FT 1787)",
      "branch": "mf",
      "category": "documents",
      "type": "Originalfolkräkning i färg · Rigsarkivet Danmark",
      "date": "1 juli 1787",
      "year": 1787,
      "imageUrl": "assets/images/dk-ft1787-laeso-dam.jpg",
      "archiveRef": "Rigsarkivet Danmark, Folketælling 1787, Hjørring amt, Læsø, Vesterø sogn, 3:e Lægd, s. 357 · Fam. 6",
      "credit": "Rigsarkivet Danmark · Arkivalieronline (Public domain)",
      "sourceUrl": "https://arkivalieronline.rigsarkivet.dk/da/billedviser?bsid=533449#533449,90273350",
      "summary": "Vårt allra första originalscan i färg från ön Læsø i Kattegatt! Överst på sida 357 (Westerøe Sogn, 3die Lægd, Familie 6) i 1787 års folkräkning står husmannen och fiskaren Lars Larsen Dam (60 år, i sitt 2:a äktenskap), hans unga hustru Giertrud Hansdatter (35 år), äldre sönerna Lars (21, matros) och Peder (14), samt barnen i andra giftet: din 8-åriga anmoder Barbara Larsdatter (som senare flyttade över havet till Dronninglund!), Jesper (5) och lille Hans Christian (1)!",
      "peopleIds": [
        "lars-larsen-dam",
        "giertrud-hansdatter-laeso",
        "barbara-larsdatter-laeso"
      ],
      "placeId": "laeso",
      "compareWith": [
        "art-vestero-laeso-kirke",
        "art-dk-ft1787-kettrup"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "3die Lægd, Fam. 6 · Lars Larsen Dam (60), Giertrud (35) & Barbara (8)",
          "x": 0.45,
          "y": 0.25,
          "zoom": 2.3,
          "note": "Westerøe Sogn, 3die Lægd, Fam. 6: Lars Lars: Dam (60, Huusmand og Fisker), Giertrud Hans dt. (35), sönerna Lars (21, Matros) & Peder (14), samt Barbara (8), Jesper (5) och Hans Christian (1)."
        }
      ],
      "parsedText": {
        "sv": "DANSKA FOLKRÄKNINGEN 1787 — VESTERØ SOGN, ÖN LÆSØ, SIDA 357\n\n3die Lægd, Familie 6:\n• Lars Lars: Dam — husbond — 60 år — i 2d ægteskab — Huusmand og Fisker\n• Giertrud Hans dt. — madmoder — 35 år — 1ste ægteskab\n• Børn af 1ste ægteskab: Lars (21, Matros), Peder (14)\n• Børn af sidste ægteskab: Barbara (8), Jesper (5), Hans Christian (1)\n\nKälla: Rigsarkivet Danmark, Arkivalieronline (bsid 533449, opslag 6 / bild 90273350).",
        "notes": "Äkta originalscan i färg från ön Læsø 1787 (Public domain)."
      }
    },
    {
      "id": "art-dk-kettrup-1740",
      "title": "Originalscan · Inger Nielsdatters dop i Kettrup (6 nov 1740)",
      "branch": "mf",
      "category": "documents",
      "type": "Originalkyrkbok i färg · Rigsarkivet Danmark",
      "date": "6 november 1740",
      "year": 1740,
      "imageUrl": "assets/images/dk-kettrup-1740-inger.jpg",
      "archiveRef": "Kettrup Sogn Enesteministerialbog (1682–1814), s. 43, opslag 26/73 · Bild 91417571",
      "credit": "Rigsarkivet Danmark · Arkivalieronline (Public domain)",
      "sourceUrl": "https://arkivalieronline.rigsarkivet.dk/da/billedviser?epid=23756086#659407,91417571",
      "summary": "285 år gammal originalkyrkbok i färg från Kettrup på Nordjylland! Mitt i vänsterkolumnen på sida 43 står dopnotisen Dom. 21 p. Trinit. (6 november) 1740: 'Niels Jepsen og Maren Poulsdaatter i Kettrup deres Ægtebarn Døbt Inger' — som bevisar föräldrarna till Inger Nielsdatter Graver på Øster Kjeldgaard!",
      "peopleIds": [
        "inger-nielsdatter-kettrup",
        "niels-jepsen-graver",
        "maren-poulsdatter-kettrup"
      ],
      "placeId": "fjerritslev",
      "compareWith": [
        "art-dk-kettrup-1769",
        "art-dk-ft1787-kettrup"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Dom. 21 p. Trinit. 1740 · Inger (Niels Jepsen & Maren Poulsdatter)",
          "x": 0.28,
          "y": 0.56,
          "zoom": 2.4,
          "note": "'Dom. 21 p. Trinit: Niels Jepsen og Maren Pouelsdaatter i Kettrup deres Ægtebarn Døbt Inger'."
        }
      ],
      "parsedText": {
        "sv": "KETTRUP SOGN ENESTEMINISTERIALBOG (1682–1814) — SIDA 43 (6 NOVEMBER 1740)\n\nDom. 21 p. Trinit: Niels Jepsen og Maren Pouelsdaatter i Kettrup deres Ægtebarn Døbt Inger.\n\nKälla: Rigsarkivet Danmark, Arkivalieronline (epid=23756086, opslag 26/73, bild 91417571).",
        "notes": "Äkta 1700-talskyrkbok i färg (Public domain)."
      }
    },
    {
      "id": "art-dk-kettrup-1769",
      "title": "Originalscan · Vigselnotisen Jeppe Iversen & Inger Nielsdatter (1769)",
      "branch": "mf",
      "category": "documents",
      "type": "Originalkyrkbok i färg · Rigsarkivet Danmark",
      "date": "26 september & 10 november 1769",
      "year": 1769,
      "imageUrl": "assets/images/dk-kettrup-1769-vigsel.jpg",
      "archiveRef": "Kettrup Sogn Enesteministerialbog (1682–1814), opslag 70/73 · Bild 91417615",
      "credit": "Rigsarkivet Danmark · Arkivalieronline (Public domain)",
      "sourceUrl": "https://arkivalieronline.rigsarkivet.dk/da/billedviser?epid=23756086#659407,91417615",
      "summary": "Handskrivet originaluppslag ur Kettrups vigselbok år 1769! Under rubriken '1769' i vänsterkolumnen står: '26 Sept: trolovet Jep Iversen og Inger Nilsdtr, viet 10 Nov:' — paret som brukade gården Øster Kjeldgaard på morfars raka fäderne!",
      "peopleIds": [
        "jeppe-iversen-kettrup",
        "inger-nielsdatter-kettrup"
      ],
      "placeId": "fjerritslev",
      "compareWith": [
        "art-dk-kettrup-1740",
        "art-dk-ft1787-kettrup"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "26 Sept / 10 Nov 1769 · Jep Iversen & Inger Nilsdtr",
          "x": 0.28,
          "y": 0.57,
          "zoom": 2.3,
          "note": "'26 Sept: trolovet Jep Iversen og Inger Nilsdtr, viet 10 Nov:'."
        }
      ],
      "parsedText": {
        "sv": "KETTRUP SOGN VIGSELBOK 1769 (opslag 70/73)\n\n26 Sept: trolovet Jep Iversen og Inger Nilsdtr, viet 10 Nov [1769].\n\nKälla: Rigsarkivet Danmark, Arkivalieronline (bild 91417615).",
        "notes": "Äkta 1700-talskyrkbok i färg (Public domain)."
      }
    },
    {
      "id": "art-dk-horsens-1794",
      "title": "Originalscan · Maren Jensdatters dop i Horsens (22/28 sep 1794)",
      "branch": "mf",
      "category": "documents",
      "type": "Originalkyrkbok i färg · Rigsarkivet Danmark",
      "date": "22 & 28 september 1794",
      "year": 1794,
      "imageUrl": "assets/images/dk-horsens-1794-maren.jpg",
      "archiveRef": "Horsens Sogn (Kær herred) Enesteministerialbog 1770–1815, opslag 29/111 · Bild 97151504",
      "credit": "Rigsarkivet Danmark · Arkivalieronline (Public domain)",
      "sourceUrl": "https://arkivalieronline.rigsarkivet.dk/da/billedviser?epid=24024543#719378,97151504",
      "summary": "Originalblad ur Horsens kyrkbok år 1794 (nr 5): 'Maren, født d. 22 Sept., døbt 15. Søndag efter Trinit. (28 sep) — Jens Jensen Blochs og Maren Jensdatters af Horsens'. Dopnotisen som 100 % bevisade länken upp till Jens Jensen Blok och hans föräldrar (f. ca 1733)!",
      "peopleIds": [
        "maren-jensdatter-horsens",
        "jens-jensen-blok",
        "marie-jensdatter-horsens"
      ],
      "placeId": "hals",
      "compareWith": [
        "art-dk-ft1787-kinderup",
        "art-dk-ft1801-hals"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Nr 5 · Maren (22/28 sep 1794) · Jens Jensen Bloch",
          "x": 0.45,
          "y": 0.35,
          "zoom": 2.3,
          "note": "Nr 5 (1794): Maren, född 22 sep, döpt 28 sep — föräldrar Jens Jensen Bloch & Maren Jensdatter af Horsens."
        }
      ],
      "parsedText": {
        "sv": "HORSENS SOGN (KÆR HERRED) DOPBOK 1794 — NR 5\n\nMaren, født d. 22 Sept. 1794, døbt 15. Søndag efter Trinit. (28 sep 1794).\nFöräldrar: Jens Jensen Blochs og Maren Jensdatters af Horsens.\n\nKälla: Rigsarkivet Danmark, Arkivalieronline (opslag 29/111, bild 97151504).",
        "notes": "Äkta 1700-talskyrkbok i färg (Public domain)."
      }
    },
    {
      "id": "art-dk-hallund-1788",
      "title": "Originalscan · Zidsel Marianes dop i Hallund (6 juli 1788)",
      "branch": "mf",
      "category": "documents",
      "type": "Originalkyrkbok i färg · Rigsarkivet Danmark",
      "date": "6 juli 1788",
      "year": 1788,
      "imageUrl": "assets/images/dk-hallund-1788-zidsel.jpg",
      "archiveRef": "Øster Brønderslev–Hallund Enesteministerialbog (1666–1824), opslag 24/301 · Bild 99990035",
      "credit": "Rigsarkivet Danmark · Arkivalieronline (Public domain)",
      "sourceUrl": "https://arkivalieronline.rigsarkivet.dk/da/billedviser?epid=23858296#659409,99990035",
      "summary": "Originalblad ur den gemensamma dopboken för Øster Brønderslev och Hallund (1788)! Längst ner till höger under 'Hallund Sogn 1788' står: 'Dom. 7 p. Trinit. d. 6 Julii: Hans Jensen og Birthe Larsdatters Barn af Hollensted døbt Zidsel Mariane' — med 'Madame ... paa Hvilshøjgaard' som fadder, vilket 100 % knyter henne till föräldrarna på Hvilshøjgaard!",
      "peopleIds": [
        "zidsel-marianne-hansdatter",
        "hans-jensen-hvilshojgaard",
        "birgithe-lausdatter-hvilshojgaard"
      ],
      "placeId": "hellevad",
      "compareWith": [
        "art-hellevad-kirke",
        "art-dk-horsens-1794"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "6 juli 1788 · Zidsel Mariane (Hans Jensen & Birthe Larsdatter)",
          "x": 0.72,
          "y": 0.72,
          "zoom": 2.4,
          "note": "Dom. 7 p. Trinit. d. 6 Julii 1788: Hans Jensen & Birthe Larsdatters barn af Hollensted døbt Zidsel Mariane (fadder från Hvilshøjgaard)."
        }
      ],
      "parsedText": {
        "sv": "ØSTER BRØNDERSLEV–HALLUND DOPBOK 1788 (opslag 24/301)\n\nHallund Sogn 1788, Dom. 7 p. Trinit. d. 6 Julii:\nHans Jensen og Birthe Larsdatters Barn af Hollensted døbt Zidsel Mariane. Faddrar bl.a. Madame paa Hvilshøjgaard.\n\nKälla: Rigsarkivet Danmark, Arkivalieronline (bild 99990035).",
        "notes": "Äkta 1700-talskyrkbok i färg (Public domain)."
      }
    },
    {
      "id": "art-dk-laeso-1751",
      "title": "Originalscan · Vigseln på Læsø: Hans Svensen & Anne Peitersdatter (1751)",
      "branch": "mf",
      "category": "documents",
      "type": "Originalkyrkbok i färg · Rigsarkivet Danmark",
      "date": "3 januari 1751",
      "year": 1751,
      "imageUrl": "assets/images/dk-laeso-1751-vigsel.jpg",
      "archiveRef": "Vesterø Sogn (Læsø) Enesteministerialbog 1646–1813, opslag 273/372 · Bild 90435163",
      "credit": "Rigsarkivet Danmark · Arkivalieronline (Public domain)",
      "sourceUrl": "https://arkivalieronline.rigsarkivet.dk/da/billedviser?epid=23859903#665124,90435163",
      "summary": "Autentiskt 1750-talsuppslag ur Vesterø församlings berömda kyrkbok på ön Læsø (som sträcker sig obruten tillbaka till 1646!). I vänsterkolumnen under årtalet '1751' står andra posten: 'Søndag effter Nytaar Copuleret Hans Svensen og Anne Peitersd.' — dina 1700-talsanor i släkterna Drage och Gaj/Høeg!",
      "peopleIds": [
        "hans-svensson-laeso",
        "anne-pedersdatter-laeso"
      ],
      "placeId": "laeso",
      "compareWith": [
        "art-dk-ft1787-laeso",
        "art-vestero-laeso-kirke"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "3 jan 1751 · Hans Svensen & Anne Peitersd.",
          "x": 0.26,
          "y": 0.45,
          "zoom": 2.4,
          "note": "'Søndag effter Nytaar [3 jan 1751] Copuleret Hans Svensen og Anne Peitersd.'"
        }
      ],
      "parsedText": {
        "sv": "VESTERØ SOGN (ÖN LÆSØ) ENESTEMINISTERIALBOG — 1751 (opslag 273/372)\n\nSøndag effter Nytaar [3 januari 1751]: Copuleret Hans Svensen og Anne Peitersd.\n\nKälla: Rigsarkivet Danmark, Arkivalieronline (bild 90435163).",
        "notes": "Äkta 1700-talskyrkbok i färg från Læsø (Public domain)."
      }
    },
    {
      "id": "art-fi-bjorkboda-1743",
      "title": "Originalscan · Hammarsmedsmästare Brygges dotter på Björkboda Bruk (1743)",
      "branch": "mm",
      "category": "documents",
      "type": "Originalkyrkbok · SSHY Finland",
      "date": "23 & 26 december 1743",
      "year": 1743,
      "imageUrl": "assets/images/fi-bjorkboda-1743-brygge.jpg",
      "archiveRef": "Dragsfjärd Syntyneet 1730–1782 (JK626), s. 31, Kuva 29 · SSHY",
      "credit": "Finlands Släkthistoriska Förening (SSHY · Public domain)",
      "sourceUrl": "https://www.sukuhistoria.fi/sshy/kirjat/Kirkonkirjat/dragsfjard/syntyneet-vihityt-kuolleet_1730-1782_jk626/29.htm",
      "summary": "Fantastiskt originalfynd i Dragsfjärds födelsebok för år 1743 (s. 31)! Nere under 'Dec. d. 23, Biörkboda Bruk' står dopnotisen som avslöjade en helt ny brukssmedssläkt på mormors sida: 'Föddes Hammarsmedz Mäster Petter Johanssons och Stina Olofsdotters barn på Biörkboda Bruk, döpt d. 26 Do K: Elisabet' (med byggmästaren och smedsgesällen som vittnen)!",
      "peopleIds": [
        "lisa-johansdotter-nybondas",
        "petter-johansson-brygge",
        "stina-olofsdotter-brygge"
      ],
      "placeId": "dragsfjard",
      "compareWith": [
        "art-fi-olmos-1761",
        "art-dragsfjard-kyrka"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "23 dec 1743 · Biörkboda Bruk · Hammarsmedz Mäster Petter Johansson",
          "x": 0.45,
          "y": 0.65,
          "zoom": 2.3,
          "note": "'Dec: d. 23, Biörkboda Bruk: Föddes Hammarsmedz Mäster Petter Johanssons och Stina Olofsdotters barn... döpt d. 26 K: Elisabet'."
        }
      ],
      "parsedText": {
        "sv": "DRAGSFJÄRDS FÖDELSEBOK 1743 — SIDA 31 (Kuva 29)\n\nDec. d. 23 (Biörkboda Bruk): Föddes Hammarsmedz Mäster Petter Johanssons [Brygge] och Stina Olofsdotters barn på Biörkboda Bruk, döpt d. 26 Do K: Elisabet.\nWitnen: Byggemästaren Gustaf Knutsson, Smeds Gesällen Johan Mattsson Sunder, Byggemästarens Hustro Sara och Pigan Lisa Olofsdotter Stråhle alla i Biörkboda.\n\nKälla: SSHY, Dragsfjärd JK626, Kuva 29.",
        "notes": "Autentiskt 1743-originalscan från SSHY (Public domain)."
      }
    },
    {
      "id": "art-fi-olmos-1761",
      "title": "Originalscan · Gretha Ericsdotters dop på Öfver Ölmos (30 juli 1761)",
      "branch": "mm",
      "category": "documents",
      "type": "Originalkyrkbok · SSHY Finland",
      "date": "30 juli & 2 augusti 1761",
      "year": 1761,
      "imageUrl": "assets/images/fi-olmos-1761-gretha.jpg",
      "archiveRef": "Dragsfjärd Syntyneet 1730–1782 (JK626), s. 130, Kuva 68 · SSHY",
      "credit": "Finlands Släkthistoriska Förening (SSHY · Public domain)",
      "sourceUrl": "https://www.sukuhistoria.fi/sshy/kirjat/Kirkonkirjat/dragsfjard/syntyneet-vihityt-kuolleet_1730-1782_jk626/68.htm",
      "summary": "Originalblad ur Dragsfjärds födelsebok 1761 (s. 130) som både rättade Gretha Ericsdotters födelsedatum (30 juli 1761, inte 30 nov!) och avslöjade hennes föräldrar på Öfver Ölmos: 'Bonden Eric Andersson och Hustro Anna Mattsdotter'!",
      "peopleIds": [
        "gretha-ericsdotter-stusnas",
        "eric-andersson-olmos",
        "anna-mattsdotter-olmos"
      ],
      "placeId": "dragsfjard",
      "compareWith": [
        "art-fi-bjorkboda-1743",
        "art-hedda-stina-dop-1812"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Aug. d. 2 (född 30 juli 1761) · Margreta/Gretha, Öfver Ölmos",
          "x": 0.45,
          "y": 0.48,
          "zoom": 2.3,
          "note": "Bonden Eric Andersson och Hustro Anna Mattsdotter i Öfver Ölmos: barn Margreta (Gretha), född 30 juli, döpt 2 aug 1761."
        }
      ],
      "parsedText": {
        "sv": "DRAGSFJÄRDS FÖDELSEBOK 1761 — SIDA 130 (Kuva 68)\n\nAug. d. 2 (född 30 Julii 1761): Bonden Eric Andersson och Hustro Anna Mattsdotter i Öfver Ölmos, barn Margreta [Gretha].\n\nKälla: SSHY, Dragsfjärd JK626, Kuva 68.",
        "notes": "Autentiskt 1761-originalscan från SSHY (Public domain)."
      }
    },
    {
      "id": "art-fi-magsholm-1774",
      "title": "Originalscan · Lisa Hansdotters dop på Mågsholm (6 okt 1774)",
      "branch": "mm",
      "category": "documents",
      "type": "Originalkyrkbok · SSHY Finland",
      "date": "6 & 9 oktober 1774",
      "year": 1774,
      "imageUrl": "assets/images/fi-magsholm-1774-lisa.jpg",
      "archiveRef": "Kimito/Västanfjärd Syntyneet 1767–1779 (JK610), Kuva 138 · SSHY",
      "credit": "Finlands Släkthistoriska Förening (SSHY · Public domain)",
      "sourceUrl": "https://www.sukuhistoria.fi/sshy/kirjat/Kirkonkirjat/kemio/syntyneet-vihityt-kuolleet_1767-1779_jk610/138.htm",
      "summary": "Knivskarpt originalblad ur Västanfjärds dopavdelning i Kimito födelsebok 1774 (Kuva 138)! Mitt på vänstersidan under 'Mågsholm' står: 'Torparen Hans Mattsson och Hustro Maria Ers Dotters Barn: Lisa — född 10/6 (6 oktober), döpt 10/9 (9 oktober) 1774'!",
      "peopleIds": [
        "elisabet-hansdotter-bolax",
        "hans-mattsson-magsholm",
        "maria-eriksdotter-magsholm"
      ],
      "placeId": "vastanfjard",
      "compareWith": [
        "art-vastanfjard-kyrka",
        "art-fi-bjorkboda-1743"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Mågsholm · 6/9 okt 1774 · Torparen Hans Mattsson & Maria Ersdotter, barn Lisa",
          "x": 0.45,
          "y": 0.54,
          "zoom": 2.3,
          "note": "'Mågsholm: Torparen Hans Mattsson och Hustro Maria Ers Dotters Barn: Lisa | 10/6 | 10/9'."
        }
      ],
      "parsedText": {
        "sv": "KIMITO / VÄSTANFJÄRD FÖDELSEBOK 1774 (Kuva 138)\n\nMågsholm: Torparen Hans Mattsson och Hustro Maria Ers Dotters Barn: Lisa. Född 6 oktober (10/6), döpt 9 oktober (10/9) 1774.\n\nKälla: SSHY, Kimito JK610, Kuva 138.",
        "notes": "Autentiskt 1774-originalscan från SSHY (Public domain)."
      }
    },
    {
      "id": "art-dk-hillerslev-1814",
      "title": "Originalscan · Jens Christian Sørensens dop i Hillerslev (30 sep 1814)",
      "branch": "mf",
      "category": "documents",
      "type": "Originalkyrkbok i färg · Rigsarkivet Danmark",
      "date": "30 september 1814 / 1 januari 1815",
      "year": 1814,
      "imageUrl": "assets/images/dk-hillerslev-1814-jens.jpg",
      "archiveRef": "Hillerslev Sogn (Thisted Amt) Kontraministerialbog 1814–1832, opslag 6/52, nr 8 · Bild 75975243",
      "credit": "Rigsarkivet Danmark · Arkivalieronline (Public domain)",
      "sourceUrl": "https://arkivalieronline.rigsarkivet.dk/da/billedviser?epid=21696003#412422,75975243",
      "summary": "Översta raden (nr 8) i Hillerslevs kyrkbok 1814/15 som löste den sista luckan i generation 6 på morfar Alfreds danska sida! 'Septembr: 30te 1814 — Jens Christjan — Huusmand Søren Jensen Söe og Hstr. Kirsten Marie Larsdatter i Hillerslef — Hjemme Septbr: 30te, I Kirke Januarii 1ste 1815'.",
      "peopleIds": [
        "jens-christian-sorensen",
        "soren-christian-jensen-soe",
        "kirsten-marie-larsdatter-hillerslev"
      ],
      "placeId": "lild",
      "compareWith": [
        "art-dk-tommerby-1791",
        "art-dk-tommerby-1786"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Nr 8 · 30 sep 1814 · Jens Christjan (Søren Jensen Söe & Kirsten Marie Larsdatter)",
          "x": 0.35,
          "y": 0.3,
          "zoom": 2.3,
          "note": "'8 | 1814 Septembr: 30te | Jens Christjan | Huusmand Søren Jensen Söe og Hstr. Kirsten Marie Larsdatter i Hillerslef'."
        }
      ],
      "parsedText": {
        "sv": "HILLERSLEV SOGN (THISTED AMT) FØDTE MANDKIØN 1814–1815 — NR 8\n\n1814 Septembr: 30te: Jens Christjan.\nFöräldrar: Huusmand Søren Jensen Söe og Hstr. Kirsten Marie Larsdatter i Hillerslef.\nDop: Hjemme Septbr: 30te [1814], I Kirke Januarii 1ste 1815.\n\nKälla: Rigsarkivet Danmark, Arkivalieronline (opslag 6/52, bild 75975243).",
        "notes": "Äkta originalkyrkbok i färg (Public domain)."
      }
    },
    {
      "id": "art-dk-tommerby-1791",
      "title": "Originalscan · Mads Pedersen Langvads dop i Tømmerby (13 jun 1791)",
      "branch": "mf",
      "category": "documents",
      "type": "Originalkyrkbok i färg · Rigsarkivet Danmark",
      "date": "13 juni 1791",
      "year": 1791,
      "imageUrl": "assets/images/dk-tommerby-1791-mads.jpg",
      "archiveRef": "Tømmerby og Lild Sogne Enesteministerialbog 1728–1810, opslag 115/322 · Bild 91413850",
      "credit": "Rigsarkivet Danmark · Arkivalieronline (Public domain)",
      "sourceUrl": "https://arkivalieronline.rigsarkivet.dk/da/billedviser?epid=23393567#582917,91413850",
      "summary": "Fjärde posten (d: 13 Junii 1791) i Tømmerby originalkyrkbok som bevisar föräldrarna till Mads Pedersen Langvad/Frandsen: 'Peder Mads. og H: Elisabeth Madsd. i Langvad 1 Søn: Mads' — med mostern Maren Madsdatter i Tømmerby som fadder!",
      "peopleIds": [
        "mads-pedersen-frandsen",
        "peder-madsen-langvad",
        "elisabeth-madsdatter-langvad"
      ],
      "placeId": "lild",
      "compareWith": [
        "art-dk-tommerby-1786",
        "art-dk-tommerby-1781"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "13 juni 1791 · Mads (Peder Madsen & Elisabeth Madsdatter i Langvad)",
          "x": 0.45,
          "y": 0.34,
          "zoom": 2.3,
          "note": "'d: 13 Junii | Peder Mads. og H: Elisabeth Madsd. i Langvad 1 Søn | Mads'."
        }
      ],
      "parsedText": {
        "sv": "TØMMERBY OG LILD SOGNE ENESTEMINISTERIALBOG 1791 (opslag 115/322)\n\nd: 13 Junii 1791: Peder Mads. og H: Elisabeth Madsd. i Langvad 1 Søn: Mads.\nFaddrar bl.a. Maren Mads Daatter i Tømmerbye och Helvig Pedersd. Langvad.\n\nKälla: Rigsarkivet Danmark, Arkivalieronline (bild 91413850).",
        "notes": "Äkta 1700-talskyrkbok i färg (Public domain)."
      }
    },
    {
      "id": "art-dk-tommerby-1786",
      "title": "Originalscan · Anne Kirstine Madsdatters dop i Tømmerby (26 feb 1786)",
      "branch": "mf",
      "category": "documents",
      "type": "Originalkyrkbok i färg · Rigsarkivet Danmark",
      "date": "26 februari 1786",
      "year": 1786,
      "imageUrl": "assets/images/dk-tommerby-1786-annekirstine.jpg",
      "archiveRef": "Tømmerby og Lild Sogne Enesteministerialbog 1728–1810, opslag 110/322 · Bild 91413845",
      "credit": "Rigsarkivet Danmark · Arkivalieronline (Public domain)",
      "sourceUrl": "https://arkivalieronline.rigsarkivet.dk/da/billedviser?epid=23393567#582917,91413845",
      "summary": "Andra posten överst (d: 26 Febr: 1786) i Tømmerby dopbok: 'Mads Nielsen og H: Karen Jensd. i Kierup 1 Datter: Anne Kirstine' — dopnotisen som uppgraderade de två sista troliga danska anorna till 100 % kyrkboksbevisade! (Längst ner på exakt samma sida döps dessutom hennes blivande svägerska Malene i Langvad!)",
      "peopleIds": [
        "anne-kirstine-madsdatter",
        "mads-nielsen-kierup",
        "karen-jensdatter-kierup"
      ],
      "placeId": "lild",
      "compareWith": [
        "art-dk-tommerby-1781",
        "art-dk-tommerby-1791"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "26 feb 1786 · Anne Kirstine (Mads Nielsen & Karen Jensdatter i Kierup)",
          "x": 0.48,
          "y": 0.19,
          "zoom": 2.3,
          "note": "'d: 26 Febr: 1786 | Mads Nielsen og H: Karen Jensd. i Kierup 1 Datter | Anne Kirstine'."
        }
      ],
      "parsedText": {
        "sv": "TØMMERBY OG LILD SOGNE ENESTEMINISTERIALBOG 1786 (opslag 110/322)\n\nd: 26 Febr: 1786: Mads Nielsen og H: Karen Jensd. i Kierup 1 Datter: Anne Kirstine.\n\nKälla: Rigsarkivet Danmark, Arkivalieronline (bild 91413845).",
        "notes": "Äkta 1700-talskyrkbok i färg (Public domain)."
      }
    },
    {
      "id": "art-dk-tommerby-1781",
      "title": "Originalscan · Vigsel med kunglig dispens i Tømmerby (10 nov 1781)",
      "branch": "mf",
      "category": "documents",
      "type": "Originalkyrkbok i färg · Rigsarkivet Danmark",
      "date": "25 maj & 10 november 1781",
      "year": 1781,
      "imageUrl": "assets/images/dk-tommerby-1781-dispens.jpg",
      "archiveRef": "Tømmerby og Lild Sogne Enesteministerialbog 1728–1810, opslag 38/322 · Bild 91413773",
      "credit": "Rigsarkivet Danmark · Arkivalieronline (Public domain)",
      "sourceUrl": "https://arkivalieronline.rigsarkivet.dk/da/billedviser?epid=23393567#582917,91413773",
      "summary": "En unik 1700-talsdetalj ur Tømmerby vigselbok år 1781! I andra stycket skriver prästen att 'Mads Nielsen og Karen Jens Daatter, begge af Kierup, som ere i 3die Led beslægtede efter kongl. allernaadigst Bevilling, at maae samles i Ægteskab' — dina anor var alltså sysslingar och fick särskild kunglig dispens från Köpenhamn för att få gifta sig den 10 november 1781!",
      "peopleIds": [
        "mads-nielsen-kierup",
        "karen-jensdatter-kierup"
      ],
      "placeId": "lild",
      "compareWith": [
        "art-dk-tommerby-1786",
        "art-dk-tommerby-1791"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "1781 · Kunglig dispens ('3die Led beslægtede efter kongl. allernaadigst Bevilling')",
          "x": 0.45,
          "y": 0.36,
          "zoom": 2.3,
          "note": "'at Mads Nielsen og Karen Jens Daatter, begge af Kierup, som ere i 3die Led beslægtede efter kongl. allernaadigst Bevilling... Trolovede den 25 Maji, Brudeviede den 10 Novbr [1781].'"
        }
      ],
      "parsedText": {
        "sv": "TØMMERBY OG LILD SOGNE VIGSELBOK 1781 (opslag 38/322)\n\n'...at Mads Nielsen og Karen Jens Daatter, begge af Kierup, som ere i 3die Led beslægtede efter kongl. allernaadigst Bevilling, at maae samles i Ægteskab... Trolovede den 25 Maji | Brudeviede den 10 Novbr [1781].'\n\nKälla: Rigsarkivet Danmark, Arkivalieronline (bild 91413773).",
        "notes": "Äkta 1700-talskyrkbok i färg (Public domain)."
      }
    },
    {
      "id": "art-dk-laeso-1726",
      "title": "Originalscan · Anne Peitersdatter Gajs dop på Læsø (22 sep 1726)",
      "branch": "mf",
      "category": "documents",
      "type": "Originalkyrkbok i färg · Rigsarkivet Danmark",
      "date": "22 september 1726",
      "year": 1726,
      "imageUrl": "assets/images/dk-laeso-1726-anne-gaj.jpg",
      "archiveRef": "Vesterø Sogn (Læsø) Enesteministerialbog 1646–1813, opslag 237/372 · Bild 90435127",
      "credit": "Rigsarkivet Danmark · Arkivalieronline (Public domain)",
      "sourceUrl": "https://arkivalieronline.rigsarkivet.dk/da/billedviser?epid=23859903#665124,90435127",
      "summary": "300 år gammalt originalblad ur Vesterø kyrkbok på ön Læsø (1726)! Under rubriken '1726. Ægte Börn döbte' står andra posten: 'Dom: 14 post Trinit. [22 sep 1726] — Döbt Peder Pedersen Gaijs og Karen Larsd. Datter Anne' — med Ole Gajs hustru och Anders Gaj bland faddrarna!",
      "peopleIds": [
        "anne-pedersdatter-laeso",
        "peder-pedersen-gaj",
        "karen-larsdatter-gaj"
      ],
      "placeId": "laeso",
      "compareWith": [
        "art-dk-laeso-1751",
        "art-dk-ft1787-laeso"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "22 sep 1726 · Anne (Peder Pedersen Gaj & Karen Larsdatter)",
          "x": 0.5,
          "y": 0.34,
          "zoom": 2.3,
          "note": "'Dom: 14 post Trinit. — Döbt Peder Pedersen Gaijs og Karen Larsd. Datter Anne.'"
        }
      ],
      "parsedText": {
        "sv": "VESTERØ SOGN (ÖN LÆSØ) DOPBOK 1726 (opslag 237/372)\n\n1726. Ægte Börn döbte:\nDom: 14 post Trinit. [22 september 1726]: Döbt Peder Pedersen Gaijs og Karen Larsd. Datter Anne.\nFaddere: Ole Gajs qvinde, Kirsten Bertilsd., Maren Pedersd., Biörn Laursen, og Svend Sön Biörn, Anders Gaj.\n\nKälla: Rigsarkivet Danmark, Arkivalieronline (bild 90435127).",
        "notes": "300 år gammal originalkyrkbok i färg från Læsø (Public domain)."
      }
    },
    {
      "id": "art-fi-brygge-1741",
      "title": "Originalscan · Hammarsmedsmästare Brygges & Anna Stråhles vigsel (1741)",
      "branch": "mm",
      "category": "documents",
      "type": "Originalkyrkbok · SSHY Finland",
      "date": "24 juni 1741",
      "year": 1741,
      "imageUrl": "assets/images/fi-brygge-1741-vigsel.jpg",
      "archiveRef": "Dragsfjärd Vihityt 1730–1782 (JK626), Kuva 94 · SSHY",
      "credit": "Finlands Släkthistoriska Förening (SSHY · Public domain)",
      "sourceUrl": "https://www.sukuhistoria.fi/sshy/kirjat/Kirkonkirjat/dragsfjard/syntyneet-vihityt-kuolleet_1730-1782_jk626/94.htm",
      "summary": "Vigselnotisen från midsommardagen den 24 juni 1741 i Dragsfjärd som avslöjade både hammarsmedsmästarens fullständiga förnamn och hustruns flicknamn: 'Junii d: 24. Sammanwigdes Hamarsmeds Mäster Swen Petter Johansson med Pigan Anna Olofsdotter Stråhle'!",
      "peopleIds": [
        "petter-johansson-brygge",
        "stina-olofsdotter-brygge"
      ],
      "placeId": "dragsfjard",
      "compareWith": [
        "art-fi-bjorkboda-1743",
        "art-fi-brygge-1746-hfl"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "24 juni 1741 · Swen Petter Johansson & Anna Olofsdotter Stråhle",
          "x": 0.45,
          "y": 0.54,
          "zoom": 2.3,
          "note": "'Junii d: 24 [1741]. Sammanwigdes Hamarsmeds Mäster Swen Petter Johansson med Pigan Anna Olofsdotter Stråhle.'"
        }
      ],
      "parsedText": {
        "sv": "DRAGSFJÄRDS VIGSELBOK 1741 (JK626, Kuva 94)\n\nAnno 1741, Junii d: 24:\nSammanwigdes Hamarsmeds Mäster Swen Petter Johansson [Brygge] med Pigan Anna Olofsdotter Stråhle.\n\nKälla: SSHY, Dragsfjärd JK626, Kuva 94.",
        "notes": "Autentiskt 1741-originalscan från SSHY (Public domain)."
      }
    },
    {
      "id": "art-fi-brygge-1746-hfl",
      "title": "Originalscan · Husförhörslängd för Biörckboda Hammar (1746–1768)",
      "branch": "mm",
      "category": "documents",
      "type": "Originalhusförhörslängd · SSHY Finland",
      "date": "1746–1768",
      "year": 1763,
      "imageUrl": "assets/images/fi-brygge-1746-hfl.jpg",
      "archiveRef": "Dragsfjärd Rippikirja 1746–1768 (JK623), s. 90, Kuva 166 · SSHY",
      "credit": "Finlands Släkthistoriska Förening (SSHY · Public domain)",
      "sourceUrl": "https://www.sukuhistoria.fi/sshy/kirjat/Kirkonkirjat/dragsfjard/rippikirja_1746-1768_jk623/166.htm",
      "summary": "Hela smedsfamiljen Brygge samlad på ett uppslag under rubriken 'Biörckboda Hammar' (s. 90)! Överst står 'Mäst. Sven Pär Brygg (1715)' och 'H:o Anna Olofsdot. (1720)' med sju barn (bl.a. din anmoder 'Dot: Lisa Pärsdotter 1743 23/12'), och strax nedanför hans bror Johan Brygge (1718) och deras mor — din nya Generation 10-ana 'Mod: Carin Larsdr (1700, d. 29/11 1771)'!",
      "peopleIds": [
        "petter-johansson-brygge",
        "stina-olofsdotter-brygge",
        "lisa-johansdotter-nybondas",
        "carin-larsdotter-brygge"
      ],
      "placeId": "dragsfjard",
      "compareWith": [
        "art-fi-bjorkboda-1743",
        "art-fi-brygge-1741"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "Mäst. Sven Pär Brygg (1715) & H:o Anna Olofsdot. (1720)",
          "x": 0.12,
          "y": 0.28,
          "zoom": 2.3,
          "note": "Överst under Biörckboda Hammar: Mäst. Sven Pär Brygg, H:o Anna Olofsdot., Dot: Lisa Pärsdotter (1743 23/12)."
        },
        {
          "id": "h2",
          "label": "Mod: Carin Larsdr (f. 1700, d. 29/11 1771)",
          "x": 0.12,
          "y": 0.8,
          "zoom": 2.3,
          "note": "Strax under brodern Johan Brygge (1718) står modern 'Mod: Carin Larsdr | 1700 | 11/29 1771'."
        }
      ],
      "parsedText": {
        "sv": "DRAGSFJÄRD RIPPIKIRJA 1746–1768 (JK623, Kuva 166) — SIDA 90: BIÖRCKBODA HAMMAR\n\nMäst. Sven Pär Brygg | 1715 | d. 5/19 1767\nH:o Anna Olofsdot. | 1720\nDot: Lisa Pärsdotter | 23/12 1743\nBr. Johan Brygge | 1718\nMod: Carin Larsdr | 1700 | d. 11/29 1771\n\nKälla: SSHY, Dragsfjärd JK623, Kuva 166.",
        "notes": "Autentisk 1700-talshusförhörslängd från SSHY (Public domain)."
      }
    },
    {
      "id": "art-fi-venoxa-1809",
      "title": "Originalscan · Anna Andersdotters dop på Vänoxa Mellangård (12 maj 1809)",
      "branch": "mm",
      "category": "documents",
      "type": "Originalkyrkbok · SSHY Finland",
      "date": "12 & 14 maj 1809",
      "year": 1809,
      "imageUrl": "assets/images/fi-venoxa-1809-anna.jpg",
      "archiveRef": "Hitis (Hiittinen) Syntyneet 1788–1833 (JK723), Kuva 111, nr 3 · SSHY",
      "credit": "Finlands Släkthistoriska Förening (SSHY · Public domain)",
      "sourceUrl": "https://www.sukuhistoria.fi/sshy/kirjat/Kirkonkirjat/hiittinen/syntyneet-vihityt_1788-1833_jk723/111.htm",
      "summary": "Gen 7-genombrott i Hitis ytterskärgård under det dramatiska krigsåret 1809! Post nr 3 under 'Wenoxa': 'Mellangd Bonden Anders Hindsson, Hustru Anna Svensdottars lilla dotter Anna född Majj d. 12, döpt d. 14' — exakt samma skärgårdsgård (Vänoxa Mellangård) där mormors andra gren (Eva Laxell) dök upp 30 år senare!",
      "peopleIds": [
        "anna-andersdotter-hitis",
        "anders-hindsson-venoxa",
        "anna-svensdotter-venoxa"
      ],
      "placeId": "hitis",
      "compareWith": [
        "art-eva-laxell-dop-1839",
        "art-hitis-skargard"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "N:o 3 · Wenoxa Mellangård · 12/14 maj 1809 · Anna",
          "x": 0.48,
          "y": 0.56,
          "zoom": 2.3,
          "note": "'Wenoxa Mellangd Bonden Anders Hindsson, Hustru Anna Svensdottars lilla dotter Anna född Majj d. 12. döpt d. 14.'"
        }
      ],
      "parsedText": {
        "sv": "HITIS FÖDELSEBOK 1809 (JK723, Kuva 111) — N:O 3\n\nWenoxa Mellangd: Bonden Anders Hindsson, Hustru Anna Svensdottars lilla dotter Anna född Majj d. 12, döpt d. 14 [1809].\nTestes: Westergård Eric Ericsson, Hustru Lena Jacobsdotter, Östergårds Enkan Anna Andersdotter, Mellangds Son Daniel Andersson alla ifrån Wenoxa.\n\nKälla: SSHY, Hitis JK723, Kuva 111.",
        "notes": "Autentiskt 1809-originalscan från SSHY (Public domain)."
      }
    },
    {
      "id": "art-fi-frisk-1809",
      "title": "Originalscan · Dödsnotisen för Matts Johansson Frisk (14 aug 1809)",
      "branch": "mm",
      "category": "documents",
      "type": "Originalkyrkbok · SSHY Finland",
      "date": "14 & 18 augusti 1809",
      "year": 1809,
      "imageUrl": "assets/images/fi-frisk-1809-dod.jpg",
      "archiveRef": "Dragsfjärd Kuolleet 1783–1819 (JK626), Kuva 198, nr 33 · SSHY",
      "credit": "Finlands Släkthistoriska Förening (SSHY · Public domain)",
      "sourceUrl": "https://www.sukuhistoria.fi/sshy/kirjat/Kirkonkirjat/dragsfjard/syntyneet-vihityt-kuolleet_1783-1819_jk626/198.htm",
      "summary": "Dödboken för Dragsfjärd i augusti 1809 (nr 33): 'Död 14, Beg. 18 — Björkboda Nybondas gl. B:n Matts Frisk, af Lungsot — 68 år, 11 mån., 25 dag.' Räknar man baklänges på dagen från 14 augusti 1809 hamnar man på exakt 19 augusti 1740!",
      "peopleIds": [
        "matts-johansson-frisk",
        "lisa-johansdotter-nybondas"
      ],
      "placeId": "dragsfjard",
      "compareWith": [
        "art-fi-bjorkboda-1743",
        "art-fi-brygge-1746-hfl"
      ],
      "hotspots": [
        {
          "id": "h1",
          "label": "N:o 33 · 14/18 aug 1809 · gl. B:n Matts Frisk (68 år 11 mån 25 dag)",
          "x": 0.46,
          "y": 0.36,
          "zoom": 2.3,
          "note": "'N:o 33. 14. 18. Björkboda Nybondas gl. B:n Matts Frisk, af Lungsot. 68. 11. 25.'"
        }
      ],
      "parsedText": {
        "sv": "DRAGSFJÄRDS DÖDBOK 1809 (JK626, Kuva 198) — AUGUSTI N:O 33\n\nDöd: 14, Beg: 18 [Augusti 1809].\nBjörkboda Nybondas gl. B:n Matts Frisk, af Lungsot. Ålder: 68 år, 11 mån., 25 dag.\n\nKälla: SSHY, Dragsfjärd JK626, Kuva 198.",
        "notes": "Autentiskt 1809-originalscan från SSHY (Public domain)."
      }
    }
  ],
  "stories": [
    {
      "id": "story-0800",
      "yearLabel": "800",
      "year": 800,
      "certainty": "probable",
      "certaintyLabel": "Trolig huvudväg · Gen 40",
      "title": "Kejsar Karl den store kröns i Rom",
      "text": "På juldagen år 800 kröns Karl den store till västerlandets förste kejsare i Rom. En trolig medeltida väg dit löper via Bolesław III, Judit av Böhmen, Judit av Schweinfurt, Gerberga, greve Heribert och grevarna av Vermandois (plus fyra alternativa sidovägar — även om ingen enskild väg är helt oomtvistad).",
      "peopleIds": [
        "karl-den-store",
        "pippin-av-italien",
        "heribert-i-vermandois",
        "gerberga-av-gleiberg",
        "judit-av-bohmen"
      ],
      "artifactId": "art-karl-den-store",
      "icon": "crown"
    },
    {
      "id": "story-0880",
      "yearLabel": "ca 883–921",
      "year": 883,
      "certainty": "strong",
      "certaintyLabel": "Anfäder · ca 90 %",
      "title": "Bořivoj I & Heliga Ludmila grundar kristna Böhmen",
      "text": "Hertig Bořivoj I — Böhmens förste historiske härskare — och hans hustru Heliga Ludmila (Tjeckiens skyddshelgon) döps av slavaposteln Methodios och grundar Pragborgen. Via deras barnbarnsbarn Dobrawa (Polens kristnande 966) och Valdemar Sejr är de dina anfäder 37 generationer bakåt!",
      "peopleIds": [
        "borivoj-i-bohmen",
        "heliga-ludmila",
        "vratislav-i-bohmen",
        "dobrawa-av-bohmen"
      ],
      "artifactId": "art-heliga-ludmila",
      "icon": "crown"
    },
    {
      "id": "story-0962",
      "yearLabel": "962–972",
      "year": 962,
      "certainty": "strong",
      "certaintyLabel": "Anfäder · ca 90 %",
      "title": "Kejsar Otto den store & Theophanu av Bysans",
      "text": "År 962 kröns Henrik Fågelfängarens son Otto I den store till tysk-romersk kejsare i Rom, och 972 gifter sig hans son kejsar Otto II med den bysantinska prinsessan Theophanu från Konstantinopel. Via dottern Matilda och Polens drottning Richeza av Lothringen knyts ditt träd till både Tysk-romerska riket och Bysans!",
      "peopleIds": [
        "kejsar-otto-i",
        "adelheid-av-burgund",
        "kejsar-otto-ii",
        "theophanu-av-bysans",
        "richeza-av-lothringen"
      ],
      "artifactId": "art-otto-ii-theophanu",
      "icon": "crown"
    },
    {
      "id": "story-0965",
      "yearLabel": "965",
      "year": 965,
      "certainty": "strong",
      "certaintyLabel": "Anfäder · ca 97 %",
      "title": "Jellingstenarna: Gorm den gamle & Harald Blåtand",
      "text": "I Jelling reser Harald Blåtand runstenen över sin far Gorm den gamle (\"Danmarks dopattest\"). Via Sven Tveskägg, Sven Estridsen, Valdemar I den store, Valdemar II Sejr, hertig Knud, Skarsholm-ätten, Galen, Bille och Present löper en skriftligt belagd linje (~97 %) hela vägen ner till Kerstin Dufva på Tjörn.",
      "peopleIds": [
        "gorm-den-gamle",
        "harald-blatand",
        "sven-tveskagg",
        "valdemar-i-danmark",
        "valdemar-ii-sejr",
        "hertig-knud-valdemarsen"
      ],
      "artifactId": "art-jelling-runesten",
      "icon": "crown"
    },
    {
      "id": "story-0988",
      "yearLabel": "988",
      "year": 988,
      "certainty": "strong",
      "certaintyLabel": "Anfader · ca 90 %",
      "title": "Vladimir den store kristnar Kievriket",
      "text": "Storfurst Vladimir I den store — son till krigarfursten Svjatoslav I och sonson till Igor och Heliga Olga av Kiev — låter döpa sig och kristna hela Kievriket år 988. Hans son Jaroslav den vise gifter sig med svenska prinsessan Ingegerd Olofsdotter.",
      "peopleIds": [
        "vladimir-den-store",
        "svjatoslav-i-kiev",
        "igor-av-kiev",
        "olga-av-kiev"
      ],
      "artifactId": "art-vladimir-den-store",
      "icon": "crown"
    },
    {
      "id": "story-995",
      "yearLabel": "ca 995",
      "year": 995,
      "certainty": "strong",
      "certaintyLabel": "Anfader · ca 90 %",
      "title": "Sveriges första mynt i Sigtuna",
      "text": "Kung Olof Skötkonung låter prägla Sveriges allra första silvermynt i Sigtuna. Hans dotter Ingegerd gifter sig 1019 med Jaroslav den vise i Kievriket — som via Vsevolod I, Vladimir Monomach, Mstislav I och Ingeborg av Kiev ger en väl underbyggd linje (anfader, ca 90 %) upp till kung Valdemar I den store och Valdemar II Sejr.",
      "peopleIds": [
        "olof-skotkonung",
        "erik-segersall",
        "ingegerd-olofsdotter"
      ],
      "artifactId": "art-olof-skotkonung-mynt",
      "icon": "coins"
    },
    {
      "id": "story-0995-sven",
      "yearLabel": "ca 995",
      "year": 995,
      "title": "Sven Tveskäggs silverpenning — Nordens första kungamynt",
      "text": "Omkring år 995 lät vikingakungen Sven Tveskägg (Harald Blåtands son) prägla Danmarks allra första mynt med kungens eget namn: '+ZVEN REX AD DENER'. Bara något år senare slog din andra 900-talsanfar Olof Skötkonung Sveriges första mynt i Sigtuna. Sven erövrade 1013 hela England och avled där 1014 — via dottern Estrid Svensdotter löper den danska kungalinjen rakt ner till Valdemar Sejr.",
      "peopleIds": [
        "sven-tveskagg",
        "harald-blatand",
        "estrid-svensdotter"
      ],
      "placeId": "jelling",
      "branch": "fm",
      "artifactId": "art-sven-tveskagg-mynt",
      "icon": "crown"
    },
    {
      "id": "story-1019",
      "yearLabel": "1019",
      "year": 1019,
      "certainty": "strong",
      "certaintyLabel": "Anfäder · ca 90 %",
      "title": "Svenska prinsessan på Kievs tron",
      "text": "Ingegerd Olofsdotter seglar österut och gifter sig med storfursten Jaroslav den vise i Novgorod och Kiev. Hon vördas än idag som S:ta Anna och blev via sonen Vsevolod I, Vladimir Monomach och Mstislav I anmoder till Ingeborg av Kiev och kung Valdemar I den store.",
      "peopleIds": [
        "ingegerd-olofsdotter",
        "jaroslav-den-vise"
      ],
      "artifactId": "art-jaroslav-ingegerd-fresk",
      "icon": "crown"
    },
    {
      "id": "story-1025",
      "yearLabel": "1025",
      "year": 1025,
      "certainty": "strong",
      "certaintyLabel": "Anfader · ca 90–95 %",
      "title": "Polens förste krönte kung",
      "text": "Påsken 1025 kröns Bolesław I den tappre till Polens allra förste kung. Via Bolesław III, hans dotter Richeza av Polen (drottning av Sverige) och dottern Sofia av Minsk löper en väl underbyggd linje (anfader, ca 90–95 %) direkt in i Valdemar II Sejrs danska kungahus!",
      "peopleIds": [
        "boleslaw-i-polen",
        "boleslaw-iii-polen",
        "richeza-av-polen-drottning",
        "sofia-av-minsk"
      ],
      "artifactId": "art-boleslaw-i",
      "icon": "crown"
    },
    {
      "id": "story-1066",
      "yearLabel": "1066",
      "year": 1066,
      "certainty": "strong",
      "certaintyLabel": "Anfader · ca 90 %",
      "title": "Slaget vid Hastings: Kung Harald Godwinson",
      "text": "Den 14 oktober 1066 stupar Englands siste anglosaxiske kung Harald Godwinson mot Vilhelm Erövraren vid Hastings — förevigat på Bayeux-tapeten. Hans dotter Gytha av Wessex flyr till Skandinavien, gifter sig med Vladimir Monomach av Kiev och blir via Mstislav I (gift med svenske kung Inge den äldres dotter Kristina) och Ingeborg av Kiev morfars mor till kung Valdemar I den store.",
      "peopleIds": [
        "harald-godwinson",
        "gytha-av-wessex",
        "mstislav-i-av-kiev",
        "inge-den-aldre",
        "ingeborg-av-kiev"
      ],
      "artifactId": "art-bayeux-harald-1066",
      "icon": "crown"
    },
    {
      "id": "story-1102",
      "yearLabel": "ca 1102–1161",
      "year": 1102,
      "certainty": "strong",
      "certaintyLabel": "Anfader · ca 90 %",
      "title": "Skjalm Hvide & Sorø Klosterkirke",
      "text": "Själlands mäktigaste hövding Skjalm Hvide (fosterfar till Sankt Knud Lavard) blir stamfar för Danmarks största medeltida stormannaätt. Hans söner (bl.a. din anfader Ebbe Skjalmsen) grundar Sorø kloster, och via Sune Ebbesen, Ebbe Sunesen, Cecilie och skånske gældkern Jon Jonsen Litle (d. 1307) löper linjen direkt in i ätten Galen.",
      "peopleIds": [
        "skjalm-hvide",
        "ebbe-skjalmsen-hvide",
        "sune-ebbesen-hvide",
        "jon-jonsen-litle"
      ],
      "artifactId": "art-soro-klosterkirke-hvide",
      "icon": "shield"
    },
    {
      "id": "story-1157",
      "yearLabel": "1157",
      "year": 1157,
      "title": "Kungabröllopet på silverbrakteaten: Valdemar den store & Sofia av Minsk",
      "text": "Efter att ha vunnit det danska inbördeskriget på Grathe Hede 1157 gifte sig Valdemar I den store (Knud Lavards son, fostrad hos Skjalm Hvides ätt) med Sofia av Minsk — halvsyster till kung Knut V och dotter till drottning Richeza av Polen. Till bröllopet präglades en unik silverbrakteat (bevarad på Nationalmuseet) som avbildar båda dina anor vända mot varandra med krona och svärd! Deras son Valdemar II Sejr blev nyckeln till hela medeltidslinjen.",
      "peopleIds": [
        "valdemar-i-danmark",
        "sofia-av-minsk",
        "valdemar-ii-sejr",
        "knud-lavard"
      ],
      "placeId": "skarsholm",
      "branch": "fm",
      "artifactId": "art-valdemar-sofia-1157",
      "icon": "crown"
    },
    {
      "id": "story-1202",
      "yearLabel": "1202–1241",
      "year": 1202,
      "certainty": "strong",
      "certaintyLabel": "Anfader · ca 97 %",
      "title": "Kung Valdemar II Sejr & Östersjöväldet",
      "text": "Valdemar II Sejr (\"Segraren\") regerar Danmark och bygger ett Östersjövälde från Holstein till Estland. Hans son hertig Knud Valdemarsen blir stamfar för Skarsholm-ätten — och öppnar den väl underbyggda (~97 %, egen bedömning) kungalinjen hela vägen ner till Tjörn via Present, Bille och Galen.",
      "peopleIds": [
        "valdemar-ii-sejr",
        "hertig-knud-valdemarsen",
        "valdemar-i-danmark"
      ],
      "artifactId": "art-valdemar-ii-sejr",
      "icon": "crown"
    },
    {
      "id": "story-1208",
      "yearLabel": "1208",
      "year": 1208,
      "title": "Slaget vid Lena i Västergötland: Ebbe Sunesen stupar",
      "text": "Den 31 januari 1208 leder den danske stormannen Ebbe Sunesen (Hvide) en dansk ryttarhär till stöd för svärsonen kung Sverker den yngre i Sverige — men besegras och stupar i slaget vid Lena i Västergötland. Genom hans dotter Cecilie Ebbesdatter förs Hvide-arvet vidare ner till Tjörn.",
      "peopleIds": [
        "ebbe-sunesen-hvide",
        "cecilie-ebbesdatter-hvide"
      ],
      "artifactId": "art-kungslena-1208",
      "icon": "sword",
      "branch": "fm"
    },
    {
      "id": "story-1329",
      "yearLabel": "1329",
      "year": 1329,
      "title": "Påvebrevet om Barnum på Skarsholm",
      "text": "Den 2 juni 1329 skriver påven Johannes XXII ett brev om Knardrups kloster som Barnum Eriksen intagit med våld — och namnger där Barnum som son till \"Erici de Scarwesyoholm ducis Halandie\" (hertig Erik Knudsen till Skarsholm). Brevet är ett av nyckelbevisen i kungavägen.",
      "peopleIds": [
        "barnum-eriksen-skarsholm",
        "erik-knudsen-skarsholm",
        "erik-barnumsen-skarsholm"
      ],
      "artifactId": "art-valdemar-sejr-karta",
      "icon": "scroll"
    },
    {
      "id": "story-1362",
      "yearLabel": "1362",
      "year": 1362,
      "title": "Två tandade gäddkäkar i Finnveden",
      "text": "I bevarade medeltidsbrev från 1362 träder Nils Krumme fram ur dimman i småländska Finnveden. Gift med Gunhild Svensdotter — dotter till Sven Bäk den äldre från tidigt 1300-tal — bildar han den äldsta säkra tidsatta länken på den svenska sidan.",
      "peopleIds": [
        "nils-krumme",
        "gunhild-svensdotter",
        "sven-bak-da"
      ],
      "artifactId": "art-krumme-1362",
      "icon": "shield"
    },
    {
      "id": "story-1388",
      "yearLabel": "1388",
      "year": 1388,
      "title": "Riddaren Henrik Daa & dansk uradel",
      "text": "Samma århundrade nämns riddaren Henrik Daa i Sönderjylland. Hans ättlingar — däribland riksrådet Claus Daa till Ravnstrup och länsherren Karen Nielsdatter Grubbe på Snedinge 1511 — skulle över tvåhundra år senare flätas in i den bohuslänska Tjörn-släkten genom en dramatisk kärleksflykt.",
      "peopleIds": [
        "henrik-daa",
        "claus-daa",
        "karen-nielsdatter-grubbe"
      ],
      "artifactId": "art-daa-vapen",
      "icon": "crown"
    },
    {
      "id": "story-1471",
      "yearLabel": "1471",
      "year": 1471,
      "title": "Arvet i Malmö knyter Present till Bille",
      "text": "Den 27 mars 1471 skänker riddaren Niels Jensen Present på Vollerup en tomt till Helgeandshuset i Malmö tillsammans med syskonen Bille som arvingar efter deras morbror Trued Jensen (Due). Tillsammans med Peder Billes vittnesmål 1486 knyter brevet ihop ätten Present med Inger Eriksdatter Bille och Skarsholm-linjen.",
      "peopleIds": [
        "niels-jensen-present",
        "inger-eriksdatter-bille",
        "torben-nielsen-present"
      ],
      "artifactId": "art-malmo-st-petri",
      "icon": "scroll"
    },
    {
      "id": "story-1491",
      "yearLabel": "1491–\n1493",
      "year": 1491,
      "title": "Fogde i det medeltida Stockholm",
      "text": "Björn Nilsson (Krumme) satt som häradshövding i Björkekind och Bråbo i Östergötland och utsågs 1491 till fogde i Stockholm. Hans dotter Kristina blev mormor till Peder Knutsson — som bar hennes namn Krumme i sin ungdom.",
      "peopleIds": [
        "bjorn-nilsson-krumme",
        "kristina-bjornsdotter-krumme"
      ],
      "artifactId": "art-krumme-1362",
      "icon": "key"
    },
    {
      "id": "story-1532",
      "yearLabel": "1532–\n1565",
      "year": 1532,
      "title": "\"Knut Iøde\" och slaget vid Axtorna",
      "text": "År 1532 dyker \"Knut Iøde, her Holgers fogitt\" upp i källorna. Han får Arlösa i förläning 1536 och blir dansk landsdomare i södra Halland. Trettio år senare, den 20 oktober 1565, stupar hans son Jörgen i det blodiga slaget vid Axtorna.",
      "peopleIds": [
        "knud-jensen-jude",
        "anne-pedersdotter"
      ],
      "artifactId": "art-sundsby",
      "icon": "scroll"
    },
    {
      "id": "story-1755",
      "yearLabel": "1540–\n1858",
      "year": 1540,
      "certainty": "probable",
      "certaintyLabel": "1500-talet troligt · 1620+ kyrkbok",
      "title": "Från Gustav Vasas jordebok på Kimitoön till Galtarby",
      "text": "I Gustav Vasas allra äldsta jordebok för Kimito socken år 1540 (SAY 232 s. 73) träder Gudmund Jönsson i Tynglax fram — generation 19 på mormors sida! Under mer än 300 år brukade hans ättlingar (Thomas Gudmundsson → Knut Thomasson → Henrik Knutsson → Lasse Henriksson → Olof Larsson → Erik Olofsson) Tynglax Västergård på Kimitoön, parallellt med Bolax-bönderna från 1659 och bonddottern Lisa Andersdotter på Galtarby Norrgård (1754).",
      "peopleIds": [
        "gudmund-jonsson-tynglax",
        "lasse-henriksson-tynglax",
        "olof-larsson-tynglax",
        "erik-olofsson-tynglax",
        "nils-henriksson-bolax",
        "lisa-andersdotter-kimito"
      ],
      "artifactId": "art-kimito-kyrka",
      "icon": "ship"
    },
    {
      "id": "story-1594",
      "yearLabel": "1594–\n1606",
      "year": 1594,
      "title": "Borgen med tjugo silverflöjlar & Bohus slott",
      "text": "Efter ett liv som kunglig kammarherre, dansk amiral, kommendant på Bohus slott och läntagare över hela Finnmarken reser Peder Knutsson Månesköld år 1594 sätesgården Olsnäs på Tjörn. Tolv år senare målas det oljeporträtt som än idag hänger i S:ta Marie kapell på Kållandsö.",
      "peopleIds": [
        "peder-knutsson-maneskold",
        "bodil-lauritsdotter-green"
      ],
      "artifactId": "art-bohus-1713",
      "icon": "castle"
    },
    {
      "id": "story-1727",
      "yearLabel": "1615–\n1933",
      "year": 1615,
      "title": "1600-talsbönderna på Læsø, skogvaktaren i Hals & gården i Ørum",
      "text": "Mitt ute i Kattegatt — bara sex mil från Tjörn-förfäderna på andra sidan vattnet — når morfar Alfreds danska släkt ända ner till Christian IV:s tid! Genom bouppteckningen den 18 juni 1725 i Læsø Landfogedskifteprotokol (fol. 53) kan Thuren-linjen följas till Poul Lauridsen Thuren (ca 1610–1657) och sonen Laurids Poulsen — parallellt med Laurits Madsen Dam (ca 1634–1692) & Kirsten Bjørnsdatter Bæk (vigda 1659) och Markor Joensen & Ingeborg Nielsdatter (vigda 7 jan 1666, gen 12!). Genom deras ättlingar i släkterna Dam, Thuren, Buch och Drage, skogvaktaren Espen Pedersen i Hals (ca 1758–1826) och bönder i Fjerritslev & Hellevad leder spåret hela vägen till Ørum, där morfar Alfred föddes den 6 januari 1933.",
      "peopleIds": [
        "poul-lauridsen-thuren",
        "laurids-poulsen-thuren",
        "markor-joensen-laeso",
        "laurits-madsen-dam-1634",
        "barbara-markorsdatter",
        "mads-lauritsen-dam",
        "laurits-madsen-dam",
        "svend-hansen-drage",
        "lars-larsen-dam",
        "espen-pedersen-hals",
        "martin-nielsen",
        "alfred-nielsen"
      ],
      "artifactId": "art-vestero-laeso-kirke",
      "icon": "ship"
    },
    {
      "id": "story-1626",
      "yearLabel": "1624–\n1632",
      "year": 1626,
      "title": "Upprorsmakaren på Dragsholms fästning",
      "text": "Peders son Isak Månesköld — tidigare löjtnant på amiralskeppet Gideon — förlorade 1624 alla sina gods efter svensksympatier och uppviglingsförsök bland bohuslänska bönder. Fängslad på Dragsholms fästning 1626 lyckades han rymma 1630, greps igen 1631 och avled bakom murarna 1632.",
      "peopleIds": [
        "peder-knutsson-maneskold"
      ],
      "artifactId": "art-dragsholm",
      "icon": "anchor"
    },
    {
      "id": "story-1633",
      "yearLabel": "1633",
      "year": 1633,
      "title": "166 silverdaler och 130 års väntan",
      "text": "Den 30 januari 1633 tvingas Knut Pedersson Månesköld pantsätta släktgården Sunna för 166 danska silverdaler. Efter hans död driver styvfadern Peder Krabbe hans unga söner på flykt till Norge — och det dröjer fyra generationer innan Rutger Olsson åter får flytta hem till Sunna.",
      "peopleIds": [
        "knut-pedersson-maneskold",
        "kerstin-larsdotter-dufva",
        "rutger-olsson"
      ],
      "artifactId": "art-pantbrev-1633",
      "icon": "coins"
    },
    {
      "id": "story-1949",
      "yearLabel": "1650–\n2022",
      "year": 1650,
      "title": "Från Stora Lersäter (1650) till soldatnamnet Sandblom",
      "text": "Farfars bohuslänska släktlinje i Sörbygden når nu ända ner till ca 1650 (generation 12, via Släktdata-avskrifter)! På Stora Lersäter i Sanne levde Göde Jonsson (ca 1650–1740) och Karin Jonsdotter (ca 1665–1719), vilkas dotter Ingeborg vigdes 1722 med Sven Rasmusson från Härö i Rännelanda (Dalsland) — troliga föräldrar till rusthållaren Rasmus Svensson Fiman (döpt 1728, d. 1785 i Österbön, Krokstad). Via Engelbrecht Rasmusson (1775–1812), Elin Engelbrechtsdotter (1803–1837) och torparen Tobias Andersson (1833–1899) nås sonen Edvin Tobiasson (1866–1950), som på 1880-talet tog soldatnamnet Sandblom och gifte sig med sin kusin Augusta Carlsdotter (1872–1951, barnbarn till Nils Pehrsson & Catharina Andersdotter)!",
      "peopleIds": [
        "gode-jonsson-lersater",
        "ingeborg-godesdotter-sanne",
        "rasmus-svensson-siman",
        "engelbrecht-rasmusson",
        "nils-pehrsson-sanne",
        "tobias-andersson-krokstad",
        "edvin-tobiasson-sandblom",
        "augusta-carlsdotter-sandblom",
        "anders-ragnar-sandblom",
        "herder-sandblom",
        "farfar-sandblom"
      ],
      "placeId": "krokstad",
      "branch": "ff",
      "artifactId": "art-krokstads-kyrka",
      "icon": "anchor"
    },
    {
      "id": "story-1680",
      "yearLabel": "1680",
      "year": 1680,
      "title": "Kvinnan som räddade gårdarna på tinget",
      "text": "I december 1680 skriver Orusts och Tjörns häradsrätt ner orden som korrigerar släktpärmens skönmålning: Jörgen Knutsson Månesköld kunde inte företräda sig själv. Istället var det hans hustru Börta Olofsdotter Green som klev fram på tinget och räddade familjens gårdar.",
      "peopleIds": [
        "borta-olofsdotter-green",
        "jorgen-knutsson-maneskold"
      ],
      "artifactId": "art-dombok-1680",
      "icon": "scales"
    },
    {
      "id": "story-1743-brygge",
      "yearLabel": "1743",
      "year": 1743,
      "title": "Hammarsmedsmästaren på Björkboda Bruk",
      "text": "Mitt i 1700-talets finländska skärgård dök en helt ny yrkesvärld upp i Dragsfjärds dopbok från julen 1743: den 23 december 1743 föddes Elisabet (Lisa) Pettersdotter Brygge på det nygrundade Björkboda järnbruk som dotter till hammarsmedsmästaren Petter (Pär) Johansson Brygge och Stina Olofsdotter — med både brukets byggmästare och smedsgesäller som dopvittnen! 1768 gifte hon in sig i bondsläkten på Björkboda Nybondas.",
      "peopleIds": [
        "petter-johansson-brygge",
        "stina-olofsdotter-brygge",
        "lisa-johansdotter-nybondas",
        "matts-johansson-frisk"
      ],
      "placeId": "dragsfjard",
      "branch": "mm",
      "artifactId": "art-fi-bjorkboda-1743",
      "icon": "document"
    },
    {
      "id": "story-1781-kunglig-dispens",
      "yearLabel": "1781",
      "year": 1781,
      "title": "Kunglig dispens i Tømmerby 1781",
      "text": "I Tømmerby kyrkbok på Nordjylland gömde sig en oväntad 1700-talsdetalj om morfar Alfreds anor i Kierup: när Mads Nielsen och Karen Jensdatter skulle gifta sig den 10 november 1781 antecknade prästen att de var 'i 3die Led beslægtede' (sysslingar) — och därför först behövde skaffa 'kongelig allernaadigst Bevilling', alltså särskild kunglig dispens från Köpenhamn, för att få vigas!",
      "peopleIds": [
        "mads-nielsen-kierup",
        "karen-jensdatter-kierup",
        "anne-kirstine-madsdatter"
      ],
      "placeId": "lild",
      "branch": "mf",
      "artifactId": "art-dk-tommerby-1781",
      "icon": "document"
    },
    {
      "id": "story-1798",
      "yearLabel": "1798–1886",
      "year": 1798,
      "title": "Båtsman Johan Svanberg i Valla & Masthugget i Göteborg",
      "text": "På Munkerholm och Svanviks mark i Valla på Tjörn tjänstgör båtsmannen Johan Svanberg (flottans motsvarighet till indelt soldat). Tre generationer senare flyttar ättlingen och målaren Karl Olausson Roy till Masthugget i Göteborg, där dottern Anna Matilda Ottilia föds 1 september 1886 — innan hon återvänder till Tjörn och gifter sig med Axel Ivar Johansson i Valla 1915.",
      "peopleIds": [
        "johan-svanberg",
        "karl-olausson-roy",
        "anna-tolleby"
      ],
      "artifactId": "art-valla-kyrka",
      "icon": "anchor"
    },
    {
      "id": "story-1801-hals",
      "yearLabel": "1730–\n1850",
      "year": 1801,
      "title": "Skogvaktarhuset i Hals & gården Øster Kjeldgaard",
      "text": "I Danmarks öppna folkräkningar (1787–1850) kliver morfar Alfreds nordjylländska 1700-talsrötter fram i klara originalscans! På gården Øster Kjeldgaard i Kettrup bodde redan 1787 gårdmannen Jeppe Iversen (f. ca 1730) och Inger Nielsdatter (f. ca 1740) — ursprunget till både släktnamnet Kjeldgaard och namnet Jeppe på morfars raka fädernelinje. Samtidigt bodde skogvaktaren Espen Pedersen (f. ca 1759) med hustrun Kiersten och fem söner i Syndre Skovhuus (Södra Skogshuset) i Hals — och på 1850 års folkräkningsblad från Fjerritslev syns tre hela generationer samlade på samma gård!",
      "peopleIds": [
        "jeppe-iversen-kettrup",
        "maren-jeppesdatter-kettrup",
        "niels-christian-larsen",
        "jeppe-larsen-nielsen",
        "espen-pedersen-hals",
        "anders-espensen-hals"
      ],
      "placeId": "hals",
      "branch": "mf",
      "artifactId": "art-dk-ft1801-hals",
      "icon": "document"
    },
    {
      "id": "story-1839",
      "yearLabel": "1687–1839",
      "year": 1839,
      "certainty": "probable",
      "certaintyLabel": "SSHY verifierad · 1900 återstår",
      "title": "Rosendal, Purunpää & gåtan på Vänoxa",
      "text": "I originalkyrkböckerna på SSHY avslöjas hur pigan Hedda Stina Höglund (f. 9 sep 1812 i Purunpää, Dragsfjärd — dotter till Johan Ersson från Rosendal f. 1783 och Maria Eriksdotter från Stusnäs f. 1790 — vars släktgårdar Rosendal Mellangård och Stusnäs Västergård kunnat följas ända ner till 1687 och 1700) födde dottern Eva utom äktenskapet på ön Vänoxa i Hitis den 17 juli 1839. Två år senare gifte hon sig i Västanfjärd med sjömannen Gustaf Adolf Laxell — men eftersom Eva bokfördes som 'oäkta/Notha' i sexton år efter vigseln har Laxell avförts som obevisad far (och Ullner-spåret bakom honom utelämnats). Sista steget för att låsa hela kedjan är Väinis dopnotis 5 september 1900 i Västanfjärd.",
      "peopleIds": [
        "hedvig-christina-hoglund",
        "eva-laxell",
        "johan-ersson-rosendal",
        "maria-eriksdotter-stusnas"
      ],
      "artifactId": "art-eva-dop-1839",
      "icon": "book",
      "branch": "mm"
    },
    {
      "id": "story-1866",
      "yearLabel": "1866",
      "year": 1866,
      "title": "Edvin Tobiasson döps i Krokstad — och tar soldatnamnet Sandblom",
      "text": "Den 2 maj 1866 föddes Edvin Tobiasson på Hoffoss i Krokstad (döpt 10 maj, C/7 s. 71 nr 40), son till torparen Tobias Andersson och Maria (Maja) Nilsdotter. På exakt samma uppslag i 1866 års kyrkbok står både familjen på Åseröd (nr 38) och Edvins blivande svärfar Carl Nilsson på Bodilsröd (nr 43) — som dessutom var hans egen morbror! På 1880-talet blev Edvin indelt soldat på Krokstads Sörgården under namnet Sandblom.",
      "peopleIds": [
        "edvin-tobiasson-sandblom",
        "tobias-andersson-krokstad",
        "maja-nilsdotter-krokstad",
        "augusta-carlsdotter-sandblom",
        "carl-nilsson-krokstad"
      ],
      "placeId": "krokstad",
      "branch": "ff",
      "artifactId": "art-edvin-dop-1866",
      "icon": "document"
    },
    {
      "id": "story-1867",
      "yearLabel": "1865–\n1877",
      "year": 1867,
      "title": "Den enda som överlevde",
      "text": "När sjuåriga Anna Gustava Samuelsdotter mister sin mor 1867 har både hennes föräldrar, hennes äldre syster Anna Helena och hennes yngre bror Herman gått bort. Tio år senare gifter hon sig med den 27-årige Johan Nilsson i Tolleby. De får sju barn — och Johan lever ända till två dagar före sin 98-årsdag 1948.",
      "peopleIds": [
        "anna-gustava-samuelsdotter",
        "johan-nilsson",
        "anders-samuel-gabrielsson",
        "malena-hansdotter"
      ],
      "artifactId": "art-stenkyrka",
      "icon": "rings"
    },
    {
      "id": "story-1918",
      "yearLabel": "1918",
      "year": 1918,
      "title": "Vapenstilleståndsdagen i Hedley, Kanada",
      "text": "Långt bortom Åbolands skärgård, i gruvstaden Hedley i British Columbia, avlider Samuel Henrikssons son Henrik Julius Henriksson (f. 1888 på Galtarby Norrgård) den 11 november 1918 — samma dag som första världskriget slutar, mitt under spanska sjukan.",
      "peopleIds": [
        "samuel-henriksson",
        "gustaf-edvin-henriksson"
      ],
      "artifactId": "art-hedley-bc",
      "icon": "compass"
    },
    {
      "id": "story-1936",
      "yearLabel": "1920–\n1941",
      "year": 1936,
      "title": "Sexton barn i Västanfjärd",
      "text": "På Kimitoön i Åbolands skärgård föder Väini Juliana och småbrukaren Gustaf Edvin Henriksson sexton barn under tjugo år, däribland två tvillingpar. Som nummer tolv i skaran föds Eira Viola den 29 december 1936.",
      "peopleIds": [
        "gustaf-edvin-henriksson",
        "vaini-juliana-holmstrom",
        "eira-viola-henriksson"
      ],
      "artifactId": "art-vastanfjard-kyrka",
      "icon": "book"
    },
    {
      "id": "story-1942",
      "yearLabel": "1942",
      "year": 1942,
      "title": "Tjur-olyckan i Bö & pärmens arv",
      "text": "Den 9 oktober 1942 omkommer sjömannen, bonden och kommunalmannen Niklas Albin Johansson på sin gård i Bö efter att ha stångats av en tjur. Den maskinskrivna släktpärmen som utgick från honom skulle åttio år senare öppna dörren till 700 års familjehistoria.",
      "peopleIds": [
        "niklas-albin-johansson",
        "axel-ivar-johansson",
        "gustav-johansson"
      ],
      "artifactId": "art-tjorn-bondgard",
      "icon": "book"
    },
    {
      "id": "story-1976",
      "yearLabel": "1976",
      "year": 1976,
      "title": "Svenska medborgare samma vårdag i Surte",
      "text": "Den 13 maj 1976 skriver Länsstyrelsen i Älvsborgs län under beslutet som ger både danske Alfred Nielsen från Ørum och finlandssvenska Eira Viola Henriksson från Västanfjärd svenskt medborgarskap — hemma i Surte.",
      "peopleIds": [
        "alfred-nielsen",
        "eira-viola-henriksson",
        "mor-nielsen"
      ],
      "artifactId": "art-surte-flygfoto",
      "icon": "rings"
    }
  ],
  "chapters": [
    {
      "id": "ch-1",
      "branch": "fm",
      "eyebrow": "Kapitel 1 · 1300–1530",
      "title": "Gäddkäkarna i Finnveden & dansk uradel",
      "paragraphs": [
        {
          "text": "När man följer ett svenskt släktträd bakåt möter man förr eller senare 1600-talets kyrkboksvägg. Men genom tre ingifta adelsgrenar på farmors sida bryter din släkt rakt igenom 1500-talet — hela vägen ner till det tidiga 1300-talets Småland och Sönderjylland.",
          "footnote": "Samtliga led nedan är verifierade mot Äldre svenska frälsesläkter, Svenska adelns ättartavlor (supplement 2008) och Danmarks Adels Aarbog."
        },
        {
          "text": "Den äldsta säkra förfadern på den svenska sidan med ett exakt årtal i bevarade medeltidsbrev är [[nils-krumme|Nils Krumme]], belagd i Finnveden i Småland 1362–1414. Genom hans hustru [[gunhild-svensdotter|Gunhild Svensdotters]] patronymikon känner forskningen dessutom namnet på hennes far, [[sven-bak-da|Sven Bäk den äldre]] från tidigt 1300-tal (utan eget bevarat brev). Ätten Krumme bar ett oförglömligt heraldiskt vapen: två tandade gäddkäkar — och ordet krumme betydde i gammal småländsk dialekt både \"krokig\" och \"högmodig\".",
          "footnote": "Nils Krumme (1362) är den tidigaste exakt daterade personen i trädet; svärfadern Sven Bäk d.ä. är känd indirekt via Äldre svenska frälsesläkter."
        },
        {
          "text": "Deras sonsons son, [[bjorn-nilsson-krumme|Björn Nilsson (Krumme)]], verkade som häradshövding i Östergötland och var fogde i Stockholm 1491–1493. Samtidigt i Danmark satt en annan gren av dina förfäder mitt i rikets maktcentrum: riddaren [[henrik-daa|Henrik Daa]] (nämnd 1388), riksrådet [[claus-daa|Claus Daa till Ravnstrup]], den kvinnliga länsherren [[karen-nielsdatter-grubbe|Karen Nielsdatter Grubbe]] på Snedinge 1511 samt rentemestern [[joachim-beck|Joachim Beck]] och [[anne-ravensberg|Anne Ravensberg]]."
        }
      ],
      "artifactId": "art-krumme-1362",
      "artifactCaption": "Ätten Krummes snidade begravningsvapen i Gladhammars kyrka — din äldsta väl belagda svenska adelslinje (1362–1414)."
    },
    {
      "id": "ch-1b",
      "branch": "fm",
      "title": "Valdemar Sejr, Skjalm Hvide & vikingakungarna i Jelling",
      "artifactId": "art-valdemar-sofia-1157",
      "artifactCaption": "Samtida silverbrakteat från 1157 (Nationalmuseet) präglad vid Valdemar I den stores och drottning Sofia av Minsks bröllop — två av dina direkta anor i generation 27.",
      "paragraphs": [
        {
          "text": "När man följer adelslinjerna bakom [[kerstin-larsdotter-dufva|Kerstin Larsdotter Dufva]] öppnar sig både svensk medeltidsadel och det danska kungahuset. På Kerstins fäderne — väl belagt i Elgenstiernas ättartavlor och hos Tjörns släktforskare — leder [[hakan-larsson-dufva|Håkan Larsson Dufva]], [[brita-svensdotter-stalhandske|Brita Svensdotter (Stålhandske)]], [[bengt-pedersson-svenske|Bengt Pedersson Svenske]] (dömd till döden 1567 men levde i 30 år till!) och [[torsten-brunsson-forstena|Torsten Brunsson]] till [[sven-brynjulfsson-forstena|Forstenasläkten (nr 2)]], [[lindorm-jonsson|Lindorm Jönsson]] (1377–1415), [[jons-abjornsson|Jöns Abjörnsson]] (trolig anförlust med Krummegrenen till [[gisle-i-vallersten|Gisle i Vällersten]] år 1310) samt [[harald-lake-malma|Harald Lake till Malma]] år 1389."
        },
        {
          "text": "På Kerstins möderne går den väl underbyggda huvudvägen (~97 %, egen bedömning) till det danska kungahuset via [[else-jorgensdatter-daa|Else Daa]], [[jorgen-eriksen-daa|Jørgen Daa]] (gift med [[kirsten-joachimsdatter-beck|Kirsten Beck]]), [[inger-torbensdatter-present|Inger Present]] och hennes far [[torben-nielsen-present|Torben Nielsen Present]] (domen 18 aug 1537). Genom gåvobrevet i Malmö den 27 mars 1471 (Lunds ärkestifts urkundsbok 4:152) knyts Torbens far [[niels-jensen-present|Niels Jensen Present]] direkt till syskonen Bille — via hustrun [[inger-eriksdatter-bille|Inger Eriksdatter Bille]] → [[erik-bentsen-bille|Erik Bille]] → [[inger-torbensdatter-galen|Inger Galen]] → [[kirstine-eriksdatter-skarsholm|Kirstine Skarsholm]] (arvskiftet 1401) → [[erik-barnumsen-skarsholm|Erik Barnumsen]] (brev 1407) → [[barnum-eriksen-skarsholm|Barnum Eriksen]] → [[erik-knudsen-skarsholm|hertig Erik Knudsen]] (påven Johannes XXII:s brev 2 juni 1329!) → [[hertig-knud-valdemarsen|hertig Knud]] → kung [[valdemar-ii-sejr|Valdemar II Sejr]]!"
        },
        {
          "text": "Bakom Valdemar II Sejr löper den historiskt välkända danska kungalängden rakt in i vikingatiden: [[valdemar-i-danmark|Valdemar I den store]] (som tillsammans med [[sofia-av-minsk|Sofia av Minsk]] och sonen vilar i S:t Bendts Kirke i Ringsted), hans helgonförklarade far [[knud-lavard|Knud Lavard]] (mördad i Haraldsted skog 1131), [[erik-ejegod|Erik Ejegod]], [[sven-estridsen|Sven Estridsen]], [[estrid-svensdotter|Estrid Svensdotter]], [[sven-tveskagg|Sven Tveskägg]] (som ca 995 slog Nordens äldsta kungamynt med inskriften ZVEN REX AD DENER), [[harald-blatand|Harald Blåtand]] och [[gorm-den-gamle|Gorm den gamle]] (d. ca 958) vid Jellingstenarna."
        },
        {
          "text": "Via Inger Galens far [[torben-pedersen-galen|Torben Pedersen Galen]] öppnar sig samtidigt en andra stor dansk medeltidslinje (~90 %): via [[peder-torbernsen-galen|Peder Torbernsen]], [[torbern-jonsen-galen|Torbern Jonsen]], kungliga rådet och gældkern [[jon-jonsen-litle|Jon Jonsen Litle]] (d. 1307), [[cecilie-ebbesdatter-hvide|Cecilie Ebbesdatter]], [[ebbe-sunesen-hvide|Ebbe Sunesen]] (som stupade den 31 januari 1208 i slaget vid Lena i Västergötland!), [[sune-ebbesen-hvide|Sune Ebbesen]] och [[ebbe-skjalmsen-hvide|Ebbe Skjalmsen]] upp till [[skjalm-hvide|Skjalm Hvide]] (d. ca 1113) — Knud Lavards fosterfar och stamfar för Danmarks mäktigaste stormannasläkt (ärkebiskop Absalon tillhörde en sidogren)."
        }
      ],
      "eyebrow": "Kapitel 2 · 950–1550"
    },
    {
      "id": "ch-1c",
      "branch": "fm",
      "title": "Hastings 1066, Kiev, Polen & kejsarhovets Bysans",
      "artifactId": "art-otto-ii-theophanu",
      "artifactCaption": "Samtida bysantinsk elfenbensrelief (982–983, Musée de Cluny): Kristus kröner dina förfäder kejsar Otto II och kejsarinnan Theophanu av Bysans.",
      "paragraphs": [
        {
          "text": "Genom två kungabröllop på 1100-talet breder släktträdet bakom [[valdemar-i-danmark|Valdemar I den store]] och [[valdemar-ii-sejr|Valdemar II Sejr]] ut sig över hela Europa (bedömt till ca 90–95 % i litteratur och uppslagsverk). Via Valdemar den stores mor [[ingeborg-av-kiev|Ingeborg av Kiev]] och hennes far [[mstislav-i-av-kiev|Mstislav I av Kiev]] går tre berömda grenar åt skilda väderstreck: till Sveriges medeltidskungar [[inge-den-aldre|Inge den äldre]], [[olof-skotkonung|Olof Skötkonung]] (Sigtunamynten ca 995) och [[erik-segersall|Erik Segersäll]] via [[kristina-ingesdotter|Kristina Ingesdotter]] och [[ingegerd-olofsdotter|Ingegerd Olofsdotter]]; samt till Englands siste anglosaxiske kung [[harald-godwinson|Harald Godwinson]], som stupade vid slaget vid Hastings den 14 oktober 1066 och vars dotter [[gytha-av-wessex|Gytha av Wessex]] flydde till Norden och (enligt Saxo och nordiska källor) giftes bort med storfursten [[vladimir-monomach|Vladimir Monomach]]!"
        },
        {
          "text": "På fädernet löper Kievrikets furstehus vidare genom [[vsevolod-i-av-kiev|Vsevolod I]], [[jaroslav-den-vise|Jaroslav den vise]] (vars 1000-talsfresk med familjen ännu finns i Sofiakatedralen i Kiev) och [[vladimir-den-store|Vladimir den store]] (som kristnade Kievriket 988) ända till [[svjatoslav-i-kiev|Svjatoslav I]], [[igor-av-kiev|Igor]] och [[olga-av-kiev|Heliga Olga av Kiev]] (d. 969) — en av 900-talets mest omskrivna regenter i Östeuropa."
        },
        {
          "text": "Via Valdemar den stores hustru [[sofia-av-minsk|Sofia av Minsk]] och hennes mor [[richeza-av-polen-drottning|drottning Richeza av Polen]] (som också varit drottning av Sverige) öppnar sig tre stora centraleuropeiska dynastier: 1) Polens första kungaätt Piast via [[boleslaw-iii-polen|Bolesław III]], [[wladyslaw-i-herman|Władysław I Herman]], [[kasimir-i-polen|Kasimir I]], [[mieszko-ii-polen|Mieszko II]] och [[boleslaw-i-polen|Bolesław I den tappre]] (Polens förste krönte kung 1025) till [[mieszko-i-polen|Mieszko I]]; 2) Böhmen via [[dobrawa-av-bohmen|Dobrawa]] (Polens kristnande 966), [[boleslav-i-bohmen|Boleslav I]] och [[vratislav-i-bohmen|Vratislav I]] till [[borivoj-i-bohmen|Bořivoj I]] och Tjeckiens skyddshelgon [[heliga-ludmila|Heliga Ludmila]] (d. 921); samt 3) Det tysk-romerska kejsarhuset och Bysans via [[richeza-av-lothringen|Richeza av Lothringen]] → [[matilda-av-tyskland|Matilda]] → [[kejsar-otto-ii|kejsar Otto II]] & [[theophanu-av-bysans|kejsarinnan Theophanu av Bysans]] (bevarat purpurfärgat vigselbrev från Rom 972!) → [[kejsar-otto-i|kejsar Otto I den store]] & [[adelheid-av-burgund|Adelheid av Burgund]] → [[henrik-fagelfangaren|kung Henrik I Fågelfängaren]] & [[heliga-matilda|Heliga Matilda]]."
        },
        {
          "text": "Slutligen leder en trolig linje från [[boleslaw-iii-polen|Bolesław III]] via [[judit-av-bohmen|Judit av Böhmen]] → [[vratislav-ii-bohmen|Vratislav II]] → [[judit-av-schweinfurt|Judit av Schweinfurt]] → [[gerberga-av-gleiberg|Gerberga]] → [[heribert-av-kinziggau|greve Heribert i Kinziggau]] → [[nn-av-vermandois|N.N. av Vermandois]] (Flodoards annaler 946) → [[heribert-i-vermandois|Heribert I av Vermandois]] → [[pippin-av-vermandois|Pippin]] → [[bernhard-av-italien|Bernhard av Italien]] → [[pippin-av-italien|Pippin av Italien]] hela vägen upp till [[karl-den-store|Kejsar Karl den store]] (d. 814, gen 40). Eftersom de två mellanleden kring Gerberga och Heribert är omstridda bland historiker märks Gen 34–40 strängt som troliga."
        }
      ],
      "eyebrow": "Kapitel 3 · 800–1157"
    },
    {
      "id": "ch-2",
      "branch": "fm",
      "eyebrow": "Kapitel 4 · Tjörn & Bohuslän · 1529–1638",
      "title": "Amiralen på Olsnäs och borgen med tjugo silverflöjlar",
      "paragraphs": [
        {
          "text": "I Halland nämns år 1532 en man vid namn [[knud-jensen-jude|\"Knut Iøde, her Holgers fogitt\"]]. Han fick Arlösa i förläning 1536, blev landsdomare i södra Halland och gifte sig med [[anne-pedersdotter|Anne Pedersdotter]], dotterdotter till stockholmsfogden Björn Krumme. Det var deras son [[peder-knutsson-maneskold|Peder Knutsson]] — född omkring 1529 — som skapade släktnamnet Månesköld."
        },
        {
          "text": "Peder var en av sin tids mest färgstarka maktspelare i Danmark-Norge: kunglig kammarherre, amiral i danska flottan 1565, kommendant på Bohus slott 1592, lagman i Viken och Oslo samt förlänad hela Finnmarken med Vardø slott. Han kontrollerade omkring 163 gårdar och lät 1594 uppföra sätesgården Olsnäs på Tjörn — enligt sägnen en borg med slottsspiror och tjugo silverflöjlar. Ett oljeporträtt av honom från 1606 hänger än idag i S:ta Marie kapell på Kållandsö.",
          "footnote": "Arkiven avslöjar också hans mörkare och mer temperamentsfulla sidor: 1569 utfärdades order om fängslande efter ett dråp på en präst, och 1574 låg han i öppen arvstvist med svågern Anders Green, Norges rikskansler."
        },
        {
          "text": "Genom Peders första hustru [[bodil-lauritsdotter-green|Bodil Lauritsdotter Green]] från Sundsby säteri kopplas släkten direkt till Margareta Huitfeldt (grundare av Hvitfeldtska gymnasiet). Bland deras åtta barn fanns både fästningskommendanten Olav i Nordnorge och upprorsmakaren Isak Månesköld, som miste sina gods 1624 för svensksympatier och rymde från Dragsholms fästning 1630."
        },
        {
          "text": "Sonen [[knut-pedersson-maneskold|Knut Pedersson Månesköld]] (f. ca 1580) studerade juridik i Sorø och gifte sig i andra giftet med [[kerstin-larsdotter-dufva|Kerstin Larsdotter Dufva]] — dotter till den stridslystne häradshövdingen [[lars-hakansson-dufva|Lars Håkansson Dufva]] och danska flyktingen [[else-jorgensdatter-daa|Else Jörgensdatter Daa]]. Men tiderna hårdnade: den 30 januari 1633 tvingades Knut pantsätta gården Sunna för 166 danska silverdaler.",
          "footnote": "Att Kerstin var en Dufva och inte \"Due\" gjordes mycket troligt år 2003 av Sture Svengren genom Faurås härads dombok från 19 juni 1647."
        }
      ],
      "artifactId": "art-bohus-1713",
      "artifactCaption": "Bohus fästning och Kungälv i kopparstick 1713 (Suecia Antiqua et Hodierna) — där Peder Knutsson var kommendant 1592.",
      "mapIllustration": "tjorn",
      "mapCaption": "Måneskölds och Greens kärnbygd på Tjörn — från Sundsby och Olsnäs till Sunna, Stenkyrka och Tolleby."
    },
    {
      "id": "ch-3",
      "branch": "fm",
      "eyebrow": "Kapitel 5 · Olsnäs & Sunna · 1637–1867",
      "title": "Börta Greens strid på tinget & 130 års väntan",
      "paragraphs": [
        {
          "text": "När Knut Pedersson dog i slutet av 1630-talet gifte Kerstin om sig med Peder Krabbe, som misskötte förmynderskapet så illa att de unga sönerna Peder och [[jorgen-knutsson-maneskold|Jörgen Knutsson Månesköld]] flydde till släktingar i Norge. Medan släktpärmen senare skönmålade Jörgen som en kraftfull godsägare berättar Orusts och Tjörns dombok i december 1680 en helt annan och långt mer rörande historia: Jörgen var \"ofullkomlig och omyndig och ej man att stå något före\". Det var hans hustru [[borta-olofsdotter-green|Börta Olofsdotter Green]] som klev fram på tinget och räddade gårdarna."
        },
        {
          "text": "Över fyra generationer övergick den forna högadeln till knapadel och storbönder på Tjörn — via [[knut-jorgensson-maneskold|Knut Jörgensson]] och [[olof-knutsson-maneskold|Olof Knutsson Månesköld]] fram till [[rutger-olsson|Rutger Olsson]] (1749–1811). Rutger blev den förste i släkten som äntligen kunde bosätta sig på Sunna Östergård igen, sedan gården lösts tillbaka efter 130 års utpantning."
        },
        {
          "text": "Hundra år senare höll hela linjen på att slockna. [[anders-samuel-gabrielsson|Anders Samuel Gabrielsson]] och [[malena-hansdotter|Malena Hansdotter]] förlorade två av sina tre barn som spädbarn och dog själva unga 1865 och 1867. Bara sjuåriga [[anna-gustava-samuelsdotter|Anna Gustava]] överlevde. Vid sjutton års ålder gifte hon sig med [[johan-nilsson|Johan Nilsson]] från Tyfta — och tillsammans fick de sju friska barn i Tolleby."
        }
      ],
      "artifactId": "art-dombok-1680",
      "artifactCaption": "Utdrag och källkritisk kommentar kring Orusts och Tjörns dombok i december 1680."
    },
    {
      "id": "ch-4",
      "branch": "fm",
      "eyebrow": "Kapitel 6 · Tolleby, Bö & Hedekas · 1880–1948",
      "title": "Släktpärmen från Tolleby",
      "paragraphs": [
        {
          "text": "I syskonskaran på sju barn i Tolleby växte din farmors farfar [[axel-ivar-johansson|Axel Ivar Johansson]] (f. 1882) upp sida vid sida med sin äldre bror [[niklas-albin-johansson|Niklas Albin Johansson]] (1880–1942). Niklas Albin seglade som ung sjöman, läste vid Billströmska folkhögskolan, köpte gård i Bö 1919 och blev en centralgestalt i kommunalfullmäktige och kyrkoråd innan han tragiskt förolyckades 1942 efter att ha blivit stångad av en tjur."
        },
        {
          "text": "I september 1915 vigdes [[axel-ivar-johansson|Axel Ivar Johansson]] i Valla med [[anna-tolleby|Anna Matilda Ottilia Olausson Roy]] (f. 1 september 1886 i Masthugget i Göteborg), vars länge okända härkomst nyligen kunde lösas helt i kyrkböckerna! Hon var dotter till målaren [[karl-olausson-roy|Karl Olausson Roy]] (f. 1863 på Efja i Valla) och [[josefina-matilda-svensdotter|Josefina Matilda Svensdotter]] (f. 1854 i Skepplanda), och bodde 1910 som fosterdotter hos sin faster på farfars gård Efja. Genom Vallas husförhörslängder och födelseböcker sträcker sig hennes bohuslänska anor via [[olaus-johansson-efja|Olaus Johansson]] (1835), [[britta-maria-jonasdotter-efja|Britta Maria Jonasdotter]] (1830) och torparen [[johannes-johansson-mellby|Johannes Johansson]] (1798) ner till 1700-talets båtsman [[johan-svanberg|Johan Svanberg]] på Munkerholm och Svanviks mark!",
          "footnote": "Primärkällor (Riksarkivet): SCB Stenkyrka 1927 nr 11 (Gustavs födelse, bild A0032423_00177), SCB Valla vigda 1915 nr 4 (A0031172_00097), SCB Göteborgs Masthugg 1886 nr 432 (A0036366_00462), samt Valla kyrkoarkiv C/3, C/4, C/5 och A I/29–33."
        },
        {
          "text": "Det var den maskinskrivna släktpärmen som utgick från Niklas Albin som bevarade minnet av de gamla släktleden på Tjörn — ner till Axel Ivars och Annas son [[gustav-johansson|Gustav Johansson]] (1927–2016, din farmors far på Brattöns gård i Hedekas), hans dotter [[farmor|farmor (f. Johansson)]] och vidare till [[far|far]] och [[utgangsperson|utgångspersonen]]."
        }
      ],
      "artifactId": "art-slaktparmen",
      "artifactCaption": "Återskapad översikt av Niklas Albin Johanssons maskinskrivna släktpärm — startpunkten som höll Tjörn-minnet levande."
    },
    {
      "id": "ch-4a",
      "branch": "fm",
      "title": "Målardottern från Masthugget & båtsman Svanberg",
      "artifactId": "art-masthugget",
      "artifactCaption": "Masthugget i Göteborg — där farmors farmor Anna Matilda Ottilia Olausson Roy föddes den 1 september 1886 som dotter till målaren Karl Olausson Roy.",
      "paragraphs": [
        {
          "text": "Under många år var farmors far [[gustav-johansson|Gustav Johanssons]] (1927–2016) mamma på Tolleby mellangård bara ett otydligt namn i släktpärmen — i en första läsning av 1927 års födelsebok såg efternamnet till och med ut som 'Clausson'. Men när vigselboken för Valla församling i september 1915 (SCB, bild A0031172_00097) och folkräkningarna 1900–1930 lades bredvid varandra klarnade en helt ny, orörd gren av släkten: [[anna-tolleby|Anna Matilda Ottilia Olausson Roy]], född den 1 september 1886 i Göteborgs Masthugg (SCB nr 432, bild A0036366_00462)!"
        },
        {
          "text": "År 1900 bodde fjortonåriga Anna hemma i Masthugget med sina fem syskon, modern [[josefina-matilda-svensdotter|Josefina Matilda Svensdotter]] (f. 1854 i Skepplanda) och fadern — målaren [[karl-olausson-roy|Karl Olausson Roy]] (f. 10 juni 1863 på gården Efja/Ävja i Valla på Tjörn, d. troligen 1928). Tio år senare, i 1910 års folkräkning, hade Anna flyttat tillbaka till faderns hemö och stod som fosterdotter på Efja hos sin faster Ingegärd Kristina — och fem år senare gifte hon sig i Valla kyrka med hemmansägaren [[axel-ivar-johansson|Axel Ivar Johansson]] på Tolleby mellangård, där de 1930 bodde med sex barn."
        },
        {
          "text": "Genom Riksarkivets skannade originalböcker för Valla kyrkoarkiv (SE/GLA/13608) kunde Annas fäderne följas fyra generationer rakt ner i 1700-talets Tjörn: från Karls föräldrar på Efja — hemmansägaren [[olaus-johansson-efja|Olaus Johansson]] (f. 9 nov 1835 på Mellby mark) och [[britta-maria-jonasdotter-efja|Britta Maria Jonasdotter]] (f. 11 jan 1830 i Övre Bråland) — till torparen [[johannes-johansson-mellby|Johannes Johansson]] (f. 30 nov 1798 på Munkerholm) & [[britta-olsdotter-mellby|Britta (Börta) Olsdotter]] (f. 7 dec 1794 på Ödegärdet) samt åbon [[jonas-mattsson-braland|Jonas Mattsson]] (1801–1848) & [[christina-andersdotter-braland|Christina Andersdotter]] (troligen f. 29 dec 1807 i Lind). Längst bak i 1700-talet dök dessutom ett färgstarkt yrke upp i dopboken: Johannes far [[johan-svanberg|Johan Svanberg]] (gift med [[cecilia-torbjornsdotter|Cecilia Torbjörnsdotter]]) var indelt båtsman i flottan på Munkerholm och Svanviks mark!"
        }
      ],
      "eyebrow": "Kapitel 7 · Masthugget & Valla · 1798–1934"
    },
    {
      "id": "ch-4b",
      "branch": "ff",
      "eyebrow": "Kapitel 8 · Sanne, Rännelanda, Krokstad & Stockholm · ca 1650–2022",
      "title": "Från Stora Lersäter (1650) till soldatnamnet Sandblom",
      "artifactId": "art-edvin-dop-1866",
      "artifactCaption": "Originalscan ur Krokstads födelsebok 1866 (Riksarkivet, C/7 s. 71): rad nr 40 visar Edvin Tobiasson (f. 2 maj) på Hoffoss — på samma sida står även hans anfamiljer på Åseröd (nr 38) och Bodilsröd (nr 43)!",
      "paragraphs": [
        {
          "text": "Genom Riksarkivets skannade originalkyrkböcker för Krokstad (SE/GLA/13290), folkräkningarna 1880–1930 och kyrkboksavskrifter i Släktdata har farfars bohuslänska släktgren nu kunnat spåras hela vägen tillbaka till omkring 1650 (generation 12) — då Bohuslän fortfarande var norskt-danskt före freden i Roskilde 1658! På Stora Lersäter i grannsocknen Sanne levde [[gode-jonsson-lersater|Göde Jonsson]] (ca 1650–1740, död vid 90 års ålder) och [[karin-jonsdotter-lersater|Karin Jonsdotter]] (ca 1665–1719). Deras dotter [[ingeborg-godesdotter-sanne|Ingeborg Gödesdotter]] (1701–1766) vigdes 1722 med [[sven-rasmusson-rannelanda|Sven Rasmusson]] från Härö i Rännelanda (Dalsland), och deras son Rasmus (döpt 6 aug 1728 på Stora Lersäter, med syskonen Karin och Engelbrekt) är troligen identisk med rusthållaren [[rasmus-svensson-siman|Rasmus Svensson Fiman]] (även läst Siman, d. 16 jan 1785, 57 år) i Österbön i Krokstad."
        },
        {
          "text": "Rasmus och [[elin-andersdotter-osterbon|Elin Andersdotter]] fick åtta barn i Österbön (bl.a. Karin, Ingeborg och [[engelbrecht-rasmusson|Engelbrecht Rasmusson]], 1775–1812). Engelbrecht gifte sig näst sista dagen på 1700-talet (30 dec 1800) med [[catharina-jacobsdotter-krokstad|Catharina Jacobsdotter]] (1779–1839, troligen dotter till [[jakob-jakobsson-bonberg|Jakob Jakobsson Bönberg]] & [[anna-andersdotter-bergane|Anna Andersdotter]] på Bergane Hög). Deras dotter [[elin-engelbrechtsdotter|Elin Engelbrechtsdotter]] (1803–1837) blev ung änka på Ältnäs och födde där den 4 augusti 1833 sonen [[tobias-andersson-krokstad|Tobias Andersson]] (1833–1899)."
        },
        {
          "text": "Tobias Andersson blev torpare på Hoffoss i Krokstad och fick med sin första hustru [[maja-nilsdotter-krokstad|Maria (Maja) Nilsdotter]] (1827–1870) sonen [[edvin-tobiasson-sandblom|Edvin Tobiasson]] den 2 maj 1866. På 1880-talet tog Edvin värvning som indelt soldat på Krokstads Sörgården under soldatnamnet Sandblom — därifrån kommer släktnamnet! En spännande upptäckt i Krokstads kyrkböcker är att Edvin och hans hustru [[augusta-carlsdotter-sandblom|Augusta Carlsdotter]] (1872–1951, född på Bodilsröd) faktiskt var kusiner: Edvins mor Maria (1827) och Augustas far [[carl-nilsson-krokstad|Carl Nilsson]] (1819) var helsyskon, barn till [[nils-pehrsson-sanne|Nils Pehrsson]] (f. 12 aug 1793 på Ulkeröd i Sanne, son till [[per-hansson-ulkerod|Per Hansson]] & [[marta-nilsdotter-ulkerod|Marta Nilsdotter]]) och [[catharina-andersdotter-krokstad|Catharina Andersdotter]] på Krokstads Prästgård!"
        },
        {
          "text": "På farfars farmors sida gav direkt läsning av Krokstads originalfödelseböcker (C/7 1862 & 1866) även en viktig rättelse: [[anna-lisa-johannesdotter-krokstad|Anna Lisa Johannesdotter]] (f. 28 nov 1862 på Åseröd, gift 1890 med skogvaktaren [[anders-andersson-mo|Anders Andersson]] på Östra Fjället) var dotter till torparen [[johannes-eriksson-aserod|Johannes Eriksson]] (1822–1891, son till [[erik-johnsson-krokstad|Erik Johnsson]] & [[brita-larsdotter-krokstad|Brita Larsdotter]]) och [[anna-maria-johansdotter-aserod|Anna Maria Johansdotter]] (f. ca 1825) — inte Johannes Olofsson i Borgen som tidigare antagits. Deras dotter [[hulda-emilia-andersson|Hulda Emilia Andersson]] (1898–1980) gifte sig med Edvins son [[anders-ragnar-sandblom|Anders Ragnar Sandblom]] (1901–1991) på Röd Lilla, där farfars far [[herder-sandblom|Herder Natanael Sandblom]] (1925–1994, senare i Stockholm och gravsatt på Skogskyrkogården) föddes, far till farfar [[farfar-sandblom|Tommy Frank Morgan Sandblom]] (1949–2022) i Hedekas.",
          "footnote": "Led från 1862 till 1994 samt Krokstad C/3–C/8 är lästa direkt i Riksarkivets skannade originalböcker (bl.a. C/7 bildid=A0019121_00017 & A0019121_00040, C/8 A0019122_00022) och folkräkningarna 1880–1930. De djupare leden i Krokstad, Sanne och Rännelanda (1650–1839) bygger på Släktdatas kyrkboksavskrifter och står därför öppet märkta som 'troliga' tills skannade originalböcker och husförhörslängder kontrollerats."
        }
      ]
    },
    {
      "id": "ch-5",
      "branch": "mm",
      "eyebrow": "Kapitel 9 · Kimitoön & Åboland, Finland · 1540–1976",
      "title": "Över havet från Kimitoön: Tynglax (1540), Bolax & Västanfjärd",
      "paragraphs": [
        {
          "text": "På mormors sida sträcker sig dina finlandssvenska skärgårdsrötter ända ner till Gustav Vasas tid år 1540 — generation 19! Genom Finska Riksarkivets generalregister över bosättningen (SAY Kemiö 1540–1713) och 1686 års häradsrättsdombok kan släktgården Tynglax Västergård följas obrutet i över 320 år (själva faderskapen före ca 1620 är dock troliga snarare än direkt belagda): från [[gudmund-jonsson-tynglax|Gudmund Jönsson]] (i 1540 års jordebok) via [[thomas-gudmundsson-tynglax|Thomas Gudmundsson]] (1553–1574), [[knut-thomasson-tynglax|Knut Thomasson]] (1568–1582), [[henrik-knutsson-tynglax|Henrik Knutsson]] (1587–1618), [[lasse-henriksson-tynglax|Lasse Henriksson]] & [[walborg-thomasdotter-tynglax|Walborg Thomasdotter]] (1620–1639) och [[olof-larsson-tynglax|Olof Larsson]] (1656–1680) till [[erik-olofsson-tynglax|Erik Olofsson]] (d. 1715 under Stora ofreden), [[lars-eriksson-tynglax|Lars Eriksson]], [[henrik-larsson-tynglax|Henrik Larsson]] (1704–1775) och [[lisa-henriksdotter-tynglax|Lisa Henriksdotter]] (f. 1734). Ute på Bolax Västergård i Hitis ytterskärgård når linjen samtidigt ända ner till [[nils-henriksson-bolax|Nils Henriksson & Kirstin]] (1659–1679) och [[erik-mattsson-bolax|Erik Mattsson]]!",
          "footnote": "Leden på Tynglax från 1620 till 1860 är väl belagda genom domboken 1686 (s. 448), SAY (Kemiö 236–240) och SSHY:s originalkyrkböcker. De äldsta 1500-talsleden 1540–1582 (där Thomas Gudmundsson 1553–1574 och Knut Thomasson 1568–1582 överlappar med sex år i skattelängderna) saknar kyrkböcker och är därför märkta som troliga."
        },
        {
          "text": "Den 3 mars 1754 slöt dessutom historien en anmärkningsvärd cirkel i Kimito medeltida stenkyrka: [[johan-gabrielsson-kimito|Johan Gabrielsson]] från Öfver Ölmås vigdes med bonddottern [[lisa-andersdotter-kimito|Lisa Andersdotter]] från Galtarby Norrgård — exakt den gård i Västanfjärd som deras ättlingar i familjen Henriksson skulle bruka 150 år senare! På Stusnäs i Dragsfjärd gifte sig den 51-årige sjömannen och änklingen [[henrik-eriksson-stusnas|Henrik Eriksson]] (1792–1860) på skottdagen den 29 februari 1844 med den 26 år yngre bonddottern [[lovisa-danielsdotter|Lovisa Danielsdotter]] från Björkboda Nybondas — och blev far till [[samuel-henriksson|Samuel Henriksson]] när han var hela 61 år gammal! Samuel och [[andrietta-maria-johansdotter|Andrietta Maria Johansdotter]] (f. 1858 i Tynglax) slog sig ner på Galtarby Norrgård i Västanfjärd. Världen låg öppen men hård: deras son Henrik Julius (f. 1888) emigrerade ända till British Columbia i Kanada och avled på vapenstilleståndsdagen den 11 november 1918 i spanska sjukan."
        },
        {
          "text": "Direkt läsning i SSHY:s skannade 1700-talskyrkböcker för Dragsfjärd, Kimito och Västanfjärd har dessutom öppnat en oväntad brukshistoria på mormors sida: den 23 december 1743 föddes på det unga järnbruket i Björkboda [[lisa-johansdotter-nybondas|Elisabet (Lisa) Pettersdotter Brygge]] — dotter till hammarsmedsmästaren [[petter-johansson-brygge|Swen Petter Johansson Brygge]] (vars mor [[carin-larsdotter-brygge|Carin Larsdotter]], f. 1700, också bodde på bruket!) och [[stina-olofsdotter-brygge|Anna (Stina) Olofsdotter Stråhle]] (vigda midsommardagen 24 juni 1741) (med brukets byggmästare och smedsgesäller som faddrar!), som 1768 gifte in sig med bonden [[matts-johansson-frisk|Matts Johansson Frisk]] på Björkboda Nybondas. Samtidigt bekräftas föräldrarna på både Galtarby Nästgård ([[anders-ersson-galtarby|Anders Ersson]] f. 1713 & [[brita-andersdotter-galtarby|Brita Andersdotter]] f. 1711), Mågsholm (torparen [[hans-mattsson-magsholm|Hans Mattsson]] f. 1743 & [[maria-eriksdotter-magsholm|Maria Eriksdotter]] f. 1742) och Öfver Ölmos ([[eric-andersson-olmos|Eric Andersson]] & [[anna-mattsdotter-olmos|Anna Mattsdotter]])! Ännu mer oväntat möts två av mormors skärgårdslinjer på exakt samma ö och gård: [[anna-andersdotter-hitis|Anna Andersdotter]] (f. 12 maj 1809, dotter till [[anders-hindsson-venoxa|Anders Hindsson]] & [[anna-svensdotter-venoxa|Anna Svensdotter]]) föddes på Vänoxa Mellangård i Hitis — samma gård där [[eva-laxell|Eva Laxell]] skulle födas trettio år senare!"
        },
        {
          "text": "Sonen [[gustaf-edvin-henriksson|Gustaf Edvin Henriksson]] och [[vaini-juliana-holmstrom|Väini Juliana Holmström]] (1900–1969) gifte sig den 22 maj 1920 och fick mellan 1921 och 1941 sexton barn — inklusive två tvillingpar. Som barn nummer tolv föddes mormor [[eira-viola-henriksson|Eira Viola]] (1936–2026). Hennes äldre tvillingsyster Gertrud Elise (1923–2017, gift Leppänen) utvandrade senare till Toronto i Kanada, medan systern Gunvor Elisabeth (1927–1995) flyttade till Halland och vilar i Oskarström."
        },
        {
          "text": "Grävandet på Väinis morslinje (där kopplingen från Väini via [[julia-augusta-henriksdotter|Julia Augusta]] till [[henrik-johan-pusulin|Henrik Johan Pusulin]] och [[eva-laxell|Eva Stinasdotter / Laxell]] ännu väntar på bekräftelse i Västanfjärds födelsebok 1900) bjöd dessutom på ett klassiskt exempel på varför originalkyrkböcker är oumbärliga. Släktträd på nätet angav sjömannen [[gustaf-adolf-laxell|Gustaf Adolf Laxell]] (1809–1863) som Evas far — vilket skulle ha öppnat en ny gren in i präst- och länsmanssläkten Ullner. Men Hitis födelsebok 1839 visar att Eva föddes utom äktenskapet på ön Vänoxa utan angiven far, att modern [[hedvig-christina-hoglund|Hedda Stina Höglund]] gifte sig med Laxell först två år senare (1841), och att prästen behöll beteckningen 'oäkta/Notha' vid Evas namn i sexton år efter vigseln! I stället kunde Evas biologiska mor Hedda Stina (rättat födelseår 9 september 1812 i Purunpää, Dragsfjärd) följas fyra hela generationer längre bak i Dragsfjärds originalböcker: via [[johan-ersson-rosendal|Johan Ersson]] (f. 1783) och [[maria-eriksdotter-stusnas|Maria Eriksdotter]] (f. 1790) till bondesläkterna på Rosendal Mellangård ([[eric-johansson-rosendal|Eric Johansson]] f. 1700 & [[margeta-henricsdotter-rosendal|Margeta Henricsdotter]] f. 1708) och Stusnäs Västergård ([[eric-hindrichsson-stusnas|Eric Hindrichsson]] d. 1754 & [[carin-carlsdotter-stusnas|Carin Carlsdotter]] f. 10 april 1687)!",
          "footnote": "Originalkällor (SSHY): Hiittinen SVK 1807–1859 bild 53 (Eva f. 17/7 1839, oägta), Västanfjärd SVK 1820–1864 bild 83 (vigsel 15/4 1841) & RK 1837–1857, samt Dragsfjärd SVK 1783–1819 bild 156 (1812), bild 25 (1783) och bild 44 (1790). Hela grenen bakom Väini står som trolig/sekundärkälla tills hennes dop 5 sep 1900 i Västanfjärd kunnat läsas i original."
        }
      ],
      "artifactId": "art-dragsfjard-kyrka",
      "artifactCaption": "Dragsfjärds röda korskyrka i trä (1755) på Kimitoön — kyrksocken för fem generationer på mormors sida.",
      "mapIllustration": "nordic",
      "mapCaption": "Resan över havet: från Åbolands skärgård (Kimitoön & Hitis) till Surte."
    },
    {
      "id": "ch-5b",
      "branch": "mf",
      "eyebrow": "Kapitel 10 · Læsø & Nordjylland, Danmark · 1615–1976",
      "title": "1600-talsbönderna på Læsø, skogvaktaren i Hals & gården i Ørum",
      "paragraphs": [
        {
          "text": "Tvärs över Kattegatt har danska Rigsarkivet (Vesterøs unika kyrkbok från 1646!), Læsø Landfogedskifteprotokol (1725) och lokal Læsø-släktforskning fört morfar [[alfred-nielsen|Alfred Nielsens]] släkt ända ner till början av 1600-talet (ca 1610–1620) och generation 12 — den verkliga arkivaliska botten för vanliga bönder på ön! Genom bouppteckningen den 18 juni 1725 (fol. 53) beläggs Thuren-linjen hela vägen till [[poul-lauridsen-thuren|Poul Lauridsen Thuren]] (ca 1610–1657) och sonen [[laurids-poulsen-thuren|Laurids Poulsen (Thuren)]], far till [[else-lauridsdatter-laeso|Else Lauridsdatter (Thuren)]]. Hon vigdes 1694 i Vesterø Kirke med [[mads-lauritsen-dam|Mads Lauritsen Dam]] (1673–1735, son till [[laurits-madsen-dam-1634|Laurits Madsen Dam]] ca 1634–1692 & [[kirsten-bjornsdatter-bak|Kirsten Bjørnsdatter Dam Bæk]] ca 1637–1679, vigda 1659). Deras son [[laurits-madsen-dam|Laurits Madsen Dam]] (1695–1762) blev far till fiskaren [[lars-larsen-dam|Lars Larsen Dam]] (1728–1789).",
          "footnote": "Generation 5–10 (1673–1940) är direkt lästa i Rigsarkivet Arkivalieronline (Vesterø bsid=172035, Ørum bsid=173909/173910 & FT 1940) och Link-Lives. Generation 11–12 på Læsø (ca 1610–1668: Thuren, Dam/Bæk, Buch & Markor Joensen) bygger på det ordagranna arvskiftet i Læsø Landfogedskifteprotokol 18 juni 1725 (Viborg Bispearkiv C2, fol. 53, vendsysselshistorie.dk), publicerad Læsø-släktforskning (slaegtsbibliotek.dk) och kyrkboksavskrifter (swedenmark.dk)."
        },
        {
          "text": "Parallellt når svärdottern [[giertrud-hansdatter-laeso|Giertrud Margrete Hansdatters]] linje också ända ner till generation 12: via [[hans-svensson-laeso|Hans Svendsen Drage]] (1727–1767), [[svend-hansen-drage|Svend Hansen Drage]] & [[gjertrud-pedersdatter-buch|Gjertrud Pedersdatter Buch]] (1694–1754) samt [[peder-olufsen-buch|Peder Olufsen Buch]] & [[barbara-markorsdatter|Barbara Markorsdatter]] (1668–1753) hela vägen till [[markor-joensen-laeso|Markor Joensen]] och [[ingeborg-nielsdatter-laeso|Ingeborg Nielsdatter]], vigda den 7 januari 1666 i Vesterø Kirke! Via dottern [[barbara-larsdatter-laeso|Barbara Larsdatter]] (döpt 1778) knöts Læsø samman med skogvaktaren [[espen-pedersen-hals|Espen Pedersen]] i Hals vid Limfjorden (ca 1758–1826), husmannen [[soren-jorgensen-kinderup|Søren Jørgensen]] i Kinderup (f. ca 1743) samt nordjylländska bondesläkter i Fjerritslev (Kollerup), Lild vid Jammerbugten och Allerup i Hellevad."
        },
        {
          "text": "Den 1 maj 1923 vigdes i Ørum Kirke [[martin-nielsen|Martin Andersen Nielsen]] (f. 13 juli 1899 i Fjerritslev) och [[sine-nielsen|Sine Jørgensen]] (f. 11 december 1899 i Allerup — 'Sine' var alltså hennes riktiga dopnamn!). På husmansstället Sønderhede (matr. nr 19 c) i Ørum föddes morfar [[alfred-nielsen|Alfred Nielsen]] (1933–2018) den 6 januari 1933 som ett av sju syskon (övriga syskons namn utelämnas av integritetsskäl). Vägarna från Kimitoön och Nordjylland korsades i Sverige, i Surte — där både Alfred och Eira Viola blev svenska medborgare samma dag, den 13 maj 1976."
        },
        {
          "text": "Genom danska Rigsarkivets originalfolkräkningar 1787–1901 har även morfars fastlandsrötter på Nordjylland nu gått ända ner till ca 1730 med skarpa originalscans! På morfars raka fädernelinje i Kettrup (Vester Han Herred) föddes [[niels-christian-larsen|Niels Christian Larsen Kjeldgaard]] på själva juldagen den 25 december 1813 som son till fästebonden [[lars-christensen-kettrup|Lars Christensen]] (f. ca 1773) och [[maren-jeppesdatter-kettrup|Maren Jeppesdatter]] (f. ca 1780) — dotter till gårdmannen [[jeppe-iversen-kettrup|Jeppe Iversen]] (f. ca 1730) och [[inger-nielsdatter-kettrup|Inger Nielsdatter]] (döpt 6 nov 1740 i Kettrups originalkyrkbok som dotter till [[niels-jepsen-graver|Niels Jepsen Graver]] & [[maren-poulsdatter-kettrup|Maren Poulsdatter]], vigd 10 nov 1769) på gården Øster Kjeldgaard! Därifrån fick släktgrenen både gårdsnamnet Kjeldgaard och förnamnet på sonen [[jeppe-larsen-nielsen|Jeppe Larsen Nielsen]] (1847). När Niels Christian 1843 gifte sig med [[ane-jensdatter-kollerup|Ane Jensdatter]] i Fjerritslev tog de över hennes föräldrars ([[jens-christensen-kollerup|Jens Christensen]] & [[kirsten-nielsdatter-kollerup|Kirsten Nielsdatter]]) gård — och på originalbladet från FT 1850 syns alla tre generationerna samlade på samma sida! Samtidigt visar Rigsarkivet hur skogvaktaren [[espen-pedersen-hals|Espen Pedersen]] bodde på Syndre Skovhuus i Hals med fem söner (1801), hur svärdottern [[ingeborg-madsdatter-hals|Ingeborg Madsdatter]] (dotter till [[karen-larsdatter-hals|Karen Larsdatter]]) blev ung änka med fem barn före 1834, och hur [[marie-jensdatter-bronderslev|Marie Jensdatter]] (f. exakt 16 juni 1826 i Øster Brønderslev, dotter till [[jens-jacobsen-bronderslev|Jens Jacobsen]] & [[zidsel-marianne-hansdatter|Zidsel Marianne Hansdatter]]) knöt ihop Vendsyssel med [[lars-peter-jorgensen|Lars Peter Jørgensen]] i Allerup!"
        },
        {
          "text": "Även västerut i Thy och Vester Han herred — samt på Læsø — har Rigsarkivets 1700-talskyrkböcker nu stängt flera generationer: smeden [[jens-christian-sorensen|Jens Christian Sørensen]] har spårats till sin födelse i Hillerslev den 30 september 1814 som son till [[soren-christian-jensen-soe|Søren Christian Jensen Søe]] och [[kirsten-marie-larsdatter-hillerslev|Kirsten Marie Larsdatter]]; i Tømmerby avslöjades både [[mads-pedersen-frandsen|Mads Pedersen Langvads]] föräldrar ([[peder-madsen-langvad|Peder Madsen]] & [[elisabeth-madsdatter-langvad|Elisabeth Madsdatter]], dop 1791) och att [[mads-nielsen-kierup|Mads Nielsen]] & [[karen-jensdatter-kierup|Karen Jensdatter]] år 1781 gifte sig med särskild kunglig dispens ('kongl. allernaadigst Bevilling') som släktingar i tredje led; och på Læsø bevisades 1726 att [[anne-pedersdatter-laeso|Anne Peitersdatter Gaj]] var dotter till [[peder-pedersen-gaj|Peder Pedersen Gaj]] och [[karen-larsdatter-gaj|Karen Larsdatter]]. Därmed är samtliga sjuttio danska anor i trädet nu 100 % kyrkboks- eller folkräkningsbelagda!"
        }
      ],
      "artifactId": "art-vestero-laeso-kirke",
      "artifactCaption": "Vesterø Kirke på ön Læsø mitt i Kattegatt — där fyra generationer av morfars danska förfäder döptes och vigdes 1659–1778."
    },
    {
      "id": "ch-6",
      "branch": "shared",
      "eyebrow": "Kapitel 11 · Källkritik & forskning",
      "title": "Pärmens misstag, Birger Jarl-myten & olåsta spår",
      "paragraphs": [
        {
          "text": "En bra släktkrönika skiljer alltid på väl belagda källor och släkttradition. De allra första sidorna i den gamla släktpärmen bygger på Magda Måneskjölds bok Våra vikingaförfäder (1959), som förväxlade den dansk-norska ätten Månesköld med den svenska Bjälboättens Magnus Minnesköld (Birger Jarls far) och hävdade härstamning från både Heliga Birgitta och Harald Hårfager. Den kedjan saknar samtida belägg — men den riktiga, källbelagda historien ner till 1300-talets Småland och Danmark är minst lika dramatisk."
        }
      ],
      "showCritiqueCards": true
    }
  ],
  "sourceCorrections": [
    {
      "topic": "Birger Jarl / Magnus Minnesköld",
      "binder": "Påstår härstamning från Bjälboätten och Harald Hårfager",
      "reality": "Namnförväxling mellan Minnesköld och Månesköld (Magda Måneskjöld 1959). Saknar samtida belägg."
    },
    {
      "topic": "Birger Jarl via Karl Dansson & Torpa",
      "binder": "Senare hypotes om Bengt Arvidsson till Torpa (SDHK 10606) som sonson till Karl Dansson & Ingeborg Magnusdotter",
      "reality": "Avfärdat via Riksarkivets medeltidsbrev SDHK 7289 (arvskiftet 1358): ingen son Arvid nämns bland barnen, och Bengt Arvidssons föräldrar är okända."
    },
    {
      "topic": "Knut Pederssons födelseår",
      "binder": "Anges som 1550 i Arlöse",
      "reality": "Verkligt ca 1580 på Olsnäs (annars hade han varit 87 år när sonen Jörgen föddes)."
    },
    {
      "topic": "Kerstin Dufvas namn",
      "binder": "Kallas \"Kjerstin Jörgensdotter Due\"",
      "reality": "Kerstin Larsdotter Dufva (mycket troligt enligt Sture Svengren 2003 via referat av Faurås härads dombok 1647, samt Elgenstierna Dufva nr 183 tab. 3)."
    },
    {
      "topic": "Jörgen Knutsson Månesköld",
      "binder": "Skönmålas som driftig godsförvaltare",
      "reality": "Domboken 1680 uppger att han ej kunde företräda sig själv; hustrun Börta Green räddade gårdarna."
    },
    {
      "topic": "Birgittas dödsår",
      "binder": "Skrivmaskinsfel: \"1947\"",
      "reality": "1647 (begravd i Stala kyrka på Orust)."
    },
    {
      "topic": "Rutger Olssons födelseår",
      "binder": "Står 1756 på förstasidan",
      "reality": "1749 (1756 var hustrun Helena Persdotters födelseår; rätt angivet på detaljsidan)."
    },
    {
      "topic": "Niklas Albins födelsedatum",
      "binder": "12 september 1880 i barnlistan",
      "reality": "12 augusti 1880 i hans egen biografi."
    }
  ],
  "openLeads": [
    {
      "region": "Sverige · Sandblom (Sanne 1650 & Krokstad) & Hallstahammar",
      "title": "Originalkontroll i Sanne/Krokstad HFL, farfars mors släkt i Hallstahammar & Anna-Lisa Nyqvist",
      "detail": "Farfars Sandblom-linje når nu ända ner till ca 1650 (Gen 12: Göde Jonsson & Karin Jonsdotter på Stora Lersäter i Sanne → Ingeborg 1701 & Sven Rasmusson i Rännelanda → Rasmus Svensson Fiman 1728–1785 i Österbön) och avslöjade kusinäktenskapet mellan soldaten Edvin Sandblom (1866) och Augusta Carlsdotter (1872) samt rättade Anna Lisas far på Åseröd till Johannes Eriksson (1822–1891). Kvarvarande spår: originalkontroll i Krokstads husförhörslängder för Catharina Andersdotter, Johanna Andersdotter (1833), Anna Maria Johansdotter (ca 1825, Åseröd pag. 266) och Anders Andersson (1833, Mo), samt Elin Andersdotter i Österbön, farfars mors familj i Hallstahammar och Anna-Lisa Nyqvist."
    },
    {
      "region": "Finland · SSHY & Geni",
      "title": "Kyrkbokskontroll av Väini Holmströms Geni-kedja & August Wilhelm Holmströms föräldrar",
      "detail": "Väini Juliana Holmströms (1900–1969) dopnotis 5 september 1900 i Västanfjärd (SSHY öppna böcker slutar 1864) och kopplingen till Julia Augusta & Eva (1839) behöver ännu kontrolleras i originalkyrkbok. Evas egen födelse (17 jul 1839, oäkta) och hennes biologiska morslinje (Hedda Stina Höglund f. 9 sep 1812 → Johan Ersson 1783 & Maria Eriksdotter 1790 i Dragsfjärd) är däremot redan bekräftade i originalböckerna, medan Gustaf Adolf Laxell avförts som obevisad far (sannolik styvfar) och Ullner-spåret lämnats utanför. Även August Wilhelm Holmströms föräldrar återstår."
    },
    {
      "region": "Danmark · Arkivbotten nådd på Læsø (ca 1615)",
      "title": "Læsø nere vid 1610-talet (Gen 12) · Fastlandsspår i Hals, Kettrup & Tømmerby",
      "detail": "Morfar Alfreds danska linje har nu nått den arkivaliska botten på Læsø (Gen 12: Poul Lauridsen Thuren ca 1610–1657 via 1725 års skifteprotokoll; Laurits Madsen Dam ca 1634–1692 & Kirsten Bæk vigda 1659; Markor Joensen & Ingeborg Nielsdatter vigda 1666) — äldre än Vesterøs kyrkbok som börjar 1646! För att gå längre bak krävs Viborg Domkapitels tidiga jordeböcker före 1640 eller fastlandskyrkböcker för skogvaktaren Espen Pedersen i Hals och bönderna i Kettrup/Tømmerby."
    },
    {
      "region": "Medeltiden · Danmark & Norge",
      "title": "1200- och 1100-talets högadel",
      "detail": "Följ Daa, Grubbe och Ravensberg samt Green och Jernskjegg-Baden vidare bakåt i nordiska medeltidsdiplom."
    }
  ]
};
