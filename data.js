// EDIT THIS FILE to update contacts and properties.
const SITE={phone:"+91 00000 00000",whatsapp:"910000000000",email:"hello@example.com",instagram:"https://instagram.com/",facebook:"https://facebook.com/"};
const P=(id,name,city,area,beds,baths,guests,perk,desc,blocked=[])=>({id,name,city,area,beds,baths,guests,perk,desc,blocked,
 images:[id,...(city=="Goa"?["terrace","goa","hero"]:city=="Jaipur"?["jaipur","heritage","pink"]:["mussoorie","hillside","mountain"]).filter(x=>x!=id)],
 amenities:["Wi-Fi","Air conditioning","Equipped kitchen","Daily housekeeping","Parking",perk]});
// blocked = booked nights as "YYYY-MM-DD"
const PROPERTIES=[
P("solara","Villa Solara","Goa","Assagao",3,3,6,"Private pool","A white-walled villa among palms, with a private pool and shaded verandas for slow afternoons.",["2027-01-09","2027-01-10"]),
P("verde","Casa Verde","Goa","Siolim",4,4,8,"Private pool","Bougainvillea, a garden pool and generous rooms for families travelling together."),
P("coastal","The Coastal Escape","Goa","Candolim",2,2,4,"Sea view","A light-filled home close to the coast, made for couples and small families."),
P("banyan","The Banyan Retreat","Goa","Arpora",2,2,4,"Pool access","A calm, leafy retreat with pool access, a short drive from the evening markets."),
P("heritage","Heritage Haven","Jaipur","Jaipur",2,2,4,"Courtyard seating","Warm, elegant interiors inspired by the Pink City."),
P("pink","The Pink Retreat","Jaipur","Jaipur",3,3,6,"Garden terrace","A spacious home built around an open terrace for long evenings."),
P("hillside","Hillside Haven","Mussoorie","Mussoorie",3,3,6,"Balcony with hill views","A cosy hill home with a sheltered balcony facing the trees."),
P("mountain","The Mountain Retreat","Mussoorie","Mussoorie",4,4,8,"Mountain views","Room to gather, with wide windows and crisp mountain air.")];
