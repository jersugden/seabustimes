// SeaBus schedule data — generated from TransLink GTFS static feed (do not hand-edit).
// Service period: 2026-06-08 .. 2026-09-06. Current as of 2026-06-11.
//
// Departure times are minutes since service-day midnight; values >= 1440 are
// after-midnight sailings (e.g. 1522 = 1:22 AM, 1582 = 2:22 AM).
// "toLonsdale" departs Waterfront Station; "toWaterfront" departs Lonsdale Quay.
//
// The active schedule for any date is the UNION of every service whose calendar
// includes that weekday (minus calendar-date removals) plus calendar-date
// additions. This is how holidays (Sunday service) and the FIFA World Cup 2026 /
// summer supplements are applied automatically. See getDepartures() in time.ts.

export type Direction = "toLonsdale" | "toWaterfront";

export interface ServiceCalendar {
  serviceId: string;
  start: string; // YYYYMMDD inclusive
  end: string;   // YYYYMMDD inclusive
  days: number[]; // [Sun,Mon,Tue,Wed,Thu,Fri,Sat] -> indexed by Date.getDay()
}

export interface CalendarException {
  serviceId: string;
  date: string;   // YYYYMMDD
  type: 1 | 2;    // 1 = service added, 2 = service removed
}

export const SERVICES: Record<string, Record<Direction, number[]>> = {
  "292301": {
    "toLonsdale": [
      1291,
      1321,
      1351,
      1381,
      1411,
      1441,
      1471,
      1501
    ],
    "toWaterfront": [
      1277,
      1307,
      1337,
      1367,
      1397,
      1427,
      1457,
      1487
    ]
  },
  "292302": {
    "toLonsdale": [
      1411,
      1441,
      1471,
      1501
    ],
    "toWaterfront": [
      1397,
      1427,
      1457,
      1487
    ]
  },
  "292303": {
    "toLonsdale": [
      1292,
      1322,
      1352,
      1382,
      1417,
      1432,
      1447,
      1462,
      1477,
      1492,
      1507,
      1522
    ],
    "toWaterfront": [
      1277,
      1307,
      1337,
      1367,
      1395,
      1410,
      1425,
      1440,
      1455,
      1470,
      1485,
      1500
    ]
  },
  "292501": {
    "toLonsdale": [
      1531,
      1546,
      1561,
      1582
    ],
    "toWaterfront": [
      1517,
      1532,
      1547,
      1562
    ]
  },
  "292502": {
    "toLonsdale": [
      1531,
      1546,
      1561,
      1582
    ],
    "toWaterfront": [
      1517,
      1532,
      1547,
      1562
    ]
  },
  "1_merged_15529700": {
    "toLonsdale": [
      361,
      376,
      391,
      406,
      421,
      435,
      445,
      455,
      465,
      475,
      485,
      495,
      505,
      515,
      525,
      535,
      545,
      555,
      565,
      575,
      586,
      601,
      616,
      631,
      646,
      661,
      676,
      691,
      706,
      721,
      736,
      751,
      766,
      781,
      796,
      811,
      826,
      841,
      856,
      871,
      886,
      901,
      915,
      925,
      935,
      945,
      955,
      965,
      975,
      985,
      995,
      1005,
      1015,
      1025,
      1035,
      1045,
      1055,
      1065,
      1075,
      1085,
      1095,
      1105,
      1115,
      1125,
      1141,
      1156,
      1171,
      1186,
      1201,
      1216,
      1231,
      1246,
      1261,
      1276,
      1306,
      1336,
      1366,
      1396,
      1426,
      1456,
      1486,
      1522
    ],
    "toWaterfront": [
      347,
      362,
      377,
      392,
      407,
      420,
      430,
      440,
      450,
      460,
      470,
      480,
      490,
      500,
      510,
      520,
      530,
      540,
      550,
      560,
      570,
      587,
      602,
      617,
      632,
      647,
      662,
      677,
      692,
      707,
      722,
      737,
      752,
      767,
      782,
      797,
      812,
      827,
      842,
      857,
      872,
      887,
      900,
      910,
      920,
      930,
      940,
      950,
      960,
      970,
      980,
      990,
      1000,
      1010,
      1020,
      1030,
      1040,
      1050,
      1060,
      1070,
      1080,
      1090,
      1100,
      1110,
      1127,
      1142,
      1157,
      1172,
      1187,
      1202,
      1217,
      1232,
      1247,
      1262,
      1292,
      1322,
      1352,
      1382,
      1412,
      1442,
      1472,
      1500
    ]
  },
  "2_merged_15529702": {
    "toLonsdale": [
      376,
      406,
      436,
      451,
      466,
      481,
      496,
      511,
      526,
      541,
      556,
      571,
      586,
      601,
      616,
      631,
      646,
      661,
      676,
      691,
      706,
      721,
      736,
      751,
      766,
      781,
      796,
      811,
      826,
      841,
      856,
      871,
      886,
      901,
      916,
      931,
      946,
      961,
      976,
      991,
      1006,
      1021,
      1036,
      1051,
      1066,
      1081,
      1096,
      1111,
      1126,
      1141,
      1156,
      1171,
      1186,
      1201,
      1216,
      1231,
      1246,
      1261,
      1276,
      1291,
      1306,
      1321,
      1336,
      1351,
      1366,
      1381,
      1396,
      1426,
      1456,
      1486,
      1522
    ],
    "toWaterfront": [
      362,
      392,
      422,
      437,
      452,
      467,
      482,
      497,
      512,
      527,
      542,
      557,
      572,
      587,
      602,
      617,
      632,
      647,
      662,
      677,
      692,
      707,
      722,
      737,
      752,
      767,
      782,
      797,
      812,
      827,
      842,
      857,
      872,
      887,
      902,
      917,
      932,
      947,
      962,
      977,
      992,
      1007,
      1022,
      1037,
      1052,
      1067,
      1082,
      1097,
      1112,
      1127,
      1142,
      1157,
      1172,
      1187,
      1202,
      1217,
      1232,
      1247,
      1262,
      1277,
      1292,
      1307,
      1322,
      1337,
      1352,
      1367,
      1382,
      1412,
      1442,
      1472,
      1500
    ]
  },
  "3_merged_15529701": {
    "toLonsdale": [
      496,
      511,
      526,
      541,
      556,
      571,
      586,
      601,
      616,
      631,
      646,
      661,
      676,
      691,
      706,
      721,
      736,
      751,
      766,
      781,
      796,
      811,
      826,
      841,
      856,
      871,
      886,
      901,
      916,
      931,
      946,
      961,
      976,
      991,
      1006,
      1021,
      1036,
      1051,
      1066,
      1081,
      1096,
      1111,
      1126,
      1142,
      1156,
      1172,
      1186,
      1202,
      1216,
      1232,
      1246,
      1262,
      1276,
      1306,
      1336,
      1366,
      1402
    ],
    "toWaterfront": [
      482,
      497,
      512,
      527,
      542,
      557,
      572,
      587,
      602,
      617,
      632,
      647,
      662,
      677,
      692,
      707,
      722,
      737,
      752,
      767,
      782,
      797,
      812,
      827,
      842,
      857,
      872,
      887,
      902,
      917,
      932,
      947,
      962,
      977,
      992,
      1007,
      1022,
      1037,
      1052,
      1067,
      1082,
      1097,
      1112,
      1127,
      1142,
      1157,
      1172,
      1187,
      1202,
      1217,
      1232,
      1247,
      1262,
      1292,
      1322,
      1352,
      1380
    ]
  }
};

