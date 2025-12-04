import { Droplets, FlaskConical, Leaf, HardHat, Anchor } from 'lucide-react';
import Image1 from '../assets/Image-1.jpeg';
import Image2 from '../assets/Image-2.jpeg';
import Image3 from '../assets/Image-3.jpeg';
import Image4 from '../assets/Image-4.jpeg';
import Image5 from '../assets/Image-5.jpeg';

export const COMPANY_INFO = {
  name: "Darew Ventures Limited",
  address: "48 Airport Road, Warri, Delta State, Nigeria",
  phones: ["+2348023195056", "+2348064296283"],
  emails: ["info@darewchem.com.ng", "darewoffice@gmail.com", "darewventures@gmail.com"],
  founded: 1995,
  incorporated: 2008,
  description: "Darew Ventures Limited is a wholly indigenous oilfield service company, incorporated in 2008 to provide first class quality and excellent services to the Nigerian oil and gas industry."
};

export const SERVICES = [
  {
    id: "production-chemicals",
    title: "Production Chemicals",
    icon: Droplets,
    description: "Import and market a wide range of production chemicals and completion fluids for the Oil & Gas industry.",
    details: "Demulsifiers, Paraffin/Wax Dispersants, Pour Point Depressants, Corrosion Inhibitors, Scale Inhibitors, Microbiocides, Oil-Slick Dispersant, Rig Wash and Degreaser, Antifoam/Defoamer.",
    image: Image1
  },
  {
    id: "drilling-chemicals",
    title: "Drilling Chemicals",
    icon: FlaskConical,
    description: "Stock a wide range of imported drilling chemicals and alternative indigenous products.",
    details: "Primary Emulsifier, Secondary Emulsifier, Wetting Agent, Oil Mud Thinner, Bentonite (Gel), and processed clay additives for WBM systems.",
    image: Image2
  },
  {
    id: "petrochemical-products",
    title: "Petrochemical Products",
    icon: Anchor, // Using Anchor as proxy for Marine/Industrial
    description: "Major dealer and distributor of a wide variety of lubricating oils and greases.",
    details: "Shell lube oils (Vivo Energy), Total lubricants, Mobil lube oils. Industrial Solvents: Paraffin Solvents, Xylene, Methanol, Acetone, Glycols (MEG, DEG, TEG), Isopropyl Alcohol.",
    image: Image3
  },
  {
    id: "environmental-laboratory",
    title: "Environmental & Laboratory Services",
    icon: Leaf,
    description: "Onsite laboratory services, environmental assessments, and waste treatment.",
    details: "Flowstation lab services, fumigation, wastewater/sewage treatment, tank cleaning, descaling, hydro jetting. Partnership with Petroleum Training Institute (P.T.I) and Global Laboratory Services.",
    image: Image4
  },
  {
    id: "engineering-consultancy",
    title: "Engineering Consultancy",
    icon: HardHat,
    description: "Technical manpower supply, equipment procurement, and engineering consultancy.",
    details: "Equipment rental, civil construction, process modifications, project equipment supply and integration consultancy.",
    image: Image5
  }
];

export const CORE_VALUES = [
  {
    title: "Safety First",
    description: "To place a top priority on safety in our service delivery."
  },
  {
    title: "Technical Excellence",
    description: "To provide our clients with the right technical advice and solution."
  },
  {
    title: "Client Satisfaction",
    description: "To ensure that the aspirations of our clients such as cost effectiveness, zero downtime, increased production is met."
  },
  {
    title: "Local Content",
    description: "To help position Nigeria on the path of self reliance on process chemical products and application."
  }
];

export const STATS = [
  { label: "Years Experience", value: "25+" },
  { label: "Services Offered", value: "5+" },
  { label: "Expert Professionals", value: "20+" },
  { label: "Satisfied Clients", value: "100+" } // Estimate
];
