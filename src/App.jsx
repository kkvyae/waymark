import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Compass,
  ArrowRight,
  Utensils,
  House,
  HeartPulse,
  BookOpen,
  BriefcaseBusiness,
  Users,
  MapPin,
  ExternalLink,
  Menu,
  X,
  HandHeart,
  Bookmark,
} from "lucide-react";
import "./App.css";

const categories = [
  { name: "Food Assistance", icon: Utensils, description: "Food banks, meal programs, and groceries" },
  { name: "Housing & Shelter", icon: House, description: "Housing support and temporary shelter" },
  { name: "Health & Wellness", icon: HeartPulse, description: "Health services and wellness programs" },
  { name: "Education", icon: BookOpen, description: "Learning, tutoring, and educational support" },
  { name: "Jobs & Careers", icon: BriefcaseBusiness, description: "Employment and career development" },
  { name: "Youth & Families", icon: Users, description: "Programs and services for families" },
];

// Food assistance listings researched from organization websites on December 14, 2026.
// Recheck schedules and eligibility with each organization before publishing.
const resources = [
  {
    name: "South County Food Pantry",
    category: "Food Assistance",
    description: "Provides nonperishable groceries, frozen meat, fresh fruit, and vegetables to people in need.",
    location: "121 Warfield Ave, Venice, FL 34285",
    tag: "Food pantry",
    phone: "941-408-2911",
    hours: "Monday–Friday, 9:00 AM–12:00 PM. Closed on holidays.",
    services: "Nonperishable food, frozen meat, fresh fruit, and vegetables.",
    eligibility: "The pantry says clients may visit once a month. Bring a driver's license or proof of address and the birthdates of everyone in the household.",
    website: "https://southcountyfoodpantry.com/",
    source: "https://southcountyfoodpantry.com/services/",
    verification: "Official organization website reviewed",
    lastVerified: "December 14, 2026",
  },
  {
    name: "The Salvation Army – Venice",
    category: "Food Assistance",
    description: "Offers a food pantry providing families with a supply of groceries at no charge.",
    location: "1051 Albee Farm Road, Venice, FL 34285",
    tag: "Food pantry",
    phone: "941-484-6227",
    hours: "Monday and Thursday, 9:30 AM–11:30 AM. Confirm before visiting.",
    services: "Food pantry and emergency financial assistance information.",
    eligibility: "Bring a valid photo ID. Clients are served first-come, first-served; assistance frequency may change depending on donations.",
    website: "https://sarasota.salvationarmyflorida.org/sarasota/food-pantry--emergency-financial-assistance",
    source: "https://sarasota.salvationarmyflorida.org/sarasota/food-pantry--emergency-financial-assistance",
    verification: "Official organization website reviewed",
    lastVerified: "December 14, 2026",
  },
  {
    name: "Community Assistance Ministry (CAM)",
    category: "Food Assistance",
    description: "Provides supplemental groceries and, when available, cat and dog food to people in the Venice community.",
    location: "Venice service area",
    tag: "Food distribution",
    phone: "",
    hours: "Tuesday and Thursday, 9:00 AM–10:30 AM. Confirm before visiting.",
    services: "Supplemental groceries; pet food may be available.",
    eligibility: "The official website lists ZIP codes 34293, 34292, 34285, 34284, and 34275. It describes different Tuesday drive-through and Thursday walk-in arrangements.",
    website: "https://www.caministry.org/",
    source: "https://www.caministry.org/",
    verification: "Official organization website reviewed; address and phone not confirmed",
    lastVerified: "December 14, 2026",
  },
  {
    name: "Laurel Civic Association",
    category: "Food Assistance",
    description: "Hosts client-choice food distributions with groceries such as dairy, produce, bakery items, meat, and canned foods.",
    location: "509 Collins Road, Laurel, FL 34272",
    tag: "Food distribution",
    phone: "941-483-3338",
    hours: "Second and fourth Friday of each month, 9:30 AM–11:30 AM and 4:00 PM–6:00 PM. Check the official site for the next distribution.",
    services: "Client-choice food distribution with dairy, produce, bakery items, meat, canned foods, and other groceries.",
    eligibility: "The official page invites people experiencing food insecurity and says all are welcome. Confirm current arrangements directly.",
    website: "https://www.laurelcivic.org/food/",
    source: "https://www.laurelcivic.org/food/",
    verification: "Official organization website reviewed",
    lastVerified: "December 14, 2026",
  },
  {
    name: "Center of Hope of South County",
    category: "Food Assistance",
    description: "Provides food and clothing, along with counseling and referrals for people experiencing hardship in South County.",
    location: "2395 Shamrock Drive, Venice, FL 34293",
    tag: "Community assistance",
    phone: "941-412-9044",
    hours: "Food distribution hours not confirmed. Contact the organization before visiting.",
    services: "Food, clothing, counseling, and referrals.",
    eligibility: "Serves people in need in South County, including people and families experiencing financial or other hardship. Contact the organization for current details.",
    website: "https://www.venicepres.org/center-of-hope",
    source: "https://www.venicepres.org/center-of-hope",
    verification: "Partner organization page reviewed; current food distribution schedule needs confirmation",
    lastVerified: "December 14, 2026",
  },
  // Housing and shelter resources researched from current organization sources.
  {
    name: "Family Promise of South Sarasota County",
    category: "Housing & Shelter",
    description: "Provides housing support to children and families experiencing temporary housing insecurity in South Sarasota County.",
    location: "850 Cockrill Street, Venice, FL 34285 (mailing address)",
    tag: "Family housing support",
    phone: "941-497-9881",
    hours: "Contact the organization for current intake hours and availability.",
    services: "Housing support for children and their families who are experiencing temporary housing needs.",
    eligibility: "The organization focuses on families with children. Contact Family Promise directly to ask about current eligibility and intake.",
    website: "https://familypromisessc.org/",
    source: "https://familypromisessc.org/contact",
    verification: "Official organization website reviewed; program intake details should be confirmed",
    lastVerified: "December 14, 2026",
  },
  {
    name: "Our Mother's House",
    category: "Housing & Shelter",
    description: "Transitional housing resource for homeless single mothers and their children in the Venice area.",
    location: "207 North Harbor Drive, Venice, FL 34285",
    tag: "Transitional housing",
    phone: "941-485-6264",
    hours: "Contact the program for current intake hours and availability.",
    services: "Transitional housing and support for mothers and children.",
    eligibility: "A regional housing resource directory lists the program for single mothers and notes a limit of no more than two children. Confirm all current eligibility requirements directly.",
    website: "https://catholiccharitiesdov.org/",
    source: "https://www.mywrc.org/housingresources/",
    verification: "Listed in a regional housing resource directory; confirm current program details with the provider",
    lastVerified: "December 14, 2026",
  },
  {
    name: "Habitat for Humanity South Sarasota County",
    category: "Housing & Shelter",
    description: "Helps qualifying households pursue affordable homeownership through a partnership-based program.",
    location: "280 Alligator Drive, Venice, FL 34293",
    tag: "Affordable homeownership",
    phone: "941-493-6606",
    hours: "Monday–Friday, 9:00 AM–5:00 PM.",
    services: "Homeownership program, application guidance, financial and home-maintenance education, and construction partnership.",
    eligibility: "Applicants must meet housing-need, income, ability-to-pay, residency, and partnership requirements. Applications are accepted only during open enrollment; check the official website for current status.",
    website: "https://www.habitatsouthsarasota.org/",
    source: "https://www.habitatsouthsarasota.org/homeownership",
    verification: "Official organization website reviewed",
    lastVerified: "December 14, 2026",
  },
  {
    name: "SPARCC – Safe Place and Rape Crisis Center",
    category: "Housing & Shelter",
    description: "Provides confidential emergency shelter and support for survivors of domestic violence and their dependents.",
    location: "Venice outreach office: 1500 E Venice Ave, Unit 411, Venice, FL 34292 (by appointment only). Shelter location is confidential.",
    tag: "Confidential emergency shelter",
    phone: "24-hour helpline: 941-365-1976",
    hours: "Helpline available 24 hours a day, every day. Venice outreach office by appointment only.",
    services: "Emergency shelter, advocacy, and support for survivors of domestic violence and their dependents.",
    eligibility: "For survivors of domestic violence and their dependents. Call the helpline for confidential assistance and intake; do not visit the outreach office without an appointment.",
    website: "https://www.sparcc.net/",
    source: "https://www.sparcc.net/programs-and-services/emergency-shelter/",
    verification: "Official organization website reviewed; confidential shelter address intentionally not displayed",
    lastVerified: "December 14, 2026",
  },
  {
    name: "211 Suncoast Cares",
    category: "Housing & Shelter",
    description: "Free, confidential referral service that connects Sarasota County residents with local housing and other community support.",
    location: "Serves Sarasota, Manatee, and DeSoto Counties; phone and online service.",
    tag: "Housing referrals",
    phone: "Dial 211",
    hours: "Phone referral service available 24 hours a day, 7 days a week.",
    services: "Housing referrals, financial assistance information, utilities, food, health services, and other community resources. Text a ZIP code to 898-211 or use the website's chat.",
    eligibility: "Free and confidential community information and referral service for the Tri-County region.",
    website: "https://211suncoastcares.org/",
    source: "https://211suncoastcares.org/",
    verification: "Official service website reviewed",
    lastVerified: "December 14, 2026",
  },
  // Health and wellness resources researched from organization sources.
  {
    name: "CenterPlace Health – North Port Health Center",
    category: "Health & Wellness",
    description: "Community health center providing primary care and other health services for individuals and families.",
    location: "6950 Outreach Way, North Port, FL 34287",
    tag: "Community health center",
    phone: "941-529-0200",
    hours: "Monday–Thursday, 7:00 AM–6:00 PM; Friday, 7:00 AM–4:00 PM. Confirm before visiting.",
    services: "Primary care, pediatrics, women's health, behavioral health, dental services, and pharmacy access.",
    eligibility: "Reduced fees may be available for qualifying uninsured patients. Contact the health center about insurance, fees, and appointment requirements.",
    website: "https://centerplacehealth.org/",
    source: "https://centerplacehealth.org/",
    verification: "Official organization website reviewed; confirm current service availability and hours",
    lastVerified: "December 14, 2026",
  },
  {
    name: "Sarasota Memorial Hospital – Venice",
    category: "Health & Wellness",
    description: "Full-service hospital serving Venice and South Sarasota County, including emergency and inpatient care.",
    location: "2600 Laurel Road E, North Venice, FL 34275",
    tag: "Hospital & emergency care",
    phone: "941-261-9000",
    hours: "Emergency department open 24 hours a day, 7 days a week. Other departments have separate hours.",
    services: "Emergency care, hospital services, and specialty care. Visit the official website for department-specific services.",
    eligibility: "Hospital services and emergency care; insurance, billing, and appointment details vary by service.",
    website: "https://www.smh.com/",
    source: "https://www.smh.com/",
    verification: "Official hospital website reviewed",
    lastVerified: "December 14, 2026",
  },
  {
    name: "Loveland Center",
    category: "Health & Wellness",
    description: "Supports people with intellectual and developmental disabilities through community, employment, and wellness programs.",
    location: "157 S Havana Road, Venice, FL 34292",
    tag: "Disability support",
    phone: "941-493-0016",
    hours: "Contact the organization for current program and office hours.",
    services: "Day programs, supported living, employment support, recreation, and wellness activities.",
    eligibility: "Programs may have specific age, disability, and eligibility requirements. Contact Loveland Center to discuss individual program criteria.",
    website: "https://www.lovelandcenter.org/",
    source: "https://www.lovelandcenter.org/",
    verification: "Official organization website reviewed; confirm program-specific eligibility",
    lastVerified: "December 14, 2026",
  },
  {
    name: "Neuro Challenge Foundation for Parkinson's",
    category: "Health & Wellness",
    description: "Connects people with Parkinson's and their care partners to support, education, and community resources.",
    location: "722 Apex Road, Sarasota, FL 34240",
    tag: "Specialized health support",
    phone: "941-926-6413",
    hours: "Contact the organization for current program schedules.",
    services: "Care advising, support groups, educational programs, and community referrals. Care advising may be available by phone or video.",
    eligibility: "Programs focus on people with Parkinson's and their care partners. Ask the organization about current program availability.",
    website: "https://neurochallenge.org/",
    source: "https://neurochallenge.org/",
    verification: "Official organization website reviewed",
    lastVerified: "December 14, 2026",
  },
  {
    name: "Florida Department of Health – Sarasota County",
    category: "Health & Wellness",
    description: "County public health department connecting residents with preventive care and community health programs.",
    location: "2200 Ringling Boulevard, Sarasota, FL 34237",
    tag: "Public health",
    phone: "941-861-2900",
    hours: "Program and clinic hours vary. Check the official website or call before visiting.",
    services: "Public health programs may include immunizations, WIC, family planning, and other community health services.",
    eligibility: "Requirements vary by program. Contact the department or check the official program page for eligibility and appointment details.",
    website: "https://sarasota.floridahealth.gov/",
    source: "https://sarasota.floridahealth.gov/",
    verification: "Official county health department website reviewed; confirm program-specific details",
    lastVerified: "December 14, 2026",
  },
  // Education resources researched from official local organization sources.
  {
    name: "William H. Jervey, Jr. Venice Library",
    category: "Education",
    description: "Sarasota County public library offering free access to books, learning materials, public programs, and community learning resources.",
    location: "300 Nokomis Avenue South, Venice, FL 34285",
    tag: "Public library",
    phone: "941-861-1110",
    hours: "Hours vary by day and may change. Check the official library page before visiting.",
    services: "Library collections, learning materials, community programs, and public library services.",
    eligibility: "Public library services are available to community members. Check the library website for library card and program details.",
    website: "https://scgovlibrary.librarymarket.com/branch/william-h-jervey-jr-venice-library",
    source: "https://scgovlibrary.librarymarket.com/branch/william-h-jervey-jr-venice-library",
    verification: "Official Sarasota County Libraries page reviewed",
    lastVerified: "December 14, 2026",
  },
  {
    name: "State College of Florida – Venice Campus",
    category: "Education",
    description: "Public college campus serving South Sarasota County with college courses, academic programs, and student support services.",
    location: "8000 S. Tamiami Trail, Building 100, Venice, FL 34293",
    tag: "College & higher education",
    phone: "941-408-1300",
    hours: "Campus and office hours vary. Contact the campus or check the official website.",
    services: "College courses and programs, student services, advising, and access to campus learning facilities.",
    eligibility: "Admission and program requirements vary by course and program. Review the college's current admissions information.",
    website: "https://www.scf.edu/about/locations-directions/scf-venice-campus/",
    source: "https://www.scf.edu/about/locations-directions/scf-venice-campus/",
    verification: "Official State College of Florida campus page reviewed",
    lastVerified: "December 14, 2026",
  },
  {
    name: "Laurel Civic Association – Center for Academic Success",
    category: "Education",
    description: "Structured academic support program helping Sarasota County students strengthen school performance and learning skills.",
    location: "509 Collins Road, Nokomis, FL 34275",
    tag: "K–12 academic support",
    phone: "941-483-3338",
    hours: "Afterschool program: Monday–Friday, 2:30 PM–5:30 PM. Confirm current enrollment and schedule.",
    services: "Teacher-led academic instruction, homework and school-project support, reading curriculum, and one-on-one support for students with IEPs when needed.",
    eligibility: "Serves K–12 students from Sarasota County schools. The organization lists scholarship options and transportation from selected schools; check current enrollment details.",
    website: "https://www.laurelcivic.org/youth-programs",
    source: "https://www.laurelcivic.org/youth-programs",
    verification: "Official organization website reviewed",
    lastVerified: "December 14, 2026",
  },
  {
    name: "Rotary Futures College Resource Center",
    category: "Education",
    description: "Helps students explore college, technical and vocational training, financial aid, and scholarships.",
    location: "Venice High School, 1 Indian Avenue, Venice, FL 34285",
    tag: "College & scholarship guidance",
    phone: "941-480-3178",
    hours: "Contact the center for current student appointment hours.",
    services: "College planning, technical and vocational school planning, FAFSA assistance, school applications, SAT/ACT preparation for Venice High School students, scholarship information, résumé and essay writing.",
    eligibility: "Services include support for Venice High School students; contact the center to confirm eligibility for specific services.",
    website: "https://rotaryfutures.org/",
    source: "https://rotaryfutures.org/students/scholarships/",
    verification: "Official Rotary Futures website reviewed",
    lastVerified: "December 14, 2026",
  },
  {
    name: "State College of Florida Collegiate School – Venice",
    category: "Education",
    description: "Tuition-free public charter high school offering students a pathway to earn a high school diploma while accessing college-level learning opportunities.",
    location: "8000 S. Tamiami Trail, Building 800, Venice, FL 34293",
    tag: "Public charter high school",
    phone: "941-408-1430",
    hours: "School-day and office hours vary. Contact the school for current information.",
    services: "High school education and access to college-campus learning resources. Contact the school for current program details.",
    eligibility: "Public charter school for grades 9–12. Admissions and enrollment procedures are managed by the school.",
    website: "https://scfcs.scf.edu/venice/contact/",
    source: "https://scfcs.scf.edu/venice/contact/",
    verification: "Official school website reviewed",
    lastVerified: "December 14, 2026",
  },
  // Jobs and careers resources researched from organization sources.
  {
    name: "CareerSource Suncoast",
    category: "Jobs & Careers",
    description: "Workforce development organization connecting job seekers with career coaching, training, and employers.",
    location: "3660 N Washington Boulevard, Sarasota, FL 34234",
    tag: "Career coaching & job search",
    phone: "941-358-4200",
    hours: "Center hours and appointment availability vary. Check the official website before visiting.",
    services: "Career coaching, job-search assistance, résumé support, interview preparation, training opportunities, and employer connections.",
    eligibility: "Services and training eligibility vary by program. Contact CareerSource Suncoast to discuss available services and requirements.",
    website: "https://careersourcesuncoast.com/",
    source: "https://careersourcesuncoast.com/",
    verification: "Official organization website reviewed",
    lastVerified: "December 14, 2026",
  },
  {
    name: "Goodwill Manasota – North Port Job Connection",
    category: "Jobs & Careers",
    description: "Provides free employment assistance to help people prepare for and find work.",
    location: "14879 S Tamiami Trail, North Port, FL 34287",
    tag: "Job search & placement",
    phone: "941-429-3464",
    hours: "Contact the location for current Job Connection hours.",
    services: "Résumé writing, interview preparation, job leads, job placement support, and employment resources.",
    eligibility: "Published Job Connection information lists services for people age 16 and older. Confirm current age and program requirements directly.",
    website: "https://experiencegoodwill.org/",
    source: "https://experiencegoodwill.org/job-connection/",
    verification: "Official organization website reviewed; confirm current location-specific availability",
    lastVerified: "December 14, 2026",
  },
  {
    name: "Florida Vocational Rehabilitation – Venice",
    category: "Jobs & Careers",
    description: "Helps eligible people with disabilities prepare for, obtain, and maintain employment.",
    location: "871 Venetia Bay Boulevard, Suite 220, Venice, FL 34285",
    tag: "Disability employment support",
    phone: "941-882-7730",
    hours: "Contact the office for current hours and appointment availability.",
    services: "Employment planning, career assessments, vocational training support, and workplace-related services for eligible clients.",
    eligibility: "For people with disabilities who meet program eligibility requirements. An application and assessment may be required.",
    website: "https://www.rehabworks.org/",
    source: "https://www.rehabworks.org/",
    verification: "Official Florida Vocational Rehabilitation website reviewed; confirm local office details",
    lastVerified: "December 14, 2026",
  },
  {
    name: "Women's Resource Center – Venice",
    category: "Jobs & Careers",
    description: "Provides programs and support that help women work toward career goals and financial stability.",
    location: "530 US-41 Bypass South, Suite 5A, Venice, FL 34285",
    tag: "Career development",
    phone: "941-485-9724",
    hours: "Contact the organization for current program schedules and appointments.",
    services: "Career-related support, resource advising, and programs supporting women's economic stability.",
    eligibility: "Programs are designed to support women. Contact the center for current enrollment and eligibility details.",
    website: "https://www.mywrc.org/",
    source: "https://www.mywrc.org/",
    verification: "Official organization website reviewed; confirm current program availability",
    lastVerified: "December 14, 2026",
  },
  {
    name: "Suncoast Technical College",
    category: "Jobs & Careers",
    description: "Offers career and technical education programs designed to help students prepare for employment or advance their skills.",
    location: "4748 S Beneva Road, Sarasota, FL 34233",
    tag: "Career & technical training",
    phone: "941-924-1365",
    hours: "Campus and program schedules vary. Check the official website.",
    services: "Career and technical education in areas such as healthcare, construction, business, technology, and hospitality, along with adult education programs.",
    eligibility: "Admission, age, and program requirements vary by course. Review the current program catalog and admissions information.",
    website: "https://www.sarasotacountyschools.net/suncoasttechnicalcollege",
    source: "https://www.sarasotacountyschools.net/suncoasttechnicalcollege",
    verification: "Official college website reviewed",
    lastVerified: "December 14, 2026",
  },
  {
    name: "Jobs Etc Employment and Training Center",
    category: "Jobs & Careers",
    description: "Local employment and training resource listed for Venice-area job seekers.",
    location: "897 E Venice Avenue, Venice, FL 34285",
    tag: "Employment referrals",
    phone: "941-486-2682",
    hours: "Current operating status and hours need confirmation.",
    services: "Employment and training assistance; confirm current services directly before relying on this listing.",
    eligibility: "Not confirmed. Contact the organization or CareerSource Suncoast to verify whether this location is currently operating and who it serves.",
    website: "https://careersourcesuncoast.com/",
    source: "https://careersourcesuncoast.com/",
    verification: "Needs additional verification; location and current services not confirmed",
    lastVerified: "December 14, 2026",
  },
  // Youth and family resources.
  {
    name: "Robert and Joan Lee Boys & Girls Club",
    category: "Youth & Families",
    description: "Provides young people with a supportive place to learn, build skills, and participate in enriching activities.",
    location: "920 Gulf Coast Boulevard, Venice, FL",
    tag: "After-school & teen programs",
    phone: "941-485-7050",
    hours: "Program schedules vary by season. Contact the club for current hours and enrollment.",
    services: "After-school programs, academic support, arts, technology, leadership development, and teen opportunities.",
    eligibility: "Programs are for children and teens. Age ranges, membership, and enrollment requirements vary by program.",
    website: "https://bgcsdc.org/our-clubs/venice/robert-and-joan-lee-club",
    source: "https://bgcsdc.org/our-clubs/venice/robert-and-joan-lee-club",
    verification: "Official club page reviewed; confirm current program availability",
    lastVerified: "December 14, 2026",
  },
  {
    name: "Children First – Venice",
    category: "Youth & Families",
    description: "Supports young children and families through early childhood education and family-centered services.",
    location: "800 Gulf Coast Boulevard, Venice, FL",
    tag: "Early learning & family support",
    phone: "941-953-3877",
    hours: "Program schedules and office hours vary. Contact Children First before visiting.",
    services: "Early learning, Head Start, family advocacy, and support for young children and caregivers.",
    eligibility: "Program eligibility varies by service. Contact Children First for current age, income, and enrollment requirements.",
    website: "https://childrenfirst.org/",
    source: "https://childrenfirst.org/",
    verification: "Official organization website reviewed; confirm Venice site details",
    lastVerified: "December 14, 2026",
  },
  {
    name: "Laurel Civic Association – Youth Programs",
    category: "Youth & Families",
    description: "Offers educational and enrichment opportunities for children and teens in the Laurel community.",
    location: "509 Collins Road, Nokomis, FL 34275",
    tag: "Academic & youth enrichment",
    phone: "941-483-3338",
    hours: "Program schedules vary. Contact the association for current after-school and summer schedules.",
    services: "K–12 academic support, teen empowerment, summer programs, and STEM activities.",
    eligibility: "Programs serve school-age children and teens. Confirm enrollment, age, and participation requirements directly.",
    website: "https://www.laurelcivic.org/youth-programs",
    source: "https://www.laurelcivic.org/youth-programs",
    verification: "Official youth programs page reviewed",
    lastVerified: "December 14, 2026",
  },
  {
    name: "The Twig Cares",
    category: "Youth & Families",
    description: "Provides practical support and connection opportunities for young people in foster care and those transitioning toward adulthood.",
    location: "826 Pinebrook Road, Venice, FL",
    tag: "Foster youth support",
    phone: "941-220-7958",
    hours: "Monthly shopping and gathering schedules vary. Contact the organization for current dates.",
    services: "Monthly shopping opportunities for eligible children in foster care and Twig Connects gatherings for young adults ages 15–21.",
    eligibility: "Services are intended for children in foster care and eligible young people. Contact The Twig Cares for participation requirements.",
    website: "https://www.thetwigcares.com/",
    source: "https://www.thetwigcares.com/",
    verification: "Official organization website reviewed; confirm current program dates",
    lastVerified: "December 14, 2026",
  },
  {
    name: "SKY Family YMCA – Venice",
    category: "Youth & Families",
    description: "Offers community programs that help children, teens, and families stay active and connected.",
    location: "701 Center Road, Venice, FL",
    tag: "Youth sports & family activities",
    phone: "941-492-9622",
    hours: "Facility and program schedules vary. Check the YMCA website before visiting.",
    services: "Family recreation, youth sports, camps, and activities for children and teens.",
    eligibility: "Membership, registration, fees, and financial assistance options vary by program. Contact the YMCA for details.",
    website: "https://www.ymcasuncoast.org/",
    source: "https://www.ymcasuncoast.org/",
    verification: "Official YMCA Suncoast website reviewed; confirm current Venice program and facility details",
    lastVerified: "December 14, 2026",
  }
];

