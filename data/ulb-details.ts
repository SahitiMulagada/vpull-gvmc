interface ULBDetail {
  name: string;
  district: string;
  population?: number;
  constitutionYear?: string;
  wards?: number;
}

export function getULBSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
}

export const ulbDetails = {
  municipalCorporations: [
    { name: 'Greater Visakhapatnam', district: 'VISAKHAPATNAM', population: 1881686, constitutionYear: '1865/1979', wards: 98 },
    { name: 'Vijayawada', district: 'KRISHNA', population: 1034358, constitutionYear: '1888/1981', wards: 64 },
    { name: 'Guntur', district: 'GUNTUR', population: 743880, constitutionYear: '1866/1994', wards: 57 },
    { name: 'Nellore', district: 'NELLORE', population: 591644, constitutionYear: '1866/2004', wards: 54 },
    { name: 'Rajahmundry', district: 'EAST GODAVARI', population: 507284, constitutionYear: '1865/1994', wards: 50 },
    { name: 'Kurnool', district: 'KURNOOL', population: 476540, constitutionYear: '1868/1994', wards: 52 },
    { name: 'Tirupati', district: 'CHITTOOR', population: 374260, constitutionYear: '1886/2007', wards: 50 },
    { name: 'Kadapa', district: 'KADAPA', population: 343054, constitutionYear: '1866/2005', wards: 50 },
    { name: 'Kakinada', district: 'EAST GODAVARI', population: 325855, constitutionYear: '1866/2005', wards: 50 },
    { name: 'Eluru', district: 'WEST GODAVARI', population: 271651, constitutionYear: '1866/2005', wards: 50 },
    { name: 'Ongole', district: 'PRAKASHAM', population: 251175, constitutionYear: '1876/2012', wards: 50 },
    { name: 'Vizianagaram', district: 'VIZIANAGARAM', population: 244598, constitutionYear: '1888/2019', wards: 50 },
    { name: 'Chittoor', district: 'CHITTOOR', population: 196601, constitutionYear: '1917/2012', wards: 50 },
    { name: 'Machilipatnam', district: 'KRISHNA', population: 169892, constitutionYear: '1866/2019', wards: 50 },
    { name: 'Srikakulam', district: 'SRIKAKULAM', population: 166533, constitutionYear: '1856/2015', wards: 50 },
    { name: 'Anantapur', district: 'ANANTAPUR', population: 261004, constitutionYear: '1869/2005', wards: 50 },
    { name: 'Mangalagiri Tadepalli', district: 'GUNTUR', population: 253831, constitutionYear: '2021', wards: 50 }
  ] as ULBDetail[],
  selectionGrade: [
    { name: 'Bhimavaram', district: 'WEST GODAVARI', population: 165446, constitutionYear: '1948', wards: 39 },
    { name: 'Tadepalligudem', district: 'WEST GODAVARI', population: 118891, constitutionYear: '1958', wards: 40 },
    { name: 'Hindupur', district: 'ANANTHAPUR', population: 151677, constitutionYear: '1920', wards: 38 },
    { name: 'Guntakal', district: 'ANANTHAPUR', population: 126270, constitutionYear: '1948', wards: 37 },
    { name: 'Dharmavaram', district: 'ANANTHAPUR', population: 126958, constitutionYear: '1964', wards: 40 },
    { name: 'Madanapalle', district: 'CHITTOOR', population: 136414, constitutionYear: '1961', wards: 35 },
    { name: 'Srikakulam', district: 'SRIKAKULAM' }
  ] as ULBDetail[],
  specialGrade: [
    { name: 'Gudivada', district: 'KRISHNA' },
    { name: 'Narasaraopet', district: 'GUNTUR' },
    { name: 'Chilakaluripet', district: 'GUNTUR' },
    { name: 'Bhimavaram', district: 'WEST GODAVARI' },
    { name: 'Guntakal', district: 'ANANTAPUR' },
    { name: 'Nandyal', district: 'KURNOOL' },
    { name: 'Anakapalle', district: 'VISAKHAPATNAM' }
  ] as ULBDetail[],
  firstGrade: [
    { name: 'Amalapuram', district: 'EAST GODAVARI' },
    { name: 'Kavali', district: 'NELLORE' },
    { name: 'Gudur', district: 'NELLORE' },
    { name: 'Markapur', district: 'PRAKASHAM' },
    { name: 'Palakollu', district: 'WEST GODAVARI' },
    { name: 'Rayachoti', district: 'KADAPA' },
    { name: 'Tuni', district: 'EAST GODAVARI' },
    { name: 'Vinukonda', district: 'GUNTUR' },
    { name: 'Yemmiganur', district: 'KURNOOL' },
    { name: 'Bapatla', district: 'GUNTUR' },
    { name: 'Chirala', district: 'PRAKASHAM' },
    { name: 'Kandukur', district: 'PRAKASHAM' },
    { name: 'Palasa-Kasibugga', district: 'SRIKAKULAM' },
    { name: 'Parvathipuram', district: 'VIZIANAGARAM' },
    { name: 'Bobbili', district: 'VIZIANAGARAM' }
  ] as ULBDetail[],
  secondGrade: [
    { name: 'Addanki', district: 'PRAKASHAM' },
    { name: 'Adoni', district: 'KURNOOL' },
    { name: 'Allagadda', district: 'KURNOOL' },
    { name: 'Atmakur', district: 'NELLORE' },
    { name: 'Badvel', district: 'KADAPA' },
    { name: 'Banganapalle', district: 'KURNOOL' },
    { name: 'Bethamcherla', district: 'KURNOOL' },
    { name: 'Chandragiri', district: 'CHITTOOR' },
    { name: 'Chemmumiahpet', district: 'PRAKASHAM' },
    { name: 'Dhone', district: 'KURNOOL' },
    { name: 'Giddalur', district: 'PRAKASHAM' },
    { name: 'Gollaprolu', district: 'EAST GODAVARI' },
    { name: 'Gudivada', district: 'KRISHNA' },
    { name: 'Gudur', district: 'NELLORE' },
    { name: 'Ichchapuram', district: 'SRIKAKULAM' },
    { name: 'Jaggaiahpet', district: 'KRISHNA' },
    { name: 'Jammalamadugu', district: 'KADAPA' },
    { name: 'Kadiri', district: 'ANANTAPUR' },
    { name: 'Kandukur', district: 'PRAKASHAM' },
    { name: 'Kovvur', district: 'WEST GODAVARI' },
    { name: 'Macherla', district: 'GUNTUR' },
    { name: 'Madakasira', district: 'ANANTAPUR' },
    { name: 'Mangalagiri', district: 'GUNTUR' },
    { name: 'Nandigama', district: 'KRISHNA' },
    { name: 'Narsipatnam', district: 'VISAKHAPATNAM' },
    { name: 'Nidadavole', district: 'WEST GODAVARI' },
    { name: 'Nuzvid', district: 'KRISHNA' },
    { name: 'Pedana', district: 'KRISHNA' },
    { name: 'Pithapuram', district: 'EAST GODAVARI' },
    { name: 'Punganur', district: 'CHITTOOR' },
    { name: 'Puttur', district: 'CHITTOOR' },
    { name: 'Rajam', district: 'SRIKAKULAM' },
    { name: 'Repalle', district: 'GUNTUR' },
    { name: 'Salur', district: 'VIZIANAGARAM' },
    { name: 'Sattenapalle', district: 'GUNTUR' }
  ] as ULBDetail[],
  thirdGrade: [
    { name: 'Amadalavalasa', district: 'SRIKAKULAM' },
    { name: 'Budvel', district: 'KADAPA' },
    { name: 'Chennur', district: 'KADAPA' },
    { name: 'Cudappah', district: 'KADAPA' },
    { name: 'Dachepalli', district: 'GUNTUR' },
    { name: 'Dharmavaram', district: 'ANANTAPUR' },
    { name: 'Gajuwaka', district: 'VISAKHAPATNAM' },
    { name: 'Gooty', district: 'ANANTAPUR' },
    { name: 'Gudivada', district: 'KRISHNA' },
    { name: 'Kanigiri', district: 'PRAKASHAM' },
    { name: 'Korutla', district: 'KADAPA' },
    { name: 'Kosigi', district: 'KURNOOL' },
    { name: 'Machilipatnam', district: 'KRISHNA' },
    { name: 'Nagari', district: 'CHITTOOR' },
    { name: 'Pamidi', district: 'ANANTAPUR' },
    { name: 'Ponnur', district: 'GUNTUR' },
    { name: 'Ramachandrapuram', district: 'EAST GODAVARI' },
    { name: 'Tiruvuru', district: 'KRISHNA' }
  ] as ULBDetail[],
  nagarPanchayats: [
    { name: 'Adivivaram', district: 'VISAKHAPATNAM' },
    { name: 'Akividu', district: 'WEST GODAVARI' },
    { name: 'Atmakur', district: 'NELLORE' },
    { name: 'Bapatla', district: 'GUNTUR' },
    { name: 'Bheemunipatnam', district: 'VISAKHAPATNAM' },
    { name: 'Challapalli', district: 'KRISHNA' },
    { name: 'Denduluru', district: 'WEST GODAVARI' },
    { name: 'Dwarakatirumala', district: 'WEST GODAVARI' },
    { name: 'Gajularega', district: 'VIZIANAGARAM' },
    { name: 'Gannavaram', district: 'KRISHNA' },
    { name: 'Gopalapatnam', district: 'VISAKHAPATNAM' },
    { name: 'Gurazala', district: 'GUNTUR' },
    { name: 'Kondapalli', district: 'KRISHNA' },
    { name: 'Kuppam', district: 'CHITTOOR' },
    { name: 'Mylavaram', district: 'KRISHNA' },
    { name: 'Nagalapuram', district: 'CHITTOOR' },
    { name: 'Naidupeta', district: 'NELLORE' },
    { name: 'Nellimarla', district: 'VIZIANAGARAM' },
    { name: 'Piduguralla', district: 'GUNTUR' },
    { name: 'Podili', district: 'PRAKASHAM' },
    { name: 'Pulivendula', district: 'KADAPA' },
    { name: 'Sathyavedu', district: 'CHITTOOR' },
    { name: 'Tirumala', district: 'CHITTOOR' },
    { name: 'Vuyyuru', district: 'KRISHNA' }
  ] as ULBDetail[]
}
