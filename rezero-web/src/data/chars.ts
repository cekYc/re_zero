export interface Character {
  id: number;
  name: string;
  gender: string;
  race: string;
  age: string;
  height: string;
  camp: string;
  element: string;
  hasDivineProtection: boolean;
  hasAuthority: boolean;
  firstArc: number;
}

export const CHARS: Character[] = [
  {id:1,  name:"Anastasia Hoshin",          gender:"Kız",   race:"İnsan",      age:"23",   height:"155", camp:"Anastasia Kampı",   element:"Yang",                                        hasDivineProtection:false, hasAuthority:false, firstArc:3},
  {id:2,  name:"Aldebaran",                 gender:"Erkek", race:"İnsan",      age:"40",   height:"172", camp:"Priscilla Kampı",   element:"Ateş, Su, Rüzgar, Toprak, Yin, Yang",         hasDivineProtection:false, hasAuthority:true,  firstArc:3},
  {id:3,  name:"Beatrice",                  gender:"Kız",   race:"Yapay Ruh",  age:"400+", height:"130", camp:"Emilia Kampı",      element:"Yin, Su, Rüzgar",                             hasDivineProtection:false, hasAuthority:false, firstArc:2},
  {id:4,  name:"Crusch Karsten",            gender:"Kız",   race:"İnsan",      age:"21",   height:"168", camp:"Crusch Kampı",      element:"Rüzgar",                                      hasDivineProtection:true,  hasAuthority:false, firstArc:3},
  {id:5,  name:"Capella Emerada Lugunica",  gender:"Kız",   race:"?",          age:"?",    height:"145", camp:"Cadı Tarikatı",     element:"—",                                           hasDivineProtection:false, hasAuthority:true,  firstArc:5},
  {id:6,  name:"Carmilla",                  gender:"Kız",   race:"İnsan",      age:"400+", height:"158", camp:"Cadılar",           element:"—",                                           hasDivineProtection:false, hasAuthority:true,  firstArc:4},
  {id:7,  name:"Daphne",                    gender:"Kız",   race:"İnsan",      age:"400+", height:"140", camp:"Cadılar",           element:"—",                                           hasDivineProtection:false, hasAuthority:true,  firstArc:4},
  {id:8,  name:"Emilia",                    gender:"Kız",   race:"Yarı Elf",   age:"?",    height:"164", camp:"Emilia Kampı",      element:"Ateş/Su/Rüzgar/Toprak (Ruh)",                 hasDivineProtection:false, hasAuthority:false, firstArc:1},
  {id:9,  name:"Elsa Granhiert",            gender:"Kız",   race:"İnsan",      age:"23",   height:"168", camp:"Bağımsız",          element:"—",                                           hasDivineProtection:false, hasAuthority:false, firstArc:1},
  {id:10, name:"Echidna",                   gender:"Kız",   race:"İnsan",      age:"400+", height:"164", camp:"Cadılar",           element:"Ateş, Su, Rüzgar, Toprak, Yin, Yang",         hasDivineProtection:false, hasAuthority:true,  firstArc:4},
  {id:11, name:"Frederica Baumann",         gender:"Kız",   race:"Yarı İnsan", age:"22",   height:"180", camp:"Emilia Kampı",      element:"Rüzgar",                                      hasDivineProtection:false, hasAuthority:false, firstArc:4},
  {id:12, name:"Felt",                      gender:"Kız",   race:"İnsan",      age:"15",   height:"150", camp:"Felt Kampı",        element:"—",                                           hasDivineProtection:true,  hasAuthority:false, firstArc:1},
  {id:13, name:"Felix Argyle",              gender:"Erkek", race:"Yarı İnsan", age:"20",   height:"168", camp:"Crusch Kampı",      element:"Su",                                          hasDivineProtection:true,  hasAuthority:false, firstArc:3},
  {id:14, name:"Fortuna",                   gender:"Kız",   race:"Elf",        age:"100+", height:"168", camp:"Elior Ormanı",      element:"Ateş",                                        hasDivineProtection:false, hasAuthority:false, firstArc:4},
  {id:15, name:"Garfiel Tinzel",            gender:"Erkek", race:"Yarı İnsan", age:"15",   height:"160", camp:"Emilia Kampı",      element:"Su",                                          hasDivineProtection:true,  hasAuthority:false, firstArc:4},
  {id:16, name:"Gaston",                    gender:"Erkek", race:"İnsan",      age:"26",   height:"185", camp:"Felt Kampı",        element:"—",                                           hasDivineProtection:false, hasAuthority:false, firstArc:1},
  {id:17, name:"Hetaro Pearlbaton",         gender:"Erkek", race:"Yarı İnsan", age:"15",   height:"110", camp:"Anastasia Kampı",   element:"Su",                                          hasDivineProtection:true,  hasAuthority:false, firstArc:3},
  {id:18, name:"Heinkel Astrea",            gender:"Erkek", race:"İnsan",      age:"39",   height:"185", camp:"Astrea Hanesi",     element:"—",                                           hasDivineProtection:false, hasAuthority:false, firstArc:5},
  {id:19, name:"Hector",                    gender:"Erkek", race:"İnsan",      age:"?",    height:"185", camp:"Cadılar",           element:"—",                                           hasDivineProtection:false, hasAuthority:true,  firstArc:4},
  {id:20, name:"Julius Juukulius",          gender:"Erkek", race:"İnsan",      age:"22",   height:"179", camp:"Anastasia Kampı",   element:"Tüm Elementler (Ruh)",                        hasDivineProtection:true,  hasAuthority:false, firstArc:3},
  {id:21, name:"Joshua Juukulius",          gender:"Erkek", race:"İnsan",      age:"17",   height:"173", camp:"Anastasia Kampı",   element:"Su",                                          hasDivineProtection:false, hasAuthority:false, firstArc:5},
  {id:22, name:"Kurgan",                    gender:"Erkek", race:"Yarı İnsan", age:"?",    height:"213", camp:"Cadı Tarikatı",     element:"—",                                           hasDivineProtection:false, hasAuthority:false, firstArc:5},
  {id:23, name:"Kiritaka Muse",             gender:"Erkek", race:"İnsan",      age:"20+",  height:"?",   camp:"Priscilla Kampı",   element:"—",                                           hasDivineProtection:false, hasAuthority:false, firstArc:5},
  {id:24, name:"Lye Batenkaitos",           gender:"Erkek", race:"İnsan",      age:"?",    height:"150", camp:"Cadı Tarikatı",     element:"Ateş, Su, Rüzgar, Toprak, Yin, Yang",         hasDivineProtection:false, hasAuthority:true,  firstArc:3},
  {id:25, name:"Liliana Masquerade",        gender:"Kız",   race:"İnsan",      age:"22",   height:"150", camp:"Priscilla Kampı",   element:"—",                                           hasDivineProtection:true,  hasAuthority:false, firstArc:5},
  {id:26, name:"Meili Portroute",           gender:"Kız",   race:"İnsan",      age:"14",   height:"145", camp:"Bağımsız",          element:"Yang",                                        hasDivineProtection:true,  hasAuthority:false, firstArc:2},
  {id:27, name:"Mimi Pearlbaton",           gender:"Kız",   race:"Yarı İnsan", age:"15",   height:"110", camp:"Anastasia Kampı",   element:"Toprak, Su",                                  hasDivineProtection:true,  hasAuthority:false, firstArc:3},
  {id:28, name:"Minerva",                   gender:"Kız",   race:"İnsan",      age:"400+", height:"155", camp:"Cadılar",           element:"—",                                           hasDivineProtection:false, hasAuthority:true,  firstArc:4},
  {id:29, name:"Otto Suwen",                gender:"Erkek", race:"İnsan",      age:"21",   height:"177", camp:"Emilia Kampı",      element:"Toprak",                                      hasDivineProtection:true,  hasAuthority:false, firstArc:3},
  {id:30, name:"Puck",                      gender:"Erkek", race:"Yapay Ruh",  age:"421",  height:"9",   camp:"Emilia Kampı",      element:"Ateş, Su, Rüzgar, Toprak, Yin, Yang",         hasDivineProtection:false, hasAuthority:false, firstArc:1},
  {id:31, name:"Petra Leyte",               gender:"Kız",   race:"İnsan",      age:"13",   height:"140", camp:"Emilia Kampı",      element:"Yang",                                        hasDivineProtection:false, hasAuthority:false, firstArc:2},
  {id:32, name:"Patrasche",                 gender:"Kız",   race:"Yer Ejderi", age:"?",    height:"?",   camp:"Emilia Kampı",      element:"—",                                           hasDivineProtection:true,  hasAuthority:false, firstArc:3},
  {id:33, name:"Priscilla Barielle",        gender:"Kız",   race:"İnsan",      age:"20",   height:"164", camp:"Priscilla Kampı",   element:"Yang",                                        hasDivineProtection:true,  hasAuthority:false, firstArc:3},
  {id:34, name:"Petelgeuse Romanée-Conti",  gender:"Erkek", race:"Ruh",        age:"402",  height:"180", camp:"Cadı Tarikatı",     element:"Toprak",                                      hasDivineProtection:false, hasAuthority:true,  firstArc:3},
  {id:35, name:"Pandora",                   gender:"Kız",   race:"?",          age:"?",    height:"155", camp:"Cadı Tarikatı",     element:"—",                                           hasDivineProtection:false, hasAuthority:true,  firstArc:4},
  {id:36, name:"Roswaal L. Mathers",        gender:"Erkek", race:"İnsan",      age:"400",  height:"186", camp:"Emilia Kampı",      element:"Ateş, Su, Rüzgar, Toprak, Yin, Yang",         hasDivineProtection:false, hasAuthority:false, firstArc:2},
  {id:37, name:"Ram",                       gender:"Kız",   race:"Oni",        age:"19",   height:"154", camp:"Emilia Kampı",      element:"Rüzgar",                                      hasDivineProtection:false, hasAuthority:false, firstArc:2},
  {id:38, name:"Rem",                       gender:"Kız",   race:"Oni",        age:"19",   height:"154", camp:"Emilia Kampı",      element:"Su",                                          hasDivineProtection:false, hasAuthority:false, firstArc:2},
  {id:39, name:"Rom",                       gender:"Erkek", race:"Dev",        age:"130",  height:"220", camp:"Felt Kampı",        element:"—",                                           hasDivineProtection:false, hasAuthority:false, firstArc:1},
  {id:40, name:"Reinhard van Astrea",       gender:"Erkek", race:"İnsan",      age:"20",   height:"184", camp:"Felt Kampı",        element:"—",                                           hasDivineProtection:true,  hasAuthority:false, firstArc:1},
  {id:41, name:"Ricardo Welkin",            gender:"Erkek", race:"Yarı İnsan", age:"40",   height:"206", camp:"Anastasia Kampı",   element:"—",                                           hasDivineProtection:false, hasAuthority:false, firstArc:3},
  {id:42, name:"Regulus Corneas",           gender:"Erkek", race:"İnsan",      age:"120",  height:"173", camp:"Cadı Tarikatı",     element:"—",                                           hasDivineProtection:false, hasAuthority:true,  firstArc:3},
  {id:43, name:"Rui Arneb",                 gender:"Kız",   race:"İnsan",      age:"?",    height:"140", camp:"Cadı Tarikatı",     element:"Ateş, Su, Rüzgar, Toprak, Yin, Yang",         hasDivineProtection:false, hasAuthority:true,  firstArc:5},
  {id:44, name:"Russell Fellow",            gender:"Erkek", race:"İnsan",      age:"30",   height:"180", camp:"Ticaret Loncası",   element:"—",                                           hasDivineProtection:true,  hasAuthority:false, firstArc:3},
  {id:45, name:"Subaru Natsuki",            gender:"Erkek", race:"İnsan",      age:"18",   height:"172", camp:"Emilia Kampı",      element:"Yin, Su (Ruh)",                               hasDivineProtection:false, hasAuthority:true,  firstArc:1},
  {id:46, name:"Sirius Romanée-Conti",      gender:"Kız",   race:"?",          age:"?",    height:"168", camp:"Cadı Tarikatı",     element:"Ateş",                                        hasDivineProtection:false, hasAuthority:true,  firstArc:5},
  {id:47, name:"Sekhmet",                   gender:"Kız",   race:"Dev",        age:"400+", height:"170", camp:"Cadılar",           element:"—",                                           hasDivineProtection:false, hasAuthority:true,  firstArc:4},
  {id:48, name:"Satella",                   gender:"Kız",   race:"Yarı Elf",   age:"400+", height:"164", camp:"Cadılar",           element:"Yin",                                         hasDivineProtection:false, hasAuthority:true,  firstArc:4},
  {id:49, name:"Schult Barielle",           gender:"Erkek", race:"İnsan",      age:"12",   height:"130", camp:"Priscilla Kampı",   element:"—",                                           hasDivineProtection:false, hasAuthority:false, firstArc:5},
  {id:50, name:"Tivey Pearlbaton",          gender:"Erkek", race:"Yarı İnsan", age:"15",   height:"110", camp:"Anastasia Kampı",   element:"Ateş",                                        hasDivineProtection:true,  hasAuthority:false, firstArc:3},
  {id:51, name:"Theresia van Astrea",       gender:"Kız",   race:"İnsan",      age:"46",   height:"162", camp:"Cadı Tarikatı",     element:"Yang",                                        hasDivineProtection:true,  hasAuthority:false, firstArc:3},
  {id:52, name:"Typhon",                    gender:"Kız",   race:"İnsan",      age:"400+", height:"125", camp:"Cadılar",           element:"—",                                           hasDivineProtection:false, hasAuthority:true,  firstArc:4},
  {id:53, name:"Roy Alphard",               gender:"Erkek", race:"İnsan",      age:"?",    height:"150", camp:"Cadı Tarikatı",     element:"Ateş, Su, Rüzgar, Toprak, Yin, Yang",         hasDivineProtection:false, hasAuthority:true,  firstArc:5},
];

export const CAMP_COLORS: Record<string, string> = {
  "Emilia Kampı":   "#9f8df5",
  "Anastasia Kampı":"#3cdb9e",
  "Priscilla Kampı":"#f5a742",
  "Crusch Kampı":   "#8be051",
  "Felt Kampı":     "#ff7b52",
  "Cadı Tarikatı":  "#b3abdb",
  "Cadılar":        "#ed72b0",
  "Astrea Hanesi":  "#5cc5fc",
  "Ticaret Loncası":"#5cc5fc",
  "Elior Ormanı":   "#8be051",
  "Bağımsız":       "#9e9e9e",
};

export function getCampColor(camp: string): string {
  return CAMP_COLORS[camp] || "#9e9e9e";
}