export const CALENDAR: ServiceCalendar[] = [
  {
    "serviceId": "2_merged_15529702",
    "start": "20260608",
    "end": "20260906",
    "days": [
      0,
      0,
      0,
      0,
      0,
      0,
      1
    ]
  },
  {
    "serviceId": "292303",
    "start": "20260608",
    "end": "20260906",
    "days": [
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ]
  },
  {
    "serviceId": "292301",
    "start": "20260608",
    "end": "20260906",
    "days": [
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ]
  },
  {
    "serviceId": "292501",
    "start": "20260608",
    "end": "20260906",
    "days": [
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ]
  },
  {
    "serviceId": "3_merged_15529701",
    "start": "20260608",
    "end": "20260906",
    "days": [
      1,
      0,
      0,
      0,
      0,
      0,
      0
    ]
  },
  {
    "serviceId": "292502",
    "start": "20260608",
    "end": "20260906",
    "days": [
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ]
  },
  {
    "serviceId": "1_merged_15529700",
    "start": "20260608",
    "end": "20260906",
    "days": [
      0,
      1,
      1,
      1,
      1,
      1,
      0
    ]
  },
  {
    "serviceId": "292302",
    "start": "20260608",
    "end": "20260906",
    "days": [
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ]
  }
];

export const CALENDAR_DATES: CalendarException[] = [
  {
    "serviceId": "292301",
    "date": "20260611",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260612",
    "type": 1
  },
  {
    "serviceId": "292302",
    "date": "20260613",
    "type": 1
  },
  {
    "serviceId": "292502",
    "date": "20260613",
    "type": 1
  },
  {
    "serviceId": "292303",
    "date": "20260614",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260615",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260616",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260617",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260618",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260619",
    "type": 1
  },
  {
    "serviceId": "292302",
    "date": "20260620",
    "type": 1
  },
  {
    "serviceId": "292303",
    "date": "20260621",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260622",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260623",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260624",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260625",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260626",
    "type": 1
  },
  {
    "serviceId": "292501",
    "date": "20260626",
    "type": 1
  },
  {
    "serviceId": "292302",
    "date": "20260627",
    "type": 1
  },
  {
    "serviceId": "292303",
    "date": "20260628",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260629",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260630",
    "type": 1
  },
  {
    "serviceId": "1_merged_15529700",
    "date": "20260701",
    "type": 2
  },
  {
    "serviceId": "292303",
    "date": "20260701",
    "type": 1
  },
  {
    "serviceId": "3_merged_15529701",
    "date": "20260701",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260702",
    "type": 1
  },
  {
    "serviceId": "292501",
    "date": "20260702",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260703",
    "type": 1
  },
  {
    "serviceId": "292302",
    "date": "20260704",
    "type": 1
  },
  {
    "serviceId": "292303",
    "date": "20260705",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260706",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260707",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260708",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260709",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260710",
    "type": 1
  },
  {
    "serviceId": "292302",
    "date": "20260711",
    "type": 1
  },
  {
    "serviceId": "292303",
    "date": "20260712",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260713",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260714",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260715",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260716",
    "type": 1
  },
  {
    "serviceId": "292301",
    "date": "20260717",
    "type": 1
  },
  {
    "serviceId": "292302",
    "date": "20260718",
    "type": 1
  },
  {
    "serviceId": "292303",
    "date": "20260719",
    "type": 1
  },
  {
    "serviceId": "1_merged_15529700",
    "date": "20260803",
    "type": 2
  },
  {
    "serviceId": "3_merged_15529701",
    "date": "20260803",
    "type": 1
  }
];

export const SERVICE_PERIOD = { from: "2026-06-08", to: "2026-09-06" };
