import { useState, useRef, useEffect } from "react";

const C = {
  brick:"#8B2500", brickLight:"#B5391A", brickDark:"#5C1800",
  cream:"#FDF6EC", creamDark:"#F5E8D0", creamDeep:"#EDD9B0",
  terra:"#C4572A", warm:"#FEFAF4",
  dark:"#2C1A0E", mid:"#5C3D2E", light:"#8C6455",
  gold:"#D4A054", goldL:"#F0C878", ok:"#2D7A4F", border:"#E8D5B7",
};

/* ── All-India city list ── */
const CITIES = [
  "Agartala","Agra","Ahmedabad","Aizawl","Ajmer","Akola","Aligarh","Alappuzha","Allahabad","Alwar",
  "Amravati","Ambala","Amritsar","Anantapur","Asansol","Aurangabad","Ballari","Bareilly","Belagavi",
  "Bengaluru","Bhilai","Bhopal","Bhubaneswar","Bikaner","Bilaspur","Bokaro","Chandigarh","Chennai",
  "Coimbatore","Cuttack","Davangere","Dehradun","Delhi","Dhanbad","Dharwad","Dindigul","Durgapur",
  "Erode","Faridabad","Gangtok","Ghaziabad","Gorakhpur","Gulbarga","Guntur","Gurugram","Guwahati",
  "Gwalior","Haridwar","Hassan","Hubli","Hyderabad","Idukki","Imphal","Indore","Itanagar","Jabalpur",
  "Jaipur","Jalandhar","Jamnagar","Jamshedpur","Jhansi","Jodhpur","Jorhat","Kakinada","Kannur",
  "Kanpur","Karimnagar","Kasaragod","Khammam","Kochi","Kohima","Kollam","Kota","Kottayam",
  "Kozhikode","Kolkata","Leh","Lucknow","Ludhiana","Madurai","Malappuram","Mangaluru","Margao",
  "Meerut","Moradabad","Mumbai","Muzaffarpur","Mysuru","Nagpur","Nashik","Navi Mumbai","Nellore",
  "Nizamabad","Noida","Palakkad","Panaji","Pathanamthitta","Patna","Pondicherry","Pune","Raipur",
  "Rajkot","Ranchi","Rishikesh","Rohtak","Saharanpur","Salem","Shillong","Shimla","Siliguri",
  "Solapur","Srinagar","Surat","Thane","Thanjavur","Thiruvananthapuram","Thrissur","Tiruchirappalli",
  "Tirunelveli","Tirupati","Tirumala","Tumkur","Udaipur","Ujjain","Vadodara","Varanasi","Vellore",
  "Vijayawada","Visakhapatnam","Warangal","Wayanad",
];

/* ── Realistic room images from Unsplash ── */
const ROOM_IMGS = [
  "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=700&q=80",
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=700&q=80",
  "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=700&q=80",
  "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=700&q=80",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=700&q=80",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=700&q=80",
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=700&q=80",
  "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=700&q=80",
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=700&q=80",
  "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=700&q=80",
  "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=700&q=80",
  "https://images.unsplash.com/photo-1615873968403-89e068629265?w=700&q=80",
];

const INITIAL_PROPERTIES = [
  {
    id:1, title:"Sunrise Ladies PG", location:"Koramangala, Bengaluru", city:"Bengaluru",
    price:8500, type:"Girls", distance:0.8,
    images:[ROOM_IMGS[0],ROOM_IMGS[7],ROOM_IMGS[2]],
    description:"A comfortable, well-maintained PG exclusively for ladies. Spacious rooms, home-cooked meals, and a safe environment in the heart of Koramangala. 24/7 security with CCTV.",
    amenities:["WiFi","AC","Meals Included","Laundry","CCTV","Parking"],
    owner:{name:"Priya Nair", phone:"+91 98453 12345", email:"priya.nair@gmail.com"},
    rating:4.5, reviews:[
      {user:"Anjali M", rating:5, text:"Excellent place! Very safe and clean. The food is homely and the owner is very supportive.", date:"March 2025"},
      {user:"Sneha R", rating:4, text:"Good location, friendly atmosphere. Minor issues with hot water sometimes but overall a great stay.", date:"Jan 2025"},
    ],
  },
  {
    id:2, title:"Greenleaf Co-Living", location:"Indiranagar, Bengaluru", city:"Bengaluru",
    price:12000, type:"Common", distance:1.2,
    images:[ROOM_IMGS[4],ROOM_IMGS[5],ROOM_IMGS[9]],
    description:"Modern co-living space with premium amenities. Perfect for working professionals. High-speed fiber internet, modern kitchen, and vibrant community events every weekend.",
    amenities:["WiFi","AC","Gym","Rooftop","Meals","Study Room","Parking","CCTV"],
    owner:{name:"Rahul Menon", phone:"+91 97456 78901", email:"rahul.menon@nestnear.in"},
    rating:4.7, reviews:[
      {user:"Vikram S", rating:5, text:"Best co-living in Indiranagar! The community is great and facilities are top notch.", date:"April 2025"},
      {user:"Divya K", rating:4, text:"Great common areas. A bit pricey but worth it for the location and amenities.", date:"Feb 2025"},
    ],
  },
  {
    id:3, title:"Blue Ridge Boys Hostel", location:"HSR Layout, Bengaluru", city:"Bengaluru",
    price:7500, type:"Boys", distance:2.1,
    images:[ROOM_IMGS[1],ROOM_IMGS[3],ROOM_IMGS[10]],
    description:"Budget-friendly hostel for gents. Close to IT parks and metro. Daily housekeeping, power backup, and a friendly warden. Monthly and daily plans available.",
    amenities:["WiFi","Power Backup","TV Room","Laundry","Security"],
    owner:{name:"Suresh Kumar", phone:"+91 94456 23456", email:"suresh.k@gmail.com"},
    rating:4.1, reviews:[{user:"Arun P", rating:4, text:"Good budget option. Clean rooms and friendly staff. Food could be better.", date:"March 2025"}],
  },
  {
    id:4, title:"Harmony Home PG", location:"Ernakulam, Kochi", city:"Kochi",
    price:7000, type:"Common", distance:0.5,
    images:[ROOM_IMGS[7],ROOM_IMGS[5],ROOM_IMGS[6]],
    description:"Peaceful PG accommodation near Marine Drive. Ideal for students and working professionals. Clean, hygienic rooms with Kerala-style home food. Close to all amenities.",
    amenities:["WiFi","Meals Included","Laundry","CCTV","Parking"],
    owner:{name:"Thomas Varghese", phone:"+91 99456 34567", email:"thomas.v@gmail.com"},
    rating:4.3, reviews:[
      {user:"Nisha J", rating:4, text:"Very homely atmosphere. The owner is helpful. Good food. Central location.", date:"May 2025"},
      {user:"Rohan M", rating:5, text:"Perfect place for working professionals. Everything is well maintained.", date:"April 2025"},
    ],
  },
  {
    id:5, title:"City Heights Ladies Hostel", location:"Thiruvananthapuram", city:"Thiruvananthapuram",
    price:6500, type:"Girls", distance:1.0,
    images:[ROOM_IMGS[2],ROOM_IMGS[8],ROOM_IMGS[0]],
    description:"Safe and affordable hostel for ladies in Trivandrum city. Well-connected to colleges and offices. Strict in-time policy, home-cooked meals, and daily housekeeping.",
    amenities:["WiFi","Meals","CCTV","Security","Laundry"],
    owner:{name:"Leela Krishnan", phone:"+91 98562 45678", email:"leela.k@gmail.com"},
    rating:4.4, reviews:[{user:"Meera S", rating:5, text:"Excellent hostel. Very safe and hygienic. The owner is like a mother.", date:"May 2025"}],
  },
  {
    id:6, title:"Urban Den Co-Living", location:"Madhapur, Hyderabad", city:"Hyderabad",
    price:11000, type:"Boys", distance:0.3,
    images:[ROOM_IMGS[9],ROOM_IMGS[6],ROOM_IMGS[4]],
    description:"Premium co-living space in the heart of HITEC City. Designed for tech professionals with fast internet, work pods, and a vibrant social calendar.",
    amenities:["WiFi","AC","Gym","Work Pods","Meals","Rooftop","Security"],
    owner:{name:"Aakash Reddy", phone:"+91 97345 56789", email:"aakash.r@urbanden.in"},
    rating:4.6, reviews:[{user:"Kiran T", rating:5, text:"Amazing place! The work pods are fantastic for remote workers. Highly recommend.", date:"April 2025"}],
  },
  {
    id:7, title:"Maple Grove PG", location:"Thrissur", city:"Thrissur",
    price:6800, type:"Common", distance:1.5,
    images:[ROOM_IMGS[3],ROOM_IMGS[11],ROOM_IMGS[7]],
    description:"A serene PG in Thrissur with well-ventilated rooms and lush surroundings. For students of nearby colleges. Nutritious meals, power backup, and a reading room.",
    amenities:["WiFi","Meals","Power Backup","Reading Room","Laundry"],
    owner:{name:"Jose Mathew", phone:"+91 94345 67890", email:"jose.m@gmail.com"},
    rating:4.2, reviews:[{user:"Ananya C", rating:4, text:"Nice and peaceful environment. Good for studying. Food is very good.", date:"March 2025"}],
  },
  {
    id:8, title:"The Nest Premium PG", location:"Bandra, Mumbai", city:"Mumbai",
    price:18000, type:"Common", distance:0.4,
    images:[ROOM_IMGS[5],ROOM_IMGS[9],ROOM_IMGS[4]],
    description:"Luxury PG in Bandra West with sea views. Premium finishes, chef-prepared meals, concierge services, and a rooftop lounge. For those who want the best.",
    amenities:["WiFi","AC","Sea View","Chef Meals","Concierge","Rooftop","Gym","Parking"],
    owner:{name:"Neha Shah", phone:"+91 98200 78901", email:"neha.shah@thenest.in"},
    rating:4.8, reviews:[{user:"Arjun B", rating:5, text:"Worth every rupee. Sea views are spectacular. The food is restaurant quality.", date:"May 2025"}],
  },
  {
    id:9, title:"Scholar's Den Boys PG", location:"Anna Nagar, Chennai", city:"Chennai",
    price:7200, type:"Boys", distance:1.8,
    images:[ROOM_IMGS[10],ROOM_IMGS[1],ROOM_IMGS[3]],
    description:"Affordable and clean PG for male students and working professionals near Anna Nagar. Home-style South Indian food, quiet study environment and 24-hour water supply.",
    amenities:["WiFi","Meals","Laundry","CCTV","Study Room"],
    owner:{name:"Balaji Rajan", phone:"+91 95000 11223", email:"balaji.r@gmail.com"},
    rating:4.0, reviews:[{user:"Prasanth K", rating:4, text:"Good value for money. South Indian food is authentic. Decent internet speed.", date:"Feb 2025"}],
  },
  {
    id:10, title:"Serene Stays Hostel", location:"Koregaon Park, Pune", city:"Pune",
    price:9500, type:"Common", distance:0.6,
    images:[ROOM_IMGS[8],ROOM_IMGS[4],ROOM_IMGS[11]],
    description:"Vibrant co-living hostel in Koregaon Park. Yoga deck, shared kitchen, weekly movie nights. Walking distance to cafes and the Osho Ashram. Perfect for creative professionals.",
    amenities:["WiFi","AC","Yoga Deck","Kitchen","Parking","Security","Laundry"],
    owner:{name:"Preethi Sharma", phone:"+91 98765 44321", email:"preethi.s@sereinstays.in"},
    rating:4.5, reviews:[{user:"Lavanya T", rating:5, text:"Love the vibe here! The yoga sessions in the morning are a great start to the day.", date:"April 2025"}],
  },
];

/* ─── Reusable components ─── */
function Stars({ r, s=14 }) {
  return (
    <span style={{display:"inline-flex", gap:1, alignItems:"center"}}>
      {[1,2,3,4,5].map(i => (
        <svg key={i} width={s} height={s} viewBox="0 0 20 20" fill={i<=Math.round(r)?C.gold:C.creamDeep}>
          <path d="M10 1l2.5 5.5L18 7.5l-4 4 1 5.5L10 14l-5 3 1-5.5-4-4 5.5-1z"/>
        </svg>
      ))}
      <span style={{fontSize:12, color:C.mid, marginLeft:4}}>{r}</span>
    </span>
  );
}

function Pill({label}) {
  return <span style={{background:C.creamDark, color:C.mid, fontSize:11, padding:"3px 8px", borderRadius:20, border:`1px solid ${C.border}`}}>{label}</span>;
}