const validPaths = ["/", "/explore", "/saved", "/about"];

function App() {
  const [path, setPath] = useState(() => {
    const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
    return validPaths.includes(currentPath) ? currentPath : "/";
  });
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedResource, setSelectedResource] = useState(null);
  const [savedResources, setSavedResources] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("waymark-saved") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("waymark-saved", JSON.stringify(savedResources));
  }, [savedResources]);

  // Keep the page in sync when visitors use the browser's Back and Forward buttons.
  useEffect(() => {
    function handlePopState() {
      const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
      setPath(validPaths.includes(currentPath) ? currentPath : "/");
      setMenuOpen(false);
      setSelectedResource(null);
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  function navigate(nextPath) {
    if (!validPaths.includes(nextPath)) return;

    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, "", nextPath);
    }

    setPath(nextPath);
    setMenuOpen(false);
    setSelectedResource(null);
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function handleNavClick(event, nextPath) {
    event.preventDefault();
    navigate(nextPath);
  }

  function toggleSaved(name) {
    setSavedResources((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name]
    );
  }

  const filteredResources = useMemo(() => {
    return resources.filter((resource) => {
      const matchesSearch =
        `${resource.name} ${resource.category} ${resource.description} ${resource.location}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All" || resource.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const savedResourceList = resources.filter((resource) =>
    savedResources.includes(resource.name)
  );

  function chooseCategory(category) {
    setActiveCategory(category);
    setSearch("");
    navigate("/explore");
  }

  function renderResourceCard(resource) {
    const isSaved = savedResources.includes(resource.name);

    return (
      <article className="resource-card" key={resource.name}>
        <div className="resource-card-top">
          <span className="resource-tag">{resource.tag}</span>
          <span className="resource-arrow">
            <ExternalLink size={17} />
          </span>
        </div>
        <h3>{resource.name}</h3>
        <p>{resource.description}</p>
        <div className="resource-location">
          <MapPin size={15} />
          {resource.location}
        </div>
        <span className="resource-category">{resource.category}</span>

        <div className="resource-actions">
          <button
            className="details-button"
            onClick={() => setSelectedResource(resource)}
          >
            View details <ArrowRight size={15} />
          </button>

          <button
            className={isSaved ? "save-button saved" : "save-button"}
            onClick={() => toggleSaved(resource.name)}
            aria-label={
              isSaved
                ? `Remove ${resource.name} from saved resources`
                : `Save ${resource.name}`
            }
          >
            <Bookmark size={17} fill={isSaved ? "currentColor" : "none"} />
            {isSaved ? "Saved" : "Save"}
          </button>
        </div>
      </article>
    );
  }

  function renderResourceDirectory(showHeading = true) {
    return (
      <>
        {showHeading && (
          <div className="section-heading resource-heading">
            <div>
              <div className="eyebrow">COMMUNITY DIRECTORY</div>
              <h2>Explore community resources</h2>
              <p>Find organizations and programs in your community.</p>
            </div>
          </div>
        )}

        <form
          className="search-bar directory-search"
          onSubmit={(event) => event.preventDefault()}
        >
          <Search size={21} />
          <input
            type="search"
            placeholder="Search by name, service, or location..."
            aria-label="Search community resources"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          {search && (
            <button type="button" onClick={() => setSearch("")}>
              Clear
            </button>
          )}
        </form>

        <div className="filter-row">
          <button
            className={activeCategory === "All" ? "filter active" : "filter"}
            onClick={() => setActiveCategory("All")}
          >
            All resources
          </button>
          {categories.map((category) => (
            <button
              key={category.name}
              className={
                activeCategory === category.name ? "filter active" : "filter"
              }
              onClick={() => setActiveCategory(category.name)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="results-label">
          <span>
            Showing <strong>{filteredResources.length}</strong>{" "}
            {filteredResources.length === 1 ? "resource" : "resources"}
          </span>
          {(activeCategory !== "All" || search) && (
            <button
              className="clear-filter"
              onClick={() => {
                setActiveCategory("All");
                setSearch("");
              }}
            >
              Clear filters
            </button>
          )}
        </div>

        {filteredResources.length > 0 ? (
          <div className="resource-grid">
            {filteredResources.map((resource) => renderResourceCard(resource))}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={30} />
            <h3>No resources found</h3>
            <p>Try another search or select a different category.</p>
            <button
              className="primary-button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
            >
              Clear search
            </button>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="website">
      <header className="navbar">
        <a
          className="brand"
          href="/"
          onClick={(event) => handleNavClick(event, "/")}
          aria-label="Waymark home"
        >
          <span className="brand-icon">
            <Compass size={25} strokeWidth={2.2} />
          </span>
          <span className="brand-name">Waymark</span>
        </a>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a
            href="/"
            className={path === "/" ? "active" : ""}
            onClick={(event) => handleNavClick(event, "/")}
          >
            Home
          </a>
          <a
            href="/explore"
            className={path === "/explore" ? "active" : ""}
            onClick={(event) => handleNavClick(event, "/explore")}
          >
            Explore
          </a>
          <a
            href="/saved"
            className={path === "/saved" ? "active" : ""}
            onClick={(event) => handleNavClick(event, "/saved")}
          >
            Saved
          </a>
          <a
            href="/about"
            className={path === "/about" ? "active" : ""}
            onClick={(event) => handleNavClick(event, "/about")}
          >
            About
          </a>
          <a
            className="nav-cta"
            href="/explore"
            onClick={(event) => handleNavClick(event, "/explore")}
          >
            Find support <ArrowRight size={16} />
          </a>
        </nav>
      </header>

      <main>
        {path === "/" && (
          <>
            <section className="hero" id="home">
              <div className="hero-content">
                <div className="eyebrow">
                  <span className="eyebrow-dot" />
                  YOUR COMMUNITY, CONNECTED
                </div>

                <h1>
                  Find your way to
                  <br />
                  <span>what matters.</span>
                </h1>

                <p className="hero-description">
                  Discover local resources, community programs, and
                  opportunities that help you and your family thrive.
                </p>

                <form
                  className="search-bar"
                  onSubmit={(event) => {
                    event.preventDefault();
                    navigate("/explore");
                  }}
                >
                  <Search size={21} />
                  <input
                    type="search"
                    placeholder="What are you looking for?"
                    aria-label="Search community resources"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                  <button type="submit">Search</button>
                </form>

                <div className="hero-note">
                  <MapPin size={15} />
                  Connecting communities across Sarasota County
                </div>
              </div>

              <div className="hero-art" aria-hidden="true">
                <div className="art-circle circle-one" />
                <div className="art-circle circle-two" />
                <div className="art-card">
                  <div className="art-card-icon">
                    <HandHeart size={37} />
                  </div>
                  <div className="art-card-title">
                    A little help goes a long way.
                  </div>
                  <div className="art-card-text">
                    Making community support easier to find.
                  </div>
                  <div className="art-card-line" />
                  <div className="art-card-line short" />
                </div>
                <div className="floating-icon floating-one">
                  <House size={23} />
                </div>
                <div className="floating-icon floating-two">
                  <BookOpen size={23} />
                </div>
                <div className="floating-icon floating-three">
                  <HeartPulse size={23} />
                </div>
              </div>
            </section>

            <section className="category-section section-container">
              <div className="section-heading">
                <div>
                  <div className="eyebrow">EXPLORE YOUR OPTIONS</div>
                  <h2>What do you need help with?</h2>
                  <p>
                    Start with a category to find resources that fit your
                    needs.
                  </p>
                </div>
                <button
                  className="text-link"
                  onClick={() => chooseCategory("All")}
                >
                  View all resources <ArrowRight size={17} />
                </button>
              </div>

              <div className="category-grid">
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      className="category-card"
                      key={category.name}
                      onClick={() => chooseCategory(category.name)}
                    >
                      <span className="category-icon">
                        <Icon size={24} strokeWidth={1.8} />
                      </span>
                      <span className="category-name">{category.name}</span>
                      <span className="category-description">
                        {category.description}
                      </span>
                      <ArrowRight className="category-arrow" size={18} />
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="resource-section">
              <div className="section-container">
                <div className="section-heading resource-heading">
                  <div>
                    <div className="eyebrow">START HERE</div>
                    <h2>Community resources</h2>
                    <p>
                      Browse the directory to discover available support.
                    </p>
                  </div>
                  <button
                    className="text-link"
                    onClick={() => navigate("/explore")}
                  >
                    Explore all <ArrowRight size={17} />
                  </button>
                </div>
                <div className="resource-grid">
                  {resources.map((resource) => renderResourceCard(resource))}
                </div>
              </div>
            </section>
          </>
        )}

        {path === "/explore" && (
          <section className="resource-section page-section">
            <div className="section-container">
              <div className="page-intro">
                <div className="eyebrow">FIND WHAT YOU NEED</div>
                <h1>Explore resources</h1>
                <p>
                  Search community services and narrow your results by
                  category.
                </p>
              </div>
              {renderResourceDirectory(false)}
            </div>
          </section>
        )}

        {path === "/saved" && (
          <section className="resource-section page-section">
            <div className="section-container">
              <div className="page-intro">
                <div className="eyebrow">YOUR SHORTLIST</div>
                <h1>Saved resources</h1>
                <p>
                  Keep useful community resources together so you can find
                  them again.
                </p>
              </div>

              {savedResourceList.length > 0 ? (
                <div className="resource-grid">
                  {savedResourceList.map((resource) => renderResourceCard(resource))}
                </div>
              ) : (
                <div className="empty-state">
                  <Bookmark size={30} />
                  <h3>No saved resources yet</h3>
                  <p>
                    When you find a useful resource, select Save and it will
                    appear here.
                  </p>
                  <button
                    className="primary-button"
                    onClick={() => navigate("/explore")}
                  >
                    Explore resources
                  </button>
                </div>
              )}
            </div>
          </section>
        )}

        {path === "/about" && (
          <section className="about-section page-section section-container">
            <div className="about-icon">
              <Compass size={35} />
            </div>
            <div className="about-copy">
              <div className="eyebrow">ABOUT WAYMARK</div>
              <h1>Finding support should be simple.</h1>
              <p>
                Waymark is designed to make community resources easier to
                discover, understand, and access. Our goal is to help people
                find their next step with confidence.
              </p>
              <h2>Our information standards</h2>
              <p>
                Resource information should be checked against the
                organization’s official website or another reliable source.
                Listings should show when information was last reviewed.
                Visitors should contact the organization directly to confirm
                current availability, eligibility, services, and hours.
              </p>
              <p>
                Waymark is a directory, not a service provider. We cannot
                guarantee that a listed program has openings or can meet
                every visitor’s needs.
              </p>
              <button
                className="primary-button"
                onClick={() => navigate("/explore")}
              >
                Explore resources <ArrowRight size={17} />
              </button>
            </div>
          </section>
        )}

        {selectedResource && (
          <div
            className="modal-overlay"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedResource(null);
              }
            }}
          >
            <section
              className="resource-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="resource-modal-title"
            >
              <button
                className="modal-close"
                onClick={() => setSelectedResource(null)}
                aria-label="Close resource details"
              >
                <X size={21} />
              </button>

              <span className="resource-tag">
                {selectedResource.category}
              </span>

              <h2 id="resource-modal-title">{selectedResource.name}</h2>
              <p>{selectedResource.description}</p>

              <div className="modal-location">
                <MapPin size={17} />
                {selectedResource.location}
              </div>

              {selectedResource.phone && (
                <p><strong>Phone:</strong> {selectedResource.phone}</p>
              )}
              {selectedResource.hours && (
                <p><strong>Hours:</strong> {selectedResource.hours}</p>
              )}
              {selectedResource.services && (
                <p><strong>Services:</strong> {selectedResource.services}</p>
              )}
              {selectedResource.eligibility && (
                <p><strong>Eligibility / notes:</strong> {selectedResource.eligibility}</p>
              )}
              {selectedResource.website && (
                <p>
                  <a href={selectedResource.website} target="_blank" rel="noreferrer">
                    Visit organization website <ExternalLink size={14} />
                  </a>
                </p>
              )}

              <div className="verification-note">
                <strong>{selectedResource.verification || "Verification status"}:</strong>{" "}
                {selectedResource.verification
                  ? `${selectedResource.verification}. Last reviewed ${selectedResource.lastVerified}.`
                  : "Contact the organization to confirm current information."}
                {" "}Hours, availability, and eligibility can change. Confirm details directly before visiting.
                {selectedResource.source && (
                  <>{" "} <a href={selectedResource.source} target="_blank" rel="noreferrer">View information source</a>.</>
                )}
              </div>

              <button
                className="primary-button"
                onClick={() => setSelectedResource(null)}
              >
                Close details
              </button>
            </section>
          </div>
        )}
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <a
            className="brand footer-brand"
            href="/"
            onClick={(event) => handleNavClick(event, "/")}
          >
            <span className="brand-icon">
              <Compass size={22} />
            </span>
            <span className="brand-name">Waymark</span>
          </a>
          <p>Find your way to what matters.</p>
          <span className="footer-copy">
            © {new Date().getFullYear()} Waymark. Community starts here.
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