function TypeBadge({type}) {
  const bg = type==="Girls"?"#C4577A": type==="Boys"?C.brick: C.terra;
  return <span style={{background:bg, color:"#fff", fontSize:11, fontWeight:700, padding:"3px 10px", borderRadius:20}}>{type}</span>;
}

/* City autocomplete */
function CitySearch({value, onChange, placeholder="Search city or area..."}) {
  const [q, setQ] = useState(value||"");
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const ref = useRef();

  const matches = q.length>0
    ? CITIES.filter(c => c.toLowerCase().includes(q.toLowerCase())).slice(0,8)
    : [];

  useEffect(() => {
    const handler = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const select = city => { setQ(city); onChange(city); setOpen(false); };
  const clear = () => { setQ(""); onChange(""); setOpen(false); };

  return (
    <div ref={ref} style={{position:"relative", width:"100%"}}>
      <div style={{position:"relative"}}>
        <input
          value={q}
          onChange={e => { setQ(e.target.value); onChange(e.target.value); setOpen(true); }}
          onFocus={() => { setFocused(true); if(q) setOpen(true); }}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          style={{width:"100%", padding:"10px 36px 10px 12px", borderRadius:10, border:`1.5px solid ${focused?C.brick:C.border}`, background:C.cream, color:"#2C1A0E", fontSize:14, fontFamily:"Georgia, serif", boxSizing:"border-box", outline:"none"}}
        />
        {q && (
          <button onClick={clear} style={{position:"absolute", right:8, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", fontSize:16, color:C.light, lineHeight:1}}>×</button>
        )}
      </div>
      {open && matches.length>0 && (
        <div style={{position:"absolute", top:"calc(100% + 4px)", left:0, right:0, background:C.warm, border:`1px solid ${C.border}`, borderRadius:10, zIndex:200, boxShadow:"0 4px 20px rgba(139,37,0,0.12)", maxHeight:240, overflowY:"auto"}}>
          {matches.map(city => (
            <div key={city} onMouseDown={() => select(city)}
              style={{padding:"10px 14px", cursor:"pointer", fontSize:14, color:C.dark, borderBottom:`1px solid ${C.border}`}}
              onMouseEnter={e => e.target.style.background=C.creamDark}
              onMouseLeave={e => e.target.style.background="transparent"}>
              📍 {city}
            </div>
          ))}
        </div>
      )}
      {open && q.length>1 && matches.length===0 && (
        <div style={{position:"absolute", top:"calc(100% + 4px)", left:0, right:0, background:C.warm, border:`1px solid ${C.border}`, borderRadius:10, zIndex:200, padding:"12px 14px", fontSize:13, color:C.light}}>
          No cities found for "{q}"
        </div>
      )}
    </div>
  );
}

function BackHome({onClick}) {
  return (
    <button onClick={onClick}
      style={{display:"inline-flex", alignItems:"center", gap:6, background:C.warm, border:`1px solid ${C.border}`, borderRadius:8, padding:"8px 16px", color:C.mid, fontSize:13, cursor:"pointer", fontFamily:"Georgia, serif", marginBottom:20}}
      onMouseEnter={e => { e.currentTarget.style.background=C.brick; e.currentTarget.style.color="#fff"; e.currentTarget.style.borderColor=C.brick; }}
      onMouseLeave={e => { e.currentTarget.style.background=C.warm; e.currentTarget.style.color=C.mid; e.currentTarget.style.borderColor=C.border; }}>
      🏠 Back to Home
    </button>
  );
}

/* ─── Property Card ─── */
function PropertyCard({property, onClick}) {
  const [img, setImg] = useState(0);
  return (
    <div onClick={() => onClick(property)}
      style={{cursor:"pointer", background:C.warm, borderRadius:16, overflow:"hidden", border:`1px solid ${C.border}`, transition:"transform 0.2s,box-shadow 0.2s", boxShadow:"0 2px 8px rgba(139,37,0,0.07)"}}
      onMouseEnter={e => { e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow="0 8px 24px rgba(139,37,0,0.15)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="0 2px 8px rgba(139,37,0,0.07)"; }}>
      <div style={{position:"relative", height:200, overflow:"hidden", background:C.creamDeep}}>
        <img src={property.images[img]} alt={property.title}
          style={{width:"100%", height:"100%", objectFit:"cover"}}
          onError={e => e.target.src=ROOM_IMGS[0]}/>
        <div style={{position:"absolute", top:10, left:10}}><TypeBadge type={property.type}/></div>
        <div style={{position:"absolute", bottom:8, right:8, display:"flex", gap:4}}>
          {property.images.map((_,i) => (
            <button key={i} onClick={e => {e.stopPropagation(); setImg(i);}}
              style={{width:7, height:7, borderRadius:"50%", background:i===img?"#fff":"rgba(255,255,255,0.5)", border:"none", cursor:"pointer", padding:0}}/>
          ))}
        </div>
      </div>
      <div style={{padding:"14px 16px 16px"}}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:4}}>
          <h3 style={{margin:0, fontSize:15, fontWeight:700, color:C.dark}}>{property.title}</h3>
          <span style={{fontSize:16, fontWeight:700, color:C.brick, whiteSpace:"nowrap", marginLeft:8}}>
            ₹{property.price.toLocaleString()}<span style={{fontSize:10, fontWeight:400, color:C.light}}>/mo</span>
          </span>
        </div>
        <p style={{margin:"0 0 8px", fontSize:12, color:C.light}}>📍 {property.location} · {property.distance} km</p>
        <div style={{marginBottom:10}}><Stars r={property.rating}/></div>
        <div style={{display:"flex", flexWrap:"wrap", gap:5}}>
          {property.amenities.slice(0,4).map(a => <Pill key={a} label={a}/>)}
          {property.amenities.length>4 && <span style={{fontSize:11, color:C.light, alignSelf:"center"}}>+{property.amenities.length-4}</span>}
        </div>
      </div>
    </div>
  );
}

/* ─── HOME PAGE ─── */
function HomePage({onSearch, onListProperty}) {
  const [loc, setLoc] = useState("");
  const [budget, setBudget] = useState(20000);
  const [type, setType] = useState("All");

  const featured = ["Bengaluru","Mumbai","Delhi","Hyderabad","Chennai","Kochi","Pune","Thiruvananthapuram","Thrissur","Kolkata","Jaipur","Ahmedabad"];

  return (
    <div style={{fontFamily:"Georgia, serif"}}>
      {/* Hero */}
      <div style={{position:"relative", minHeight:580, display:"flex", alignItems:"center", overflow:"hidden", background:`linear-gradient(135deg, ${C.brickDark} 0%, ${C.brick} 45%, ${C.terra} 80%, #D4784A 100%)`}}>
        {/* Decorative pattern overlay */}
        <div style={{position:"absolute", inset:0, opacity:0.06, backgroundImage:"radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)", backgroundSize:"32px 32px"}}/>
        <div style={{position:"relative", zIndex:2, maxWidth:720, padding:"60px 40px 60px", color:"#fff"}}>
          <div style={{fontSize:11, letterSpacing:3, textTransform:"uppercase", color:C.goldL, marginBottom:12, fontWeight:600}}>India's Trusted PG & Hostel Platform</div>
          <h1 style={{margin:"0 0 16px", fontSize:"clamp(30px,5vw,50px)", lineHeight:1.15, fontWeight:800, textShadow:"0 2px 12px rgba(0,0,0,0.35)"}}>
            Your Next Home,<br/><span style={{color:C.goldL}}>Wherever You Go</span>
          </h1>
          <p style={{margin:"0 0 32px", fontSize:17, lineHeight:1.75, color:"rgba(255,255,255,0.88)", maxWidth:520}}>
            Discover verified PGs, hostels, and co-living spaces across every city in India. Safe, affordable stays for students and working professionals — listed by real owners.
          </p>
          {/* Search Card */}
          <div style={{background:C.warm, borderRadius:16, padding:20, display:"flex", flexWrap:"wrap", gap:12, alignItems:"flex-end", boxShadow:"0 8px 32px rgba(0,0,0,0.25)"}}>
            <div style={{flex:"2 1 200px"}}>
              <label style={{fontSize:11, color:C.light, display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:1}}>City or Area</label>
              <CitySearch value={loc} onChange={setLoc} placeholder="Type a city — e.g. Kochi, Pune…"/>
            </div>
            <div style={{flex:"1 1 150px"}}>
              <label style={{fontSize:11, color:C.light, display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:1}}>Max Budget: ₹{budget.toLocaleString()}</label>
              <input type="range" min={6500} max={30000} step={500} value={budget} onChange={e=>setBudget(+e.target.value)} style={{width:"100%", accentColor:C.brick}}/>
            </div>
            <div style={{flex:"0 0 auto"}}>
              <label style={{fontSize:11, color:C.light, display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:1}}>Type</label>
              <select value={type} onChange={e=>setType(e.target.value)} style={{padding:"10px 12px", borderRadius:10, border:`1.5px solid ${C.border}`, background:C.cream, color:C.dark, fontSize:14, fontFamily:"Georgia, serif"}}>
                {["All","Boys","Girls","Common"].map(t=><option key={t}>{t}</option>)}
              </select>
            </div>
            <button onClick={()=>onSearch({location:loc, budget, type})}
              style={{padding:"11px 28px", background:C.brick, color:"#fff", border:"none", borderRadius:10, fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"Georgia, serif"}}
              onMouseEnter={e=>e.target.style.background=C.brickLight}
              onMouseLeave={e=>e.target.style.background=C.brick}>
              Search
            </button>
          </div>
        </div>
      </div>

      {/* About */}
      <div style={{background:C.cream, padding:"60px 32px"}}>
        <div style={{maxWidth:900, margin:"0 auto", textAlign:"center"}}>
          <div style={{fontSize:11, letterSpacing:3, textTransform:"uppercase", color:C.terra, marginBottom:12}}>What is RentNest?</div>
          <h2 style={{fontSize:30, color:C.dark, marginBottom:18, fontWeight:800}}>A Home Away From Home</h2>
          <p style={{fontSize:16, lineHeight:1.8, color:C.mid, maxWidth:700, margin:"0 auto 40px"}}>
            RentNest connects students, working professionals, and travellers with verified PGs, hostels, and co-living spaces across India — from Kottayam to Kashmir. Whether you're relocating for work or studying in a new city, finding your next home is now effortless.
          </p>
          <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:20}}>
            {[
              {icon:"🏠", title:"2,400+ Properties", sub:"Verified listings nationwide"},
              {icon:"🔒", title:"100% Verified", sub:"Every owner is background-checked"},
              {icon:"💰", title:"From ₹6,500/mo", sub:"Budgets for everyone"},
              {icon:"⭐", title:"Real Reviews", sub:"Honest ratings from tenants"},
            ].map(f=>(
              <div key={f.title} style={{background:C.warm, borderRadius:14, padding:"24px 20px", border:`1px solid ${C.border}`}}>
                <div style={{fontSize:32, marginBottom:10}}>{f.icon}</div>
                <div style={{fontSize:15, fontWeight:700, color:C.dark, marginBottom:6}}>{f.title}</div>
                <div style={{fontSize:13, color:C.light}}>{f.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Browse by City */}
      <div style={{background:C.warm, padding:"60px 32px"}}>
        <div style={{maxWidth:900, margin:"0 auto"}}>
          <h2 style={{fontSize:26, color:C.dark, marginBottom:8, fontWeight:800, textAlign:"center"}}>Browse by City</h2>
          <p style={{textAlign:"center", color:C.light, marginBottom:32, fontSize:15}}>Pick your city and find the perfect stay</p>
          <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))", gap:12}}>
            {featured.map(city=>(
              <button key={city} onClick={()=>onSearch({location:city, budget:30000, type:"All"})}
                style={{padding:"13px 8px", background:C.cream, border:`1px solid ${C.border}`, borderRadius:12, color:C.dark, fontSize:14, fontWeight:600, cursor:"pointer", fontFamily:"Georgia, serif", transition:"all 0.18s"}}
                onMouseEnter={e=>{e.target.style.background=C.brick; e.target.style.color="#fff"; e.target.style.borderColor=C.brick;}}
                onMouseLeave={e=>{e.target.style.background=C.cream; e.target.style.color=C.dark; e.target.style.borderColor=C.border;}}>
                {city}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* List your property CTA */}
      <div style={{background:`linear-gradient(135deg,${C.brickDark},${C.brick})`, padding:"60px 32px", textAlign:"center"}}>
        <div style={{maxWidth:600, margin:"0 auto"}}>
          <div style={{fontSize:40, marginBottom:16}}>🏡</div>
          <h2 style={{fontSize:30, color:"#fff", marginBottom:14, fontWeight:800}}>Own a PG or Hostel?</h2>
          <p style={{fontSize:16, color:"rgba(255,255,255,0.85)", lineHeight:1.7, marginBottom:28}}>
            List your property on RentNest and reach thousands of students and working professionals looking for quality accommodation across India. Free to list, easy to manage.
          </p>
          <button onClick={onListProperty}
            style={{padding:"14px 36px", background:C.goldL, color:C.brickDark, border:"none", borderRadius:12, fontSize:16, fontWeight:700, cursor:"pointer", fontFamily:"Georgia, serif"}}
            onMouseEnter={e=>e.target.style.background=C.gold}
            onMouseLeave={e=>e.target.style.background=C.goldL}>
            List Your Property →
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── LISTINGS PAGE ─── */
function ListingsPage({allProperties, initialFilters, onViewProperty, onHome}) {
  const [loc, setLoc] = useState(initialFilters?.location||"");
  const [minP, setMinP] = useState(6500);
  const [maxP, setMaxP] = useState(initialFilters?.budget||30000);
  const [type, setType] = useState(initialFilters?.type||"All");
  const [sort, setSort] = useState("relevance");

  useEffect(()=>{
    if(initialFilters?.location) setLoc(initialFilters.location);
    if(initialFilters?.budget) setMaxP(initialFilters.budget);
    if(initialFilters?.type) setType(initialFilters.type);
  },[initialFilters]);

  const filtered = allProperties.filter(p=>{
    if(loc && !p.city.toLowerCase().includes(loc.toLowerCase()) && !p.location.toLowerCase().includes(loc.toLowerCase())) return false;
    if(p.price<minP || p.price>maxP) return false;
    if(type!=="All" && p.type!==type) return false;
    return true;
  }).sort((a,b)=>{
    if(sort==="price-asc") return a.price-b.price;
    if(sort==="price-desc") return b.price-a.price;
    if(sort==="rating") return b.rating-a.rating;
    if(sort==="distance") return a.distance-b.distance;
    return 0;
  });

  return (
    <div style={{display:"flex", minHeight:"calc(100vh - 64px)", background:C.cream, fontFamily:"Georgia, serif"}}>
      {/* Sidebar */}
      <aside style={{width:255, flexShrink:0, padding:"24px 18px", background:C.warm, borderRight:`1px solid ${C.border}`, position:"sticky", top:64, alignSelf:"flex-start", maxHeight:"calc(100vh - 64px)", overflowY:"auto"}}>
        <h3 style={{fontSize:15, fontWeight:800, color:C.dark, marginBottom:18, paddingBottom:12, borderBottom:`1px solid ${C.border}`}}>Filters</h3>

        <div style={{marginBottom:20}}>
          <label style={{fontSize:11, color:C.light, textTransform:"uppercase", letterSpacing:1, display:"block", marginBottom:7}}>City / Area</label>
          <CitySearch value={loc} onChange={setLoc} placeholder="Any city in India…"/>
        </div>

        <div style={{marginBottom:20}}>
          <label style={{fontSize:11, color:C.light, textTransform:"uppercase", letterSpacing:1, display:"block", marginBottom:7}}>Type</label>
          {["All","Boys","Girls","Common"].map(t=>(
            <label key={t} style={{display:"flex", alignItems:"center", gap:8, cursor:"pointer", fontSize:14, color:C.dark, marginBottom:8}}>
              <input type="radio" name="type" value={t} checked={type===t} onChange={()=>setType(t)} style={{accentColor:C.brick}}/>
              {t==="All"?"All Types": t==="Common"?"Common (Boys & Girls)": `${t} Only`}
            </label>
          ))}
        </div>

        <div style={{marginBottom:20}}>
          <label style={{fontSize:11, color:C.light, textTransform:"uppercase", letterSpacing:1, display:"block", marginBottom:7}}>
            Budget: ₹{minP.toLocaleString()} – ₹{maxP.toLocaleString()}
          </label>
          <span style={{fontSize:11, color:C.light}}>Min</span>
          <input type="range" min={6500} max={30000} step={500} value={minP} onChange={e=>setMinP(+e.target.value)} style={{width:"100%", accentColor:C.brick, marginBottom:6}}/>
          <span style={{fontSize:11, color:C.light}}>Max</span>
          <input type="range" min={6500} max={30000} step={500} value={maxP} onChange={e=>setMaxP(+e.target.value)} style={{width:"100%", accentColor:C.brick}}/>
        </div>

        <div style={{marginBottom:20}}>
          <label style={{fontSize:11, color:C.light, textTransform:"uppercase", letterSpacing:1, display:"block", marginBottom:7}}>Sort By</label>
          <select value={sort} onChange={e=>setSort(e.target.value)}
            style={{width:"100%", padding:"9px 10px", borderRadius:8, border:`1px solid ${C.border}`, background:C.cream, color:C.dark, fontSize:13, fontFamily:"Georgia, serif"}}>
            <option value="relevance">Most Relevant</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="distance">Nearest First</option>
          </select>
        </div>

        <button onClick={()=>{setLoc(""); setMinP(6500); setMaxP(30000); setType("All"); setSort("relevance");}}
          style={{width:"100%", padding:"9px", background:"transparent", border:`1px solid ${C.border}`, borderRadius:8, color:C.mid, fontSize:13, cursor:"pointer", fontFamily:"Georgia, serif"}}>
          Clear Filters
        </button>

        <button onClick={onHome}
          style={{width:"100%", marginTop:12, padding:"9px", background:C.brickDark, border:"none", borderRadius:8, color:"#fff", fontSize:13, cursor:"pointer", fontFamily:"Georgia, serif"}}>
          🏠 Back to Home
        </button>
      </aside>

      {/* Results */}
      <main style={{flex:1, padding:"28px"}}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20}}>
          <h2 style={{margin:0, fontSize:20, color:C.dark, fontWeight:800}}>{filtered.length} {filtered.length===1?"property":"properties"} found {loc && `in ${loc}`}</h2>
        </div>
        {filtered.length===0 ? (
          <div style={{textAlign:"center", padding:"80px 20px", color:C.light}}>
            <div style={{fontSize:48, marginBottom:16}}>🏠</div>
            <p style={{fontSize:18, fontWeight:600, color:C.mid}}>No properties match your filters</p>
            <p>Try a different city or adjust your budget</p>
            <button onClick={()=>{setLoc(""); setMinP(6500); setMaxP(30000); setType("All");}}
              style={{marginTop:16, padding:"10px 24px", background:C.brick, color:"#fff", border:"none", borderRadius:10, fontSize:14, cursor:"pointer", fontFamily:"Georgia, serif"}}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:20}}>
            {filtered.map(p=><PropertyCard key={p.id} property={p} onClick={onViewProperty}/>)}
          </div>
        )}
      </main>
    </div>
  );
}

/* ─── PROPERTY DETAIL PAGE ─── */
function PropertyDetailPage({property, onBack, onHome}) {
  const [curImg, setCurImg] = useState(0);
  const [reviews, setReviews] = useState(property.reviews);
  const [newRv, setNewRv] = useState({user:"", rating:5, text:""});
  const [msg, setMsg] = useState("");
  const [msgBox, setMsgBox] = useState(false);
  const [sent, setSent] = useState(false);

  const submitReview = () => {
    if(!newRv.user.trim() || !newRv.text.trim()) return;
    setReviews(r=>[...r, {...newRv, date:"Just now"}]);
    setNewRv({user:"", rating:5, text:""});
  };

  const sendMsg = () => {
    if(!msg.trim()) return;
    setSent(true);
    setTimeout(()=>{setSent(false); setMsg(""); setMsgBox(false);}, 3000);
  };

  return (
    <div style={{background:C.cream, minHeight:"100vh", fontFamily:"Georgia, serif"}}>
      <div style={{maxWidth:980, margin:"0 auto", padding:"28px 24px"}}>
        {/* Nav buttons */}
        <div style={{display:"flex", gap:10, marginBottom:20}}>
          <BackHome onClick={onHome}/>
          <button onClick={onBack}
            style={{display:"inline-flex", alignItems:"center", gap:6, background:C.warm, border:`1px solid ${C.border}`, borderRadius:8, padding:"8px 16px", color:C.mid, fontSize:13, cursor:"pointer", fontFamily:"Georgia, serif"}}
            onMouseEnter={e=>{e.currentTarget.style.background=C.creamDark;}}
            onMouseLeave={e=>{e.currentTarget.style.background=C.warm;}}>
            ← Back to Listings
          </button>
        </div>

        <div style={{display:"grid", gridTemplateColumns:"1fr 310px", gap:28, alignItems:"start"}}>
          {/* Left */}
          <div>
            {/* Gallery */}
            <div style={{borderRadius:16, overflow:"hidden", marginBottom:20, background:C.creamDeep}}>
              <div style={{height:380, overflow:"hidden"}}>
                <img src={property.images[curImg]} alt={property.title}
                  style={{width:"100%", height:"100%", objectFit:"cover", display:"block"}}
                  onError={e=>e.target.src=ROOM_IMGS[0]}/>
              </div>
              <div style={{display:"flex", gap:8, padding:"12px 12px", background:C.warm, borderTop:`1px solid ${C.border}`}}>
                {property.images.map((img,i)=>(
                  <img key={i} src={img} alt="" onClick={()=>setCurImg(i)}
                    style={{width:80, height:56, objectFit:"cover", borderRadius:8, cursor:"pointer", border: i===curImg?`2.5px solid ${C.brick}`:"2.5px solid transparent", opacity:i===curImg?1:0.6, transition:"all 0.2s"}}
                    onError={e=>e.target.src=ROOM_IMGS[i%ROOM_IMGS.length]}/>
                ))}
              </div>
            </div>

            {/* Info */}
            <div style={{background:C.warm, borderRadius:14, padding:"20px 22px", marginBottom:18, border:`1px solid ${C.border}`}}>
              <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8}}>
                <h1 style={{margin:0, fontSize:23, fontWeight:800, color:C.dark}}>{property.title}</h1>
                <TypeBadge type={property.type}/>
              </div>
              <p style={{color:C.light, margin:"0 0 10px", fontSize:14}}>📍 {property.location} · {property.distance} km from centre</p>
              <div style={{display:"flex", alignItems:"center", gap:16, marginBottom:16}}>
                <Stars r={property.rating} s={16}/>
                <span style={{fontSize:13, color:C.light}}>({reviews.length} reviews)</span>
                <span style={{fontSize:22, fontWeight:800, color:C.brick}}>₹{property.price.toLocaleString()}<span style={{fontSize:13, fontWeight:400, color:C.light}}>/month</span></span>
              </div>
              <p style={{fontSize:15, lineHeight:1.75, color:property.description?C.mid:C.light, margin:0, fontStyle:property.description?"normal":"italic"}}>{property.description||"No description provided. Contact the owner for more details."}</p>
            </div>

            {/* Amenities */}
            <div style={{background:C.warm, borderRadius:14, padding:"18px 22px", marginBottom:18, border:`1px solid ${C.border}`}}>
              <h3 style={{margin:"0 0 12px", color:C.dark, fontSize:15, fontWeight:700}}>Amenities</h3>
              <div style={{display:"flex", flexWrap:"wrap", gap:8}}>
                {property.amenities.map(a=><Pill key={a} label={a}/>)}
              </div>
            </div>

            {/* Reviews */}
            <div style={{background:C.warm, borderRadius:14, padding:"20px 22px", border:`1px solid ${C.border}`}}>
              <h3 style={{margin:"0 0 16px", color:C.dark, fontSize:15, fontWeight:700}}>Reviews ({reviews.length})</h3>
              {reviews.map((rv,i)=>(
                <div key={i} style={{paddingBottom:14, marginBottom:14, borderBottom:i<reviews.length-1?`1px solid ${C.border}`:"none"}}>
                  <div style={{display:"flex", justifyContent:"space-between", marginBottom:6}}>
                    <div style={{display:"flex", alignItems:"center", gap:8}}>
                      <div style={{width:32, height:32, borderRadius:"50%", background:C.creamDeep, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:C.brick}}>
                        {rv.user[0]}
                      </div>
                      <span style={{fontWeight:700, color:C.dark, fontSize:14}}>{rv.user}</span>
                    </div>
                    <span style={{fontSize:12, color:C.light}}>{rv.date}</span>
                  </div>
                  <Stars r={rv.rating} s={12}/>
                  <p style={{margin:"8px 0 0", fontSize:14, color:C.mid, lineHeight:1.6}}>{rv.text}</p>
                </div>
              ))}
              {/* Add Review */}
              <div style={{marginTop:20, paddingTop:16, borderTop:`1px solid ${C.border}`}}>
                <h4 style={{margin:"0 0 12px", fontSize:14, fontWeight:700, color:C.dark}}>Write a Review</h4>
                <input value={newRv.user} onChange={e=>setNewRv(r=>({...r,user:e.target.value}))} placeholder="Your name"
                  style={{width:"100%", padding:"9px 12px", marginBottom:10, borderRadius:8, border:`1px solid ${C.border}`, fontSize:14, background:C.cream, fontFamily:"Georgia, serif", boxSizing:"border-box"}}/>
                <div style={{display:"flex", gap:4, marginBottom:10}}>
                  {[1,2,3,4,5].map(s=>(
                    <button key={s} onClick={()=>setNewRv(r=>({...r,rating:s}))}
                      style={{background:"none", border:"none", cursor:"pointer", fontSize:24, color:s<=newRv.rating?C.gold:C.creamDeep, padding:0}}>★</button>
                  ))}
                </div>
                <textarea value={newRv.text} onChange={e=>setNewRv(r=>({...r,text:e.target.value}))} placeholder="Share your experience…" rows={3}
                  style={{width:"100%", padding:"9px 12px", marginBottom:10, borderRadius:8, border:`1px solid ${C.border}`, fontSize:14, background:C.cream, resize:"vertical", fontFamily:"Georgia, serif", boxSizing:"border-box"}}/>
                <button onClick={submitReview}
                  style={{padding:"10px 22px", background:C.brick, color:"#fff", border:"none", borderRadius:8, fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"Georgia, serif"}}>
                  Submit Review
                </button>
              </div>
            </div>
          </div>

          {/* Right — Owner sticky card */}
          <div style={{position:"sticky", top:80}}>
            <div style={{background:C.warm, borderRadius:14, padding:"22px", border:`2px solid ${C.brickLight}`}}>
              <h3 style={{margin:"0 0 16px", fontSize:15, fontWeight:800, color:C.dark, borderBottom:`1px solid ${C.border}`, paddingBottom:12}}>Contact Owner</h3>
              <div style={{display:"flex", alignItems:"center", gap:12, marginBottom:16}}>
                <div style={{width:48, height:48, borderRadius:"50%", background:C.creamDeep, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, fontWeight:800, color:C.brick}}>
                  {property.owner.name[0]}
                </div>
                <div>
                  <p style={{margin:0, fontWeight:700, color:C.dark, fontSize:15}}>{property.owner.name}</p>
                  <p style={{margin:0, fontSize:12, color:C.light}}>Property Owner</p>
                </div>
              </div>

              <a href={`tel:${property.owner.phone.replace(/\s+/g,"")}`}
                style={{display:"flex", alignItems:"center", gap:10, padding:"12px 14px", background:C.cream, borderRadius:10, textDecoration:"none", marginBottom:8, border:`1px solid ${C.border}`, cursor:"pointer"}}>
                <span style={{fontSize:18}}>📞</span>
                <div>
                  <p style={{margin:0, fontSize:11, color:C.light}}>Tap to call / save contact</p>
                  <p style={{margin:0, fontSize:15, fontWeight:700, color:C.brick, letterSpacing:1, fontFamily:"'Courier New', Courier, monospace"}}>{property.owner.phone}</p>
                </div>
              </a>
              <a href={`mailto:${property.owner.email}`}
                style={{display:"flex", alignItems:"center", gap:10, padding:"12px 14px", background:C.cream, borderRadius:10, textDecoration:"none", marginBottom:14, border:`1px solid ${C.border}`}}>
                <span style={{fontSize:18}}>✉️</span>
                <div>
                  <p style={{margin:0, fontSize:11, color:C.light}}>Email</p>
                  <p style={{margin:0, fontSize:14, fontWeight:700, color:C.brick}}>{property.owner.email}</p>
                </div>
              </a>

              {!msgBox ? (
                <button onClick={()=>setMsgBox(true)}
                  style={{width:"100%", padding:"13px", background:C.brick, color:"#fff", border:"none", borderRadius:10, fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"Georgia, serif", marginBottom:8}}>
                  Send Message
                </button>
              ) : (
                <div>
                  <textarea value={msg} onChange={e=>setMsg(e.target.value)}
                    placeholder={`Hi ${property.owner.name}, I'm interested in your PG…`}
                    rows={4}
                    style={{width:"100%", padding:"10px 12px", borderRadius:10, border:`1.5px solid ${C.brickLight}`, fontSize:13, background:C.cream, fontFamily:"Georgia, serif", boxSizing:"border-box", marginBottom:8, resize:"vertical"}}/>
                  <div style={{display:"flex", gap:8}}>
                    <button onClick={sendMsg}
                      style={{flex:1, padding:"11px", background:sent?C.ok:C.brick, color:"#fff", border:"none", borderRadius:8, fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"Georgia, serif", transition:"background 0.3s"}}>
                      {sent?"✓ Sent!":"Send"}
                    </button>
                    <button onClick={()=>setMsgBox(false)}
                      style={{padding:"11px 14px", background:"transparent", border:`1px solid ${C.border}`, borderRadius:8, fontSize:14, cursor:"pointer", color:C.mid, fontFamily:"Georgia, serif"}}>
                      Cancel
                    </button>
                  </div>
                  {sent && <p style={{textAlign:"center", color:C.ok, fontSize:13, marginTop:8}}>✓ Message sent to {property.owner.name}!</p>}
                </div>
              )}

              <div style={{marginTop:14, padding:"12px 14px", background:C.creamDark, borderRadius:10, border:`1px solid ${C.border}`}}>
                <p style={{margin:0, fontSize:13, color:C.mid, lineHeight:1.8}}>
                  <strong>₹{property.price.toLocaleString()}</strong> / month<br/>
                  <span style={{fontSize:12}}>Security deposit: ₹{(property.deposit||property.price*2).toLocaleString()}</span>
                  {property.advance>0 && <><br/><span style={{fontSize:12}}>Advance / token: ₹{property.advance.toLocaleString()}</span></>}
                  {property.roomsAvail && (<><br/><span style={{fontSize:12}}>🛏 {property.roomsAvail} room{property.roomsAvail!==1?"s":""} available</span></>)}
                  {property.availType && (<><br/><span style={{fontSize:12}}>📅 {
                    property.availType==="immediate"?"Available immediately":
                    property.availType==="1week"?"Available in 1 week":
                    property.availType==="2weeks"?"Available in 2 weeks":
                    property.availType==="1month"?"Available in 1 month":
                    property.availCustomDate?`Available from ${property.availCustomDate}`:"Check with owner"
                  }</span></>)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── LIST PROPERTY PAGE ─── */
const AMENITY_OPTIONS = ["WiFi","AC","Meals Included","Laundry","CCTV","Parking","Gym","Rooftop","Power Backup","TV Room","Study Room","Security","Hot Water","Reading Room","Work Pods"];
const AVAILABILITY_OPTIONS = [
  {value:"immediate", label:"Available Immediately"},
  {value:"1week",     label:"Available in 1 Week"},
  {value:"2weeks",    label:"Available in 2 Weeks"},
  {value:"1month",    label:"Available in 1 Month"},
  {value:"custom",    label:"Custom Date"},
];


function ListPropertyPage({onHome, onPropertyAdded, ownerName="", ownerPhone="", ownerEmail="", ownerUserId="", editProperty=null}) {
  const editing = !!editProperty;
  const [form, setForm] = useState(editing ? {
    title:editProperty.title, type:editProperty.type,
    location:editProperty.location.split(", ").slice(0,-1).join(", "),
    city:editProperty.city, price:editProperty.price,
    deposit:editProperty.deposit||0, advance:editProperty.advance||0,
    description:editProperty.description, ownerName, phone:ownerPhone, email:ownerEmail,
    amenities:[...editProperty.amenities],
    availType:editProperty.availType||"immediate",
    availCustomDate:editProperty.availCustomDate||"", roomsAvail:editProperty.roomsAvail||1,
  } : {title:"", type:"Common", location:"", city:"", price:6500, deposit:0, advance:0, description:"", ownerName, phone:ownerPhone, email:ownerEmail, amenities:[], availType:"immediate", availCustomDate:"", roomsAvail:1});
  const [cityInput, setCityInput] = useState(editing ? editProperty.city : "");
  const [uploadedImgs, setUploadedImgs] = useState(editing ? editProperty.images.map(u=>({preview:u, file:null})) : []);
  const [submitted, setSubmitted] = useState(false);
  const [addedTitle, setAddedTitle] = useState("");

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = ev => setUploadedImgs(prev => [...prev, {preview: ev.target.result, file}]);
      reader.readAsDataURL(file);
    });
  };

  const removeImg = idx => setUploadedImgs(prev => prev.filter((_,i)=>i!==idx));

  const toggleAmenity = a => setForm(f=>({...f, amenities:f.amenities.includes(a)?f.amenities.filter(x=>x!==a):[...f.amenities,a]}));

  const [fieldErrs, setFieldErrs] = useState({});

  const validate = () => {
    const errs = {};
    if(!form.title.trim())        errs.title       = "Property name is required.";
    if(!cityInput.trim())         errs.city        = "City is required.";
    if(!form.location.trim())     errs.location    = "Area / Locality is required.";
    if(!form.price || form.price < 6500) errs.price = "Minimum rent is ₹6,500/month.";
    if(uploadedImgs.length === 0) errs.images      = "Please upload at least one photo.";
    if(form.amenities.length === 0) errs.amenities = "Select at least one amenity.";
    if(form.availType === "custom" && !form.availCustomDate) errs.availDate = "Please pick a date.";
    return errs;
  };

  const essentialsDone = () => {
    return form.title.trim() && cityInput.trim() && form.location.trim() &&
      form.price >= 6500 && uploadedImgs.length > 0 && form.amenities.length > 0;
  };

  const handleSubmit = () => {
    const errs = validate();
    if(Object.keys(errs).length > 0){ setFieldErrs(errs); window.scrollTo({top:0,behavior:"smooth"}); return; }
    setFieldErrs({});
    const images = uploadedImgs.map(img => img.preview);
    const newProp = {
      id: editing ? editProperty.id : Date.now(),
      title: form.title, location: `${form.location}, ${cityInput}`, city: cityInput,
      price: Math.max(6500, form.price), type: form.type,
      deposit: form.deposit||0, advance: form.advance||0,
      distance: editing ? editProperty.distance : +(Math.random()*3+0.2).toFixed(1),
      images,
      description: form.description.trim() || "",
      amenities: form.amenities,
      owner:{name:form.ownerName, phone:form.phone, email:form.email||"—"},
      ownerId: ownerUserId,
      availType:form.availType, availCustomDate:form.availCustomDate, roomsAvail:form.roomsAvail,
      rating: editing ? editProperty.rating : 0,
      reviews: editing ? editProperty.reviews : [],
    };
    onPropertyAdded(newProp);
    setAddedTitle(form.title);
    setSubmitted(true);
  };

  if(submitted) return (
    <div style={{background:C.cream, minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Georgia, serif"}}>
      <div style={{textAlign:"center", background:C.warm, borderRadius:20, padding:"60px 48px", border:`1px solid ${C.border}`, maxWidth:460}}>
        <div style={{fontSize:64, marginBottom:20}}>{editing?"✏️":"🎉"}</div>
        <h2 style={{fontSize:26, color:C.dark, fontWeight:800, marginBottom:12}}>{editing?"Listing Updated!":"Property Listed!"}</h2>
        <p style={{color:C.mid, fontSize:15, lineHeight:1.7, marginBottom:28}}>
          {editing
            ? <>Your changes to <strong>"{addedTitle}"</strong> have been saved and are live.</>
            : <><strong>"{addedTitle}"</strong> is now live on RentNest! It will appear in search results immediately.</>}
        </p>
        <div style={{display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap"}}>
          <button onClick={onHome} style={{padding:"12px 24px", background:C.brick, color:"#fff", border:"none", borderRadius:10, fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"Georgia, serif"}}>🏠 Home</button>
          {!editing && (
            <button onClick={()=>{setSubmitted(false); setForm({title:"", type:"Common", location:"", city:"", price:6500, deposit:0, advance:0, description:"", ownerName, phone:ownerPhone, email:ownerEmail, amenities:[], availType:"immediate", availCustomDate:"", roomsAvail:1}); setCityInput(""); setUploadedImgs([]);}}
              style={{padding:"12px 24px", background:"transparent", border:`1px solid ${C.border}`, borderRadius:10, fontSize:15, color:C.mid, cursor:"pointer", fontFamily:"Georgia, serif"}}>
              Add Another
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div style={{background:C.cream, minHeight:"100vh", padding:"32px 24px", fontFamily:"Georgia, serif"}}>
      <div style={{maxWidth:700, margin:"0 auto"}}>
        <BackHome onClick={onHome}/>
        <div style={{background:C.warm, borderRadius:18, padding:"32px 36px", border:`1px solid ${C.border}`}}>
          <div style={{textAlign:"center", marginBottom:28}}>
            <div style={{fontSize:36, marginBottom:8}}>{editing?"✏️":"🏠"}</div>
            <h1 style={{margin:"0 0 8px", fontSize:26, fontWeight:800, color:C.dark}}>{editing?"Edit Listing":"List Your Property"}</h1>
            <p style={{margin:0, color:C.light, fontSize:14}}>{editing?"Update your property details below":"Your listing goes live immediately and reaches tenants across India"}</p>
          </div>

          <div style={{marginBottom:18}}>
            <label style={{fontSize:12, color:C.light, display:"block", marginBottom:6, textTransform:"uppercase", letterSpacing:1}}>Property Name *</label>
            <input value={form.title} onChange={e=>{ setForm(f=>({...f,title:e.target.value})); setFieldErrs(fe=>({...fe,title:""})); }} placeholder="e.g. Sunrise Ladies PG"
              style={{width:"100%", padding:"11px 14px", borderRadius:10, border:`1.5px solid ${fieldErrs.title?'#c0392b':C.border}`, background:C.cream, fontSize:14, fontFamily:"Georgia, serif", boxSizing:"border-box"}}/>
            {fieldErrs.title && <p style={{margin:"4px 0 0", fontSize:12, color:"#c0392b"}}>{fieldErrs.title}</p>}
          </div>

          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:18}}>
            <div>
              <label style={{fontSize:12, color:C.light, display:"block", marginBottom:6, textTransform:"uppercase", letterSpacing:1}}>Type *</label>
              <select value={form.type} onChange={e=>setForm(f=>({...f,type:e.target.value}))}
                style={{width:"100%", padding:"11px 14px", borderRadius:10, border:`1px solid ${C.border}`, background:C.cream, fontSize:14, fontFamily:"Georgia, serif"}}>
                <option value="Common">Common (Boys & Girls)</option>
                <option value="Boys">Boys Only</option>
                <option value="Girls">Girls Only</option>
              </select>
            </div>
            <div>
              <label style={{fontSize:12, color:C.light, display:"block", marginBottom:6, textTransform:"uppercase", letterSpacing:1}}>Monthly Rent (₹) *</label>
              <input type="number" min={6500} value={form.price} onChange={e=>{ setForm(f=>({...f,price:+e.target.value})); setFieldErrs(fe=>({...fe,price:""})); }}
                style={{width:"100%", padding:"11px 14px", borderRadius:10, border:`1.5px solid ${fieldErrs.price?'#c0392b':C.border}`, background:C.cream, fontSize:14, fontFamily:"Georgia, serif", boxSizing:"border-box"}}/>
              {fieldErrs.price && <p style={{margin:"4px 0 0", fontSize:12, color:"#c0392b"}}>{fieldErrs.price}</p>}
            </div>
          </div>

          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:18}}>
            <div>
              <label style={{fontSize:12, color:C.light, display:"block", marginBottom:6, textTransform:"uppercase", letterSpacing:1}}>Security Deposit (₹)</label>
              <input type="number" min={0} value={form.deposit} onChange={e=>setForm(f=>({...f,deposit:+e.target.value}))}
                placeholder={`e.g. ${(form.price*2).toLocaleString()}`}
                style={{width:"100%", padding:"11px 14px", borderRadius:10, border:`1px solid ${C.border}`, background:C.cream, fontSize:14, fontFamily:"Georgia, serif", boxSizing:"border-box"}}/>
              <p style={{margin:"5px 0 0", fontSize:11, color:C.light}}>Typical: 1–3 months rent</p>
            </div>
            <div>
              <label style={{fontSize:12, color:C.light, display:"block", marginBottom:6, textTransform:"uppercase", letterSpacing:1}}>Advance / Token (₹)</label>
              <input type="number" min={0} value={form.advance} onChange={e=>setForm(f=>({...f,advance:+e.target.value}))}
                placeholder="e.g. 5000"
                style={{width:"100%", padding:"11px 14px", borderRadius:10, border:`1px solid ${C.border}`, background:C.cream, fontSize:14, fontFamily:"Georgia, serif", boxSizing:"border-box"}}/>
              <p style={{margin:"5px 0 0", fontSize:11, color:C.light}}>One-time booking advance</p>
            </div>
          </div>

          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:18}}>
            <div>
              <label style={{fontSize:12, color:C.light, display:"block", marginBottom:6, textTransform:"uppercase", letterSpacing:1}}>City *</label>
              <CitySearch value={cityInput} onChange={v=>{ setCityInput(v); setForm(f=>({...f,city:v})); setFieldErrs(fe=>({...fe,city:""})); }} placeholder="Search city…"/>
              {fieldErrs.city && <p style={{margin:"4px 0 0", fontSize:12, color:"#c0392b"}}>{fieldErrs.city}</p>}
            </div>
            <div>
              <label style={{fontSize:12, color:C.light, display:"block", marginBottom:6, textTransform:"uppercase", letterSpacing:1}}>Area / Locality *</label>
              <input value={form.location} onChange={e=>{ setForm(f=>({...f,location:e.target.value})); setFieldErrs(fe=>({...fe,location:""})); }} placeholder="e.g. Koramangala"
                style={{width:"100%", padding:"11px 14px", borderRadius:10, border:`1.5px solid ${fieldErrs.location?'#c0392b':C.border}`, background:C.cream, fontSize:14, fontFamily:"Georgia, serif", boxSizing:"border-box"}}/>
              {fieldErrs.location && <p style={{margin:"4px 0 0", fontSize:12, color:"#c0392b"}}>{fieldErrs.location}</p>}
            </div>
          </div>

          <div style={{marginBottom:18}}>
            <label style={{fontSize:12, color:C.light, display:"block", marginBottom:8, textTransform:"uppercase", letterSpacing:1}}>Property Photos * <span style={{textTransform:"none", fontWeight:400}}>(at least 1 required)</span></label>
            <label style={{display:"flex", alignItems:"center", justifyContent:"center", gap:10, padding:"16px", background:C.cream, border:`2px dashed ${fieldErrs.images?'#c0392b':C.border}`, borderRadius:12, cursor:"pointer", marginBottom:fieldErrs.images?8:12, transition:"border-color 0.2s"}}
              onMouseEnter={e=>e.currentTarget.style.borderColor=C.brick}
              onMouseLeave={e=>e.currentTarget.style.borderColor=fieldErrs.images?'#c0392b':C.border}>
              <input type="file" accept="image/*" multiple onChange={e=>{ handleImageUpload(e); setFieldErrs(fe=>({...fe,images:""})); }} style={{display:"none"}}/>
              <span style={{fontSize:24}}>📷</span>
              <div>
                <p style={{margin:0, fontSize:14, fontWeight:700, color:C.dark}}>Click to upload photos</p>
                <p style={{margin:0, fontSize:12, color:C.light}}>JPG, PNG, WEBP supported · Multiple files allowed</p>
              </div>
            </label>
            {fieldErrs.images && <p style={{margin:"0 0 8px", fontSize:12, color:"#c0392b"}}>{fieldErrs.images}</p>}
            {/* Preview grid */}
            {uploadedImgs.length > 0 && (
              <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(100px, 1fr))", gap:8}}>
                {uploadedImgs.map((img, i) => (
                  <div key={i} style={{position:"relative", borderRadius:10, overflow:"hidden", border:`2px solid ${i===0?C.brick:C.border}`}}>
                    <img src={img.preview} alt={`Upload ${i+1}`} style={{width:"100%", height:80, objectFit:"cover", display:"block"}}/>
                    {i===0 && <span style={{position:"absolute", bottom:0, left:0, right:0, background:"rgba(139,37,0,0.75)", color:"#fff", fontSize:10, textAlign:"center", padding:"2px 0"}}>Cover</span>}
                    <button onClick={()=>removeImg(i)}
                      style={{position:"absolute", top:4, right:4, width:20, height:20, borderRadius:"50%", background:"rgba(0,0,0,0.6)", border:"none", color:"#fff", cursor:"pointer", fontSize:12, display:"flex", alignItems:"center", justifyContent:"center", lineHeight:1, padding:0}}>
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
            {uploadedImgs.length > 0 && <p style={{margin:"6px 0 0", fontSize:11, color:C.light}}>First image is used as the cover photo. Drag to reorder not yet supported.</p>}
          </div>

          <div style={{marginBottom:18}}>
            <label style={{fontSize:12, color:C.light, display:"block", marginBottom:6, textTransform:"uppercase", letterSpacing:1}}>Description</label>
            <textarea value={form.description} onChange={e=>setForm(f=>({...f,description:e.target.value}))} placeholder="Describe your property: room sizes, meal plans, rules, surroundings…" rows={4}
              style={{width:"100%", padding:"11px 14px", borderRadius:10, border:`1px solid ${C.border}`, background:C.cream, fontSize:14, resize:"vertical", fontFamily:"Georgia, serif", boxSizing:"border-box"}}/>
          </div>

          <div style={{marginBottom:24}}>
            <label style={{fontSize:12, color:C.light, display:"block", marginBottom:10, textTransform:"uppercase", letterSpacing:1}}>Amenities * <span style={{textTransform:"none", fontWeight:400}}>(select at least one)</span></label>
            <div style={{display:"flex", flexWrap:"wrap", gap:8}}>
              {AMENITY_OPTIONS.map(a=>(
                <button key={a} onClick={()=>{ toggleAmenity(a); setFieldErrs(fe=>({...fe,amenities:""})); }}
                  style={{padding:"7px 14px", borderRadius:20, border:`1.5px solid ${form.amenities.includes(a)?C.brick:C.border}`, background:form.amenities.includes(a)?C.brick:C.cream, color:form.amenities.includes(a)?"#fff":C.mid, fontSize:13, cursor:"pointer", fontFamily:"Georgia, serif", transition:"all 0.15s"}}>
                  {a}
                </button>
              ))}
            </div>
            {fieldErrs.amenities && <p style={{margin:"8px 0 0", fontSize:12, color:"#c0392b"}}>{fieldErrs.amenities}</p>}
          </div>

          {/* Availability */}
          <div style={{marginBottom:18}}>
            <label style={{fontSize:12, color:C.light, display:"block", marginBottom:10, textTransform:"uppercase", letterSpacing:1}}>Availability *</label>
            <div style={{display:"flex", flexWrap:"wrap", gap:8, marginBottom:10}}>
              {AVAILABILITY_OPTIONS.map(opt=>(
                <button key={opt.value} onClick={()=>setForm(f=>({...f,availType:opt.value}))}
                  style={{padding:"8px 16px", borderRadius:20, border:`1.5px solid ${form.availType===opt.value?C.brick:C.border}`, background:form.availType===opt.value?C.brick:C.cream, color:form.availType===opt.value?"#fff":C.mid, fontSize:13, cursor:"pointer", fontFamily:"Georgia, serif", transition:"all 0.15s"}}>
                  {opt.label}
                </button>
              ))}
            </div>
            {form.availType==="custom" && (
              <input type="date" value={form.availCustomDate} onChange={e=>setForm(f=>({...f,availCustomDate:e.target.value}))}
                style={{padding:"10px 14px", borderRadius:10, border:`1px solid ${C.border}`, background:C.cream, fontSize:14, fontFamily:"Georgia, serif", color:C.dark}}/>
            )}
          </div>

          {/* Rooms available */}
          <div style={{marginBottom:18}}>
            <label style={{fontSize:12, color:C.light, display:"block", marginBottom:6, textTransform:"uppercase", letterSpacing:1}}>Rooms / Beds Available</label>
            <div style={{display:"flex", alignItems:"center", gap:12}}>
              <button onClick={()=>setForm(f=>({...f,roomsAvail:Math.max(1,f.roomsAvail-1)}))}
                style={{width:36, height:36, borderRadius:"50%", border:`1px solid ${C.border}`, background:C.cream, fontSize:20, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:C.brick, fontWeight:700}}>−</button>
              <span style={{fontSize:18, fontWeight:700, color:C.dark, minWidth:24, textAlign:"center"}}>{form.roomsAvail}</span>
              <button onClick={()=>setForm(f=>({...f,roomsAvail:f.roomsAvail+1}))}
                style={{width:36, height:36, borderRadius:"50%", border:`1px solid ${C.border}`, background:C.cream, fontSize:20, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:C.brick, fontWeight:700}}>+</button>
              <span style={{fontSize:13, color:C.light}}>room{form.roomsAvail!==1?"s":""} available</span>
            </div>
          </div>

          {/* Owner details — pre-filled from verified account */}
          <div style={{background:`linear-gradient(135deg,${C.creamDark},${C.creamDeep})`, borderRadius:12, padding:"14px 16px", marginBottom:28, border:`1.5px solid ${C.border}`}}>
            <p style={{margin:"0 0 6px", fontSize:11, color:C.light, textTransform:"uppercase", letterSpacing:1}}>Listing as (Verified Owner)</p>
            <div style={{display:"flex", alignItems:"center", gap:10}}>
              <div style={{width:36, height:36, borderRadius:"50%", background:C.brick, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:800, color:"#fff"}}>
                {ownerName[0]?.toUpperCase()}
              </div>
              <div>
                <p style={{margin:0, fontWeight:700, color:C.dark, fontSize:14}}>{ownerName} <span style={{fontSize:11, background:"#d4edda", color:"#155724", padding:"2px 7px", borderRadius:20, marginLeft:4}}>✓ Verified</span></p>
                <p style={{margin:0, fontSize:12, color:C.light, fontFamily:"'Courier New', Courier, monospace"}}>{ownerPhone} · {ownerEmail||"No email"}</p>
              </div>
            </div>
          </div>

          {/* Readiness checklist */}
          {!essentialsDone() && (
            <div style={{marginBottom:16, padding:"14px 16px", background:"#FFF9F0", border:`1px solid ${C.creamDeep}`, borderRadius:12}}>
              <p style={{margin:"0 0 8px", fontSize:13, fontWeight:700, color:C.mid}}>Complete these to publish:</p>
              <div style={{display:"flex", flexDirection:"column", gap:5}}>
                {[
                  {done:!!form.title.trim(), label:"Property name"},
                  {done:!!cityInput.trim(), label:"City"},
                  {done:!!form.location.trim(), label:"Area / Locality"},
                  {done:form.price>=6500, label:"Monthly rent (min ₹6,500)"},
                  {done:uploadedImgs.length>0, label:"At least one photo"},
                  {done:form.amenities.length>0, label:"At least one amenity"},
                ].map(({done,label})=>(
                  <div key={label} style={{display:"flex", alignItems:"center", gap:8, fontSize:13}}>
                    <span style={{fontSize:14, color:done?"#2D7A4F":"#c0392b"}}>{done?"✓":"✗"}</span>
                    <span style={{color:done?C.mid:C.light, textDecoration:done?"line-through":"none"}}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button onClick={handleSubmit} disabled={!essentialsDone()}
            style={{width:"100%", padding:"15px", background:essentialsDone()?`linear-gradient(135deg,${C.brickDark},${C.brick})`:"#ccc", color:"#fff", border:"none", borderRadius:12, fontSize:17, fontWeight:700, cursor:essentialsDone()?"pointer":"not-allowed", fontFamily:"Georgia, serif", opacity:essentialsDone()?1:0.7, transition:"all 0.2s"}}>
            {editing?"Save Changes →":"Publish Property →"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── USER MENU (navbar dropdown) ─── */
function UserMenu({user, onDashboard, onLogout}) {
  const [open, setOpen] = useState(false);
  const ref = useRef();
  useEffect(()=>{
    const h = e=>{ if(ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return ()=>document.removeEventListener("mousedown", h);
  },[]);
  return (
    <div ref={ref} style={{position:"relative"}}>
      <button onClick={()=>setOpen(o=>!o)}
        style={{display:"flex", alignItems:"center", gap:8, background:"rgba(255,255,255,0.1)", border:"1px solid rgba(255,255,255,0.25)", borderRadius:10, padding:"6px 12px 6px 8px", cursor:"pointer"}}>
        <div style={{width:30, height:30, borderRadius:"50%", background:C.gold, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:800, color:C.brickDark}}>
          {user.name[0].toUpperCase()}
        </div>
        <div style={{lineHeight:1.2, textAlign:"left"}}>
          <p style={{margin:0, fontSize:13, color:"#fff", fontWeight:700}}>{user.name.split(" ")[0]}</p>
          <p style={{margin:0, fontSize:10, color:C.goldL, textTransform:"uppercase", letterSpacing:0.5}}>{user.role}</p>
        </div>
        <span style={{color:"rgba(255,255,255,0.6)", fontSize:10, marginLeft:2}}>▼</span>
      </button>
      {open && (
        <div style={{position:"absolute", top:"calc(100% + 8px)", right:0, background:C.warm, border:`1px solid ${C.border}`, borderRadius:12, minWidth:200, boxShadow:"0 8px 28px rgba(0,0,0,0.18)", zIndex:300, overflow:"hidden"}}>
          <div style={{padding:"14px 16px", borderBottom:`1px solid ${C.border}`, background:C.creamDark}}>
            <p style={{margin:"0 0 2px", fontWeight:700, fontSize:14, color:C.dark}}>{user.name}</p>
            <p style={{margin:0, fontSize:12, color:C.light}}>{user.email}</p>
            <span style={{fontSize:11, background: user.role==="owner"?"#d4edda":"#dbeafe", color: user.role==="owner"?"#155724":"#1e40af", padding:"2px 8px", borderRadius:20, marginTop:4, display:"inline-block", fontWeight:600}}>
              {user.role==="owner"?"✓ Verified Owner":"Tenant"}
            </span>
          </div>
          {user.role==="owner" && (
            <button onClick={()=>{ onDashboard(); setOpen(false); }}
              style={{width:"100%", padding:"12px 16px", background:"transparent", border:"none", textAlign:"left", cursor:"pointer", fontSize:14, color:C.dark, fontFamily:"Georgia, serif", display:"flex", alignItems:"center", gap:10, borderBottom:`1px solid ${C.border}`}}
              onMouseEnter={e=>e.currentTarget.style.background=C.creamDark}
              onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
              <span style={{fontSize:18}}>🏠</span> My Listings
            </button>
          )}
          <button onClick={()=>{ onLogout(); setOpen(false); }}
            style={{width:"100%", padding:"12px 16px", background:"transparent", border:"none", textAlign:"left", cursor:"pointer", fontSize:14, color:"#c0392b", fontFamily:"Georgia, serif", display:"flex", alignItems:"center", gap:10}}
            onMouseEnter={e=>e.currentTarget.style.background="#fff5f5"}
            onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
            <span style={{fontSize:18}}>🚪</span> Sign Out
          </button>
        </div>
      )}
    </div>
  );
}

/* ─── OWNER DASHBOARD ─── */
function OwnerDashboard({user, allProperties, onAddNew, onEdit, onView, onDelete, onHome}) {
  const [confirmDel, setConfirmDel] = useState(null);
  return (
    <div style={{background:C.cream, minHeight:"100vh", fontFamily:"Georgia, serif", padding:"32px 24px"}}>
      <div style={{maxWidth:900, margin:"0 auto"}}>
        <BackHome onClick={onHome}/>
        {/* Header */}
        <div style={{background:`linear-gradient(135deg,${C.brickDark},${C.brick})`, borderRadius:18, padding:"28px 32px", marginBottom:28, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16}}>
          <div>
            <p style={{margin:"0 0 4px", fontSize:12, color:"rgba(255,255,255,0.65)", textTransform:"uppercase", letterSpacing:2}}>Owner Dashboard</p>
            <h1 style={{margin:"0 0 6px", fontSize:26, color:"#fff", fontWeight:800}}>Welcome, {user.name.split(" ")[0]} 👋</h1>
            <p style={{margin:0, fontSize:14, color:"rgba(255,255,255,0.75)"}}>
              {allProperties.length} active listing{allProperties.length!==1?"s":""} · Verified Owner
            </p>
          </div>
          <button onClick={onAddNew}
            style={{padding:"12px 24px", background:C.goldL, color:C.brickDark, border:"none", borderRadius:10, fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"Georgia, serif", whiteSpace:"nowrap"}}
            onMouseEnter={e=>e.target.style.background=C.gold}
            onMouseLeave={e=>e.target.style.background=C.goldL}>
            + Add New Listing
          </button>
        </div>

        {/* Stats row */}
        <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:14, marginBottom:28}}>
          {[
            {icon:"🏠", label:"Total Listings", val:allProperties.length},
            {icon:"🛏", label:"Total Rooms", val:allProperties.reduce((s,p)=>s+(p.roomsAvail||0),0)},
            {icon:"💰", label:"Avg. Rent", val: allProperties.length ? `₹${Math.round(allProperties.reduce((s,p)=>s+p.price,0)/allProperties.length).toLocaleString()}` : "—"},
            {icon:"⭐", label:"Avg. Rating", val: allProperties.length ? (allProperties.reduce((s,p)=>s+p.rating,0)/allProperties.length).toFixed(1) : "—"},
          ].map(s=>(
            <div key={s.label} style={{background:C.warm, borderRadius:12, padding:"18px 20px", border:`1px solid ${C.border}`, textAlign:"center"}}>
              <div style={{fontSize:26, marginBottom:6}}>{s.icon}</div>
              <div style={{fontSize:22, fontWeight:800, color:C.brick, marginBottom:4}}>{s.val}</div>
              <div style={{fontSize:12, color:C.light}}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Listings */}
        <h2 style={{fontSize:20, fontWeight:800, color:C.dark, marginBottom:16}}>Your Listings</h2>
        {allProperties.length===0 ? (
          <div style={{textAlign:"center", background:C.warm, borderRadius:16, padding:"60px 32px", border:`2px dashed ${C.border}`}}>
            <div style={{fontSize:48, marginBottom:16}}>🏡</div>
            <p style={{fontSize:18, fontWeight:700, color:C.mid, marginBottom:8}}>No listings yet</p>
            <p style={{color:C.light, marginBottom:24}}>Add your first property to start receiving inquiries</p>
            <button onClick={onAddNew} style={{padding:"12px 28px", background:C.brick, color:"#fff", border:"none", borderRadius:10, fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"Georgia, serif"}}>
              + Add Your First Listing
            </button>
          </div>
        ) : (
          <div style={{display:"flex", flexDirection:"column", gap:16}}>
            {allProperties.map(p=>(
              <div key={p.id} style={{background:C.warm, borderRadius:14, border:`1px solid ${C.border}`, overflow:"hidden", display:"flex", gap:0}}>
                <img src={p.images[0]} alt={p.title} style={{width:140, objectFit:"cover", flexShrink:0}}
                  onError={e=>e.target.src=ROOM_IMGS[0]}/>
                <div style={{padding:"16px 18px", flex:1, display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:12}}>
                  <div style={{flex:1, minWidth:200}}>
                    <div style={{display:"flex", alignItems:"center", gap:8, marginBottom:4}}>
                      <h3 style={{margin:0, fontSize:16, fontWeight:800, color:C.dark}}>{p.title}</h3>
                      <TypeBadge type={p.type}/>
                    </div>
                    <p style={{margin:"0 0 6px", fontSize:13, color:C.light}}>📍 {p.location}</p>
                    <div style={{display:"flex", gap:16, flexWrap:"wrap"}}>
                      <span style={{fontSize:14, fontWeight:700, color:C.brick}}>₹{p.price.toLocaleString()}/mo</span>
                      {p.roomsAvail!=null && <span style={{fontSize:13, color:C.mid}}>🛏 {p.roomsAvail} room{p.roomsAvail!==1?"s":""}</span>}
                      <Stars r={p.rating||0} s={12}/>
                      <span style={{fontSize:13, color:C.light}}>({p.reviews?.length||0} reviews)</span>
                    </div>
                    <div style={{marginTop:8, display:"flex", flexWrap:"wrap", gap:4}}>
                      {p.amenities.slice(0,4).map(a=><Pill key={a} label={a}/>)}
                      {p.amenities.length>4 && <span style={{fontSize:11, color:C.light}}>+{p.amenities.length-4}</span>}
                    </div>
                  </div>
                  <div style={{display:"flex", flexDirection:"column", gap:8, minWidth:120}}>
                    <button onClick={()=>onEdit(p)}
                      style={{padding:"9px 18px", background:C.brick, color:"#fff", border:"none", borderRadius:8, fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"Georgia, serif"}}>
                      ✏️ Edit
                    </button>
                    <button onClick={()=>onView(p)}
                      style={{padding:"9px 18px", background:"transparent", border:`1px solid ${C.border}`, borderRadius:8, fontSize:13, color:C.mid, cursor:"pointer", fontFamily:"Georgia, serif"}}>
                      👁 View
                    </button>
                    <button onClick={()=>setConfirmDel(p.id)}
                      style={{padding:"9px 18px", background:"transparent", border:"1px solid #f5c6cb", borderRadius:8, fontSize:13, color:"#c0392b", cursor:"pointer", fontFamily:"Georgia, serif"}}>
                      🗑 Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete confirm modal */}
      {confirmDel && (
        <div style={{position:"fixed", inset:0, zIndex:999, display:"flex", alignItems:"center", justifyContent:"center", background:"rgba(44,26,14,0.6)"}}>
          <div style={{background:C.warm, borderRadius:16, padding:"32px", maxWidth:380, width:"90%", textAlign:"center", boxShadow:"0 12px 40px rgba(0,0,0,0.25)"}}>
            <div style={{fontSize:40, marginBottom:12}}>⚠️</div>
            <h3 style={{margin:"0 0 10px", color:C.dark, fontSize:18, fontWeight:800}}>Delete Listing?</h3>
            <p style={{color:C.mid, fontSize:14, marginBottom:24}}>This will permanently remove the listing and cannot be undone.</p>
            <div style={{display:"flex", gap:12, justifyContent:"center"}}>
              <button onClick={()=>{ onDelete(confirmDel); setConfirmDel(null); }}
                style={{padding:"11px 24px", background:"#c0392b", color:"#fff", border:"none", borderRadius:8, fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"Georgia, serif"}}>
                Yes, Delete
              </button>
              <button onClick={()=>setConfirmDel(null)}
                style={{padding:"11px 24px", background:"transparent", border:`1px solid ${C.border}`, borderRadius:8, fontSize:14, color:C.mid, cursor:"pointer", fontFamily:"Georgia, serif"}}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── AUTH MODAL ─── */
/* ─── Password field — defined OUTSIDE AuthModal to avoid re-mount on each render ─── */
function PassField({val, set, ph, show, setShow, onErr}) {
  return (
    <div style={{position:"relative"}}>
      <input value={val} onChange={e=>{ set(e.target.value); if(onErr) onErr(""); }}
        type={show?"text":"password"} placeholder={ph}
        style={{width:"100%", padding:"11px 44px 11px 14px", borderRadius:10, border:`1.5px solid ${C.border}`, background:C.cream, fontSize:14, fontFamily:"Georgia, serif", boxSizing:"border-box", color:"#2C1A0E", outline:"none"}}/>
      <button type="button" onClick={()=>setShow(s=>!s)}
        style={{position:"absolute", right:12, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", padding:0, lineHeight:1, display:"flex", alignItems:"center"}}>
        {show ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.light} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.light} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
          </svg>
        )}
      </button>
    </div>
  );
}

function AuthModal({mode:initMode="login", onSuccess, onClose}) {
  const [mode, setMode]     = useState(initMode); // login | register | otp | forgot | forgot_sent
  const [role, setRole]     = useState("tenant");
  const [name, setName]     = useState("");
  const [email, setEmail]   = useState("");
  const [phone, setPhone]   = useState("");
  const [password, setPass] = useState("");
  const [confirm, setConf]  = useState("");
  const [otp, setOtp]       = useState("");
  const [genOtp, setGenOtp] = useState("");
  const [err, setErr]       = useState("");
  const [loading, setLoad]  = useState(false);
  const [showPass, setShowPass]   = useState(false);
  const [showConf, setShowConf]   = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [newPass, setNewPass]       = useState("");
  const [showNewPass, setShowNewPass] = useState(false);
  const [resetOtp, setResetOtp]     = useState("");
  const [genResetOtp, setGenResetOtp] = useState("");

  const getUsers  = () => { try{ return JSON.parse(localStorage.getItem("rn_users")||"[]"); }catch{ return []; } };
  const saveUsers = u => localStorage.setItem("rn_users", JSON.stringify(u));

  const validate = () => {
    if(mode==="register"){
      if(!name.trim())            return "Full name is required.";
      if(!email.includes("@"))    return "Enter a valid email address.";
      if(phone.replace(/\D/g,"").length < 10) return "Enter a valid 10-digit phone number.";
      if(password.length < 6)     return "Password must be at least 6 characters.";
      if(password !== confirm)    return "Passwords do not match.";
      if(getUsers().find(u=>u.email===email.toLowerCase())) return "This email is already registered.";
    }
    if(mode==="login"){
      if(!email.trim() || !password.trim()) return "Email and password are required.";
    }
    return "";
  };

  const handleRegister = () => {
    const e = validate(); if(e){ setErr(e); return; }
    setLoad(true); setErr("");
    setTimeout(()=>{
      if(role==="owner"){
        const code = String(Math.floor(100000+Math.random()*900000));
        setGenOtp(code); setMode("otp"); setLoad(false);
      } else {
        const users = getUsers();
        const user = {id:Date.now(), name, email:email.toLowerCase(), phone, password, role:"tenant", verified:true};
        saveUsers([...users, user]);
        onSuccess(user);
      }
    }, 800);
  };

  const handleLogin = () => {
    const e = validate(); if(e){ setErr(e); return; }
    setLoad(true); setErr("");
    setTimeout(()=>{
      const users = getUsers();
      const user = users.find(u=>u.email===email.toLowerCase() && u.password===password);
      if(!user){ setErr("Incorrect email or password."); setLoad(false); return; }
      if(!user.verified){ setErr("Your account is pending verification."); setLoad(false); return; }
      onSuccess(user);
    }, 700);
  };

  const handleOtp = () => {
    if(otp.trim() !== genOtp){ setErr("Incorrect OTP. Please try again."); return; }
    setLoad(true); setErr("");
    setTimeout(()=>{
      const users = getUsers();
      const user = {id:Date.now(), name, email:email.toLowerCase(), phone, password, role:"owner", verified:true};
      saveUsers([...users, user]);
      onSuccess(user);
    }, 600);
  };

  const handleForgotSend = () => {
    if(!resetEmail.includes("@")){ setErr("Enter a valid email address."); return; }
    const users = getUsers();
    const found = users.find(u=>u.email===resetEmail.toLowerCase());
    if(!found){ setErr("No account found with this email."); return; }
    setLoad(true); setErr("");
    setTimeout(()=>{
      const code = String(Math.floor(100000+Math.random()*900000));
      setGenResetOtp(code);
      setMode("forgot_otp");
      setLoad(false);
    }, 700);
  };

  const handleResetPassword = () => {
    if(resetOtp.trim() !== genResetOtp){ setErr("Incorrect OTP. Please try again."); return; }
    if(newPass.length < 6){ setErr("Password must be at least 6 characters."); return; }
    setLoad(true); setErr("");
    setTimeout(()=>{
      const users = getUsers();
      const updated = users.map(u => u.email===resetEmail.toLowerCase() ? {...u, password:newPass} : u);
      saveUsers(updated);
      setMode("forgot_done");
      setLoad(false);
    }, 600);
  };

  /* ─── plain input helper ─── */
  const inp = (val,set,ph,type="text") => (
    <input value={val} onChange={e=>{ set(e.target.value); setErr(""); }} type={type} placeholder={ph}
      style={{width:"100%", padding:"11px 14px", borderRadius:10, border:`1.5px solid ${C.border}`, background:C.cream, fontSize:14, fontFamily:"Georgia, serif", boxSizing:"border-box", color:C.dark, outline:"none"}}/>
  );

  const titles = {
    otp:"Verify Your Phone", login:"Welcome Back", register:"Create Account",
    forgot:"Forgot Password", forgot_otp:"Reset Password", forgot_done:"Password Reset!"
  };
  const subs = {
    otp:`Enter the 6-digit OTP sent to ${phone}`,
    login:"Sign in to your RentNest account",
    register:"Join RentNest today",
    forgot:"We'll send a reset code to your email",
    forgot_otp:`Enter the OTP sent to ${resetEmail}`,
    forgot_done:"Your password has been updated",
  };

  return (
    <div style={{position:"fixed", inset:0, zIndex:999, display:"flex", alignItems:"center", justifyContent:"center", background:"rgba(44,26,14,0.65)", backdropFilter:"blur(3px)"}}>
      <div style={{background:C.warm, borderRadius:20, padding:"36px 32px", width:"100%", maxWidth:420, maxHeight:"90vh", overflowY:"auto", boxShadow:"0 20px 60px rgba(0,0,0,0.35)", position:"relative", fontFamily:"Georgia, serif"}}>
        <button onClick={onClose} style={{position:"absolute", top:14, right:16, background:"none", border:"none", fontSize:22, cursor:"pointer", color:C.light}}>×</button>

        <div style={{textAlign:"center", marginBottom:24}}>
          <div style={{width:56, height:56, borderRadius:"50%", background: mode==="forgot_done"?"#d4edda": mode.startsWith("forgot")?"#FFF3CD": `linear-gradient(135deg,${C.brickDark},${C.brick})`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 12px"}}>
            {mode==="forgot_done" ? (
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#155724" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            ) : mode.startsWith("forgot") ? (
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7B5800" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            ) : mode==="otp" ? (
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 2.1 5.18 2 2 0 0 1 4.11 3h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.68 2.81a2 2 0 0 1-.45 2.11l-1.27 1.27a16 16 0 0 0 6.29 6.29l1.27-1.27a2 2 0 0 1 2.11-.45c.91.32 1.85.55 2.81.68A2 2 0 0 1 22 16.92z"/></svg>
            ) : (
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            )}
          </div>
          <h2 style={{margin:"0 0 4px", fontSize:22, fontWeight:800, color:C.dark}}>{titles[mode]||"RentNest"}</h2>
          <p style={{margin:0, fontSize:13, color:C.light}}>{subs[mode]||""}</p>
        </div>

        {/* OTP — owner registration */}
        {mode==="otp" && (
          <div>
            <div style={{background:`linear-gradient(135deg,${C.creamDark},${C.creamDeep})`, borderRadius:12, padding:"14px 16px", marginBottom:16, border:`1px solid ${C.border}`, textAlign:"center"}}>
              <p style={{margin:"0 0 4px", fontSize:12, color:C.light, textTransform:"uppercase", letterSpacing:1}}>Demo OTP (simulated SMS)</p>
              <p style={{margin:0, fontSize:28, fontWeight:800, letterSpacing:8, color:C.brick}}>{genOtp}</p>
            </div>
            <p style={{fontSize:13, color:C.mid, marginBottom:14, lineHeight:1.6}}>In a live system this would be sent via SMS. Enter the code below to verify your identity.</p>
            <div style={{marginBottom:16}}>
              {inp(otp,setOtp,"Enter 6-digit OTP","text")}
            </div>
            {err && <p style={{color:"#c0392b", fontSize:13, marginBottom:12}}>{err}</p>}
            <button onClick={handleOtp} disabled={loading}
              style={{width:"100%", padding:"13px", background:C.brick, color:"#fff", border:"none", borderRadius:10, fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"Georgia, serif"}}>
              {loading?"Verifying…":"Verify & Complete Registration"}
            </button>
          </div>
        )}

        {/* Register */}
        {mode==="register" && (
          <div>
            <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:20}}>
              {[{r:"tenant",icon:"🏠",label:"I'm a Tenant",sub:"Looking for a PG"},{r:"owner",icon:"🏡",label:"I'm an Owner",sub:"Want to list my PG"}].map(({r,icon,label,sub})=>(
                <button key={r} onClick={()=>setRole(r)}
                  style={{padding:"14px 10px", borderRadius:12, border:`2px solid ${role===r?C.brick:C.border}`, background:role===r?C.cream:C.warm, cursor:"pointer", textAlign:"center", transition:"all 0.15s"}}>
                  <div style={{fontSize:22, marginBottom:4}}>{icon}</div>
                  <div style={{fontSize:14, fontWeight:700, color:role===r?C.brick:C.dark}}>{label}</div>
                  <div style={{fontSize:11, color:C.light}}>{sub}</div>
                </button>
              ))}
            </div>
            {role==="owner" && (
              <div style={{background:"#FFF3CD", border:"1px solid #FFC107", borderRadius:10, padding:"10px 14px", marginBottom:16, fontSize:13, color:"#7B5800"}}>
                🔒 Owner accounts require <strong>phone OTP verification</strong> to prevent fraudulent listings.
              </div>
            )}
            <div style={{display:"flex", flexDirection:"column", gap:10, marginBottom:14}}>
              {inp(name,setName,"Full Name")}
              {inp(email,setEmail,"Email Address","email")}
              {inp(phone,setPhone,"Phone Number (10 digits)","tel")}
              <PassField val={password} set={setPass} ph="Password (min 6 chars)" show={showPass} setShow={setShowPass} onErr={setErr}/>
              <PassField val={confirm} set={setConf} ph="Confirm Password" show={showConf} setShow={setShowConf} onErr={setErr}/>
            </div>
            {err && <p style={{color:"#c0392b", fontSize:13, marginBottom:12}}>{err}</p>}
            <button onClick={handleRegister} disabled={loading}
              style={{width:"100%", padding:"13px", background:C.brick, color:"#fff", border:"none", borderRadius:10, fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"Georgia, serif", marginBottom:14}}>
              {loading?"Please wait…": role==="owner"?"Continue to OTP Verification →":"Create Tenant Account →"}
            </button>
            <p style={{textAlign:"center", fontSize:13, color:C.light, margin:0}}>
              Already have an account?{" "}
              <button onClick={()=>{setMode("login"); setErr("");}} style={{background:"none", border:"none", color:C.brick, fontWeight:700, cursor:"pointer", fontSize:13}}>Sign In</button>
            </p>
          </div>
        )}

        {/* Login */}
        {mode==="login" && (
          <div>
            <div style={{display:"flex", flexDirection:"column", gap:10, marginBottom:6}}>
              {inp(email,setEmail,"Email Address","email")}
              <PassField val={password} set={setPass} ph="Password" show={showPass} setShow={setShowPass} onErr={setErr}/>
            </div>
            <div style={{textAlign:"right", marginBottom:14}}>
              <button onClick={()=>{ setResetEmail(email); setMode("forgot"); setErr(""); }}
                style={{background:"none", border:"none", color:C.brick, fontSize:13, cursor:"pointer", fontFamily:"Georgia, serif", textDecoration:"underline"}}>
                Forgot password?
              </button>
            </div>
            {err && <p style={{color:"#c0392b", fontSize:13, marginBottom:12}}>{err}</p>}
            <button onClick={handleLogin} disabled={loading}
              style={{width:"100%", padding:"13px", background:C.brick, color:"#fff", border:"none", borderRadius:10, fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"Georgia, serif", marginBottom:14}}>
              {loading?"Signing in…":"Sign In →"}
            </button>
            <p style={{textAlign:"center", fontSize:13, color:C.light, margin:0}}>
              New to RentNest?{" "}
              <button onClick={()=>{setMode("register"); setErr("");}} style={{background:"none", border:"none", color:C.brick, fontWeight:700, cursor:"pointer", fontSize:13}}>Create Account</button>
            </p>
          </div>
        )}

        {/* Forgot — enter email */}
        {mode==="forgot" && (
          <div>
            <div style={{display:"flex", flexDirection:"column", gap:10, marginBottom:14}}>
              {inp(resetEmail, setResetEmail, "Enter your registered email", "email")}
            </div>
            {err && <p style={{color:"#c0392b", fontSize:13, marginBottom:12}}>{err}</p>}
            <button onClick={handleForgotSend} disabled={loading}
              style={{width:"100%", padding:"13px", background:C.brick, color:"#fff", border:"none", borderRadius:10, fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"Georgia, serif", marginBottom:14}}>
              {loading?"Sending…":"Send Reset OTP →"}
            </button>
            <p style={{textAlign:"center", fontSize:13, color:C.light, margin:0}}>
              <button onClick={()=>{setMode("login"); setErr("");}} style={{background:"none", border:"none", color:C.brick, fontSize:13, cursor:"pointer"}}>← Back to Sign In</button>
            </p>
          </div>
        )}

        {/* Forgot OTP — enter code + new password */}
        {mode==="forgot_otp" && (
          <div>
            <div style={{background:`linear-gradient(135deg,${C.creamDark},${C.creamDeep})`, borderRadius:12, padding:"14px 16px", marginBottom:16, border:`1px solid ${C.border}`, textAlign:"center"}}>
              <p style={{margin:"0 0 4px", fontSize:12, color:C.light, textTransform:"uppercase", letterSpacing:1}}>Demo Reset OTP</p>
              <p style={{margin:0, fontSize:28, fontWeight:800, letterSpacing:8, color:C.brick}}>{genResetOtp}</p>
            </div>
            <div style={{display:"flex", flexDirection:"column", gap:10, marginBottom:14}}>
              {inp(resetOtp, setResetOtp, "Enter 6-digit OTP")}
              <PassField val={newPass} set={setNewPass} ph="New Password (min 6 chars)" show={showNewPass} setShow={setShowNewPass} onErr={setErr}/>
            </div>
            {err && <p style={{color:"#c0392b", fontSize:13, marginBottom:12}}>{err}</p>}
            <button onClick={handleResetPassword} disabled={loading}
              style={{width:"100%", padding:"13px", background:C.brick, color:"#fff", border:"none", borderRadius:10, fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"Georgia, serif"}}>
              {loading?"Updating…":"Reset Password →"}
            </button>
          </div>
        )}

        {/* Forgot done */}
        {mode==="forgot_done" && (
          <div style={{textAlign:"center"}}>
            <p style={{color:C.mid, fontSize:15, lineHeight:1.7, marginBottom:24}}>Your password has been updated successfully. You can now sign in with your new password.</p>
            <button onClick={()=>{setMode("login"); setErr(""); setPass(""); setResetEmail(""); setResetOtp(""); setNewPass("");}}
              style={{width:"100%", padding:"13px", background:C.brick, color:"#fff", border:"none", borderRadius:10, fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"Georgia, serif"}}>
              Sign In Now →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── ROOT APP ─── */
export default function RentNest() {
  const [page, setPage]       = useState("home");
  const [searchFilters, setSearchFilters] = useState(null);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [allProperties, setAllProperties] = useState(INITIAL_PROPERTIES);
  const [user, setUser]       = useState(()=>{ try{ return JSON.parse(localStorage.getItem("rn_session")||"null"); }catch{ return null; }});
  const [authModal, setAuthModal] = useState(null); // null | "login" | "register"
  const [pendingNav, setPendingNav] = useState(null);

  const go = (p, extra={}) => {
    setPage(p);
    if(extra.filters!==undefined) setSearchFilters(extra.filters);
    if(extra.property!==undefined) setSelectedProperty(extra.property);
    window.scrollTo(0,0);
  };

  const addProperty = prop => setAllProperties(prev=>[prop,...prev]);

  const onAuthSuccess = (u) => {
    localStorage.setItem("rn_session", JSON.stringify(u));
    setUser(u);
    setAuthModal(null);
    if(pendingNav){ go(pendingNav.p, pendingNav.extra||{}); setPendingNav(null); }
  };

  const logout = () => {
    localStorage.removeItem("rn_session");
    setUser(null);
    go("home");
  };

  const [ownerPrompt, setOwnerPrompt] = useState(false);

  // Gate: only verified owners can list
  const goListProperty = () => {
    if(!user){ setPendingNav({p:"list"}); setAuthModal("register"); return; }
    if(user.role!=="owner"){ setOwnerPrompt(true); return; }
    go("list");
  };

  return (
    <div style={{fontFamily:"Georgia, serif", background:C.cream, minHeight:"100vh"}}>
      {authModal && <AuthModal mode={authModal} onSuccess={onAuthSuccess} onClose={()=>{ setAuthModal(null); setPendingNav(null); }}/>}

      {ownerPrompt && (
        <div style={{position:"fixed", inset:0, zIndex:999, display:"flex", alignItems:"center", justifyContent:"center", background:"rgba(44,26,14,0.65)", backdropFilter:"blur(3px)"}}>
          <div style={{background:C.warm, borderRadius:20, padding:"36px 32px", width:"100%", maxWidth:400, boxShadow:"0 20px 60px rgba(0,0,0,0.3)", position:"relative", fontFamily:"Georgia, serif"}}>
            <button onClick={()=>setOwnerPrompt(false)} style={{position:"absolute", top:14, right:16, background:"none", border:"none", fontSize:22, cursor:"pointer", color:C.light}}>×</button>
            <div style={{textAlign:"center", marginBottom:24}}>
              <div style={{fontSize:44, marginBottom:10}}>🏡</div>
              <h2 style={{margin:"0 0 8px", fontSize:21, fontWeight:800, color:C.dark}}>List Your Property</h2>
              <p style={{margin:0, fontSize:14, color:C.light, lineHeight:1.6}}>
                You're signed in as a <strong>Tenant</strong>. To list a property you need an <strong>Owner account</strong>.
              </p>
            </div>
            <div style={{display:"flex", flexDirection:"column", gap:12}}>
              <button onClick={()=>{ setOwnerPrompt(false); setPendingNav({p:"list"}); setAuthModal("register"); }}
                style={{padding:"13px 20px", background:`linear-gradient(135deg,${C.brickDark},${C.brick})`, color:"#fff", border:"none", borderRadius:12, fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"Georgia, serif", display:"flex", alignItems:"center", justifyContent:"center", gap:8}}>
                <span>🏡</span> Create an Owner Account
              </button>
              <button onClick={()=>{ setOwnerPrompt(false); setPendingNav({p:"list"}); setAuthModal("login"); }}
                style={{padding:"13px 20px", background:C.cream, color:C.dark, border:`1.5px solid ${C.border}`, borderRadius:12, fontSize:15, fontWeight:600, cursor:"pointer", fontFamily:"Georgia, serif", display:"flex", alignItems:"center", justifyContent:"center", gap:8}}>
                <span>🔑</span> Sign In with Owner Account
              </button>
              <button onClick={()=>setOwnerPrompt(false)}
                style={{padding:"10px", background:"transparent", border:"none", color:C.light, fontSize:13, cursor:"pointer", fontFamily:"Georgia, serif"}}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Navbar */}
      <nav style={{position:"sticky", top:0, zIndex:100, background:C.brickDark, borderBottom:`2px solid ${C.brick}`, height:64, display:"flex", alignItems:"center", padding:"0 28px", justifyContent:"space-between"}}>
        <button onClick={()=>go("home")} style={{background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:10}}>
          <span style={{fontSize:26}}>🏠</span>
          <span style={{fontSize:22, fontWeight:800, color:"#fff", fontFamily:"Georgia, serif", letterSpacing:-0.5}}>RentNest</span>
          <span style={{fontSize:11, color:C.goldL, fontStyle:"italic"}}>your next home</span>
        </button>
        <div style={{display:"flex", gap:8, alignItems:"center"}}>
          {user ? (
            <UserMenu user={user} onDashboard={()=>go("dashboard")} onLogout={logout}/>
          ) : (
            <>
              <button onClick={()=>setAuthModal("login")}
                style={{padding:"9px 18px", background:"transparent", color:"rgba(255,255,255,0.9)", border:"1px solid rgba(255,255,255,0.35)", borderRadius:8, fontSize:14, fontWeight:600, cursor:"pointer", fontFamily:"Georgia, serif"}}>
                Sign In
              </button>
              <button onClick={()=>setAuthModal("register")}
                style={{padding:"9px 18px", background:C.gold, color:C.brickDark, border:"none", borderRadius:8, fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"Georgia, serif"}}>
                Register
              </button>
            </>
          )}
        </div>
      </nav>

      {page==="home" && (
        <HomePage
          onSearch={filters=>go("listings",{filters})}
          onListProperty={goListProperty}/>
      )}
      {page==="listings" && (
        <ListingsPage
          allProperties={allProperties}
          initialFilters={searchFilters}
          onViewProperty={p=>go("detail",{property:p})}
          onHome={()=>go("home")}/>
      )}
      {page==="detail" && selectedProperty && (
        <PropertyDetailPage
          property={selectedProperty}
          onBack={()=>go("listings")}
          onHome={()=>go("home")}/>
      )}
      {page==="list" && user?.role==="owner" && (
        <ListPropertyPage
          ownerName={user.name}
          ownerPhone={user.phone}
          ownerEmail={user.email}
          ownerUserId={user.id}
          onHome={()=>go("home")}
          onPropertyAdded={prop=>{ addProperty(prop); go("dashboard"); }}/>
      )}
      {page==="edit" && user?.role==="owner" && selectedProperty && (
        <ListPropertyPage
          ownerName={user.name}
          ownerPhone={user.phone}
          ownerEmail={user.email}
          ownerUserId={user.id}
          editProperty={selectedProperty}
          onHome={()=>go("home")}
          onPropertyAdded={prop=>{
            setAllProperties(prev=>prev.map(p=>p.id===prop.id?prop:p));
            go("dashboard");
          }}/>
      )}
      {page==="dashboard" && user?.role==="owner" && (
        <OwnerDashboard
          user={user}
          allProperties={allProperties.filter(p=>p.ownerId===user.id)}
          onAddNew={goListProperty}
          onEdit={p=>go("edit",{property:p})}
          onView={p=>go("detail",{property:p})}
          onDelete={id=>setAllProperties(prev=>prev.filter(p=>p.id!==id))}
          onHome={()=>go("home")}/>
      )}

      <footer style={{background:C.brickDark, color:"rgba(255,255,255,0.7)", padding:"32px", textAlign:"center", fontSize:13}}>
        <p style={{margin:"0 0 6px", fontWeight:700, fontSize:16, color:"#fff"}}>🏠 RentNest</p>
        <p style={{margin:"0 0 8px"}}>Finding your next home — from Kerala to Kashmir, across every city in India.</p>
        <p style={{margin:0, fontSize:12, color:"rgba(255,255,255,0.4)"}}>© 2025 RentNest. All rights reserved.</p>
      </footer>
    </div>
  );
}