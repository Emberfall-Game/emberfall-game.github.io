'use strict';

// The same public records feed every view, including search.
const {entries: records, journal, media, slides, comparisons} = window.CATALOGUE;
const {tags,details,guide} = window.GUIDE;
const destinations = {"building.twin-towers":{"sections":[{"key":"lantern-lounges","title":"The two towers and their lantern lounges","body":"Follow the bands of glass up the two façades. On one side of the road they break just above the arch of Tyne Bridge. On the other, the break comes near the roof. A glazed lounge projects from each opening. The light from these rooms makes it easy to tell the towers apart from across the river.","view":"art.waterfront-return"},{"key":"skybridge","record":"landmark.skybridge","title":"The skybridge and sky garden","body":"The illuminated letters spelling EMBERFALL hang along the Lantern Gallery, an enclosed skybridge between the two residences. Behind the lettering, the gallery meets lift landings at the towers. One level higher, an open promenade threads through the trees of the residents’ sky garden. From the quay, the orchard is just visible above the roofline. Closer to the water, the garden stairs rise beside the bridge piers.","view":"art.skybridge"},{"key":"arrival","title":"Inside the entrances","body":"The street frontage brings the scale of the towers back down to the pavement. Planting and sheltered seats edge the arcade. Glazed entrances open onto concierge areas and dining rooms. The model shows the rooms and their furnishings. A continuous visitor route from here to the upper lounges has yet to be confirmed."},{"key":"garden-stairs","record":"space.garden","title":"The garden stairs","body":"Beside the towers, paired stairs climb from the quay towards the stone piers of Tyne Bridge. Cascades run into basins alongside the steps. Between the two gardens, a bronze relief of the bridge and small reading courts give people a place to pause.","view":"art.garden-court"}],"history":[["17 September 2026","An early study joins two simple blocks high above the ground. The terrace already has railings, benches and built-in planters."],["9 December 2026","The two residences appear with the enclosed gallery and orchard. The gallery sets a new roofline for the neighbouring commercial building, which gains seven storeys."],["10 December 2026","A walking test finds an obstruction on the approach. After the route is cleared, both directions and the residential stairs are checked again."],["12 December 2026","Continuous paving through the stone arches and a planted court connect the neighbourhood to the bridge."],["14 December 2026","A return to the earlier waterfront camera shows how the skyline has changed. A second pair of views compares the towers in Blender and the Developer Edition."]],"compare":[["art.twin-towers","art.twin-towers-ingame"],["art.skybridge","art.skybridge-ingame"],["art.first-waterfront","art.waterfront-return"],["art.first-residences","art.twin-towers"]]},"building.ironclad":{"sections":[{"key":"baltic-mill","record":"building.baltic","title":"The historic Baltic Mill","body":"From the river, the long brick frontage and tall bays of the former flour mill give the building its familiar outline. The name across the façade has changed. In Emberfall’s reimagining of the Baltic, the mill, its gantry and the trusses above it form the base of Ironclad Headquarters. That mix of restored masonry and new construction is a reminder of how reconstruction reshaped Tyneside.","view":"art.baltic-mill"},{"key":"tower","title":"The headquarters tower","body":"Look just above the mill’s roof. A dark truss runs across the gap between the brickwork and the tower. Above this transfer gallery, folded ribs rise up the glass. The long, low profile of the mill makes the blade of the new tower look narrower still."},{"key":"entrance","title":"Forecourt and reception","body":"At street level a suspended canopy projects beyond the glass doors. A ramp and steps lead from the forecourt to the entrance. The reception desk is visible behind the glazing. Access to the upper floors is still undecided.","view":"art.ironclad-entrance"}],"history":[["15 September 2026","An early study takes the Baltic as its starting point. The roof truss and the tower are already part of the design."],["8 December 2026","Three Blender studies show the headquarters from different heights. The view over the Tyne sets the tower against the skyline. The two closer views pick out the mill frontage and the sheltered entrance."]]},"building.commercial":{"sections":[{"key":"coffee-bar","record":"business.coffee","view":"art.quay-coffee"}],"compare":[["art.first-roofline","art.roofline-return"],["art.river-elevation","art.first-roofline"]]},"building.advertising":{"sections":[{"key":"underpass","record":"space.junction","body":"Follow the road beneath the cylindrical screens. Two lanes run through the junction underpass beneath the transfer deck. A side road turns off towards the lower buildings. The view from outside shows how the two routes meet."}],"compare":[["art.advertising-junction","art.advertising-junction-ingame"],["art.first-river","art.junction-view"]]},"building.hall":{"sections":[{"key":"reception","record":"space.reception","title":"The entrance and reception","body":"A deep canopy shelters the glass doors on the public terrace. Just inside, a timber wall runs behind the reception counter. Internal bridges link the upper landings above the planted concourse.","view":"art.concord-reception"}],"compare":[["art.concord-entrance","art.concord-entrance-ingame"]]},"space.quayside":{"pinLabel":"Marker at the water stair","sections":[{"key":"orchard","record":"space.orchard","title":"Orchard terraces","body":"Beside the orchard, water drops in broken sheets from one terrace to the next. Follow the chain of pools and weirs down towards the river."},{"key":"water-stair","record":"space.stairs","title":"The water stair","view":"art.market-gallery"},{"key":"terraces","record":"space.terraces","view":"art.terrace-returns"},{"key":"pool","record":"space.pool","view":"art.riverwalk"}],"compare":[["art.water-stair","art.water-stair-ingame"]]},"landmark.swing":{"sections":[{"key":"pilot-island","record":"landmark.island"}],"compare":[["art.two-crossings","art.two-crossings-ingame"]]},"landmark.high-level":{"sections":[{"key":"hover-train","record":"poi.hover-train","title":"Above the arches · The hover train"},{"key":"electric-train","record":"poi.heritage-train","title":"Inside the arches · The electric train"}],"compare":[["art.rail-gallery","art.rail-gallery-ingame"]]},"building.mori":{"sections":[{"key":"displays","record":"landmark.mori-screens"},{"key":"gallery","record":"space.mori-gallery","view":"art.mori-gallery"},{"key":"lounge","record":"space.mori-lounge","view":"art.mori-lounge"}],"compare":[["art.mori-tower","art.mori-tower-ingame"]]},"space.landing":{"sections":[{"key":"turning-court","record":"space.turning","view":"art.orchard-court"},{"key":"bridge-quarter","record":"street.bridge-quarter"}]}};
const institutions = {"profiles":{"history.concord":{"type":"Governing order","workplace":"Concord Headquarters · The Falls","colour":"#EBA370","accent":"#FFC796","photo":"art.concord-archive","caption":"The curved roof of Concord Headquarters above the gardens","chapter":3,"stories":[{"title":"A new capital on the Tyne","text":"After the Third World War, Emberfall became the Concord’s global capital. The public promise of this new order is peace through a shared reconstruction. The most visible expression of that promise is the civic terrace on the river. A canopy stretches out over glass doors, with a reception hall behind them.","refs":["history.reconstruction","building.hall","district.falls"]},{"title":"Power in everyday life","text":"A government can promise a better standard of living. The cost of a journey, the contents of a home and the treatment available at a clinic bring that promise into focus. Vireon, Core-Line, Halcyon and Meridian shape different parts of daily life. Their influence extends well beyond the districts where their names are most visible.","refs":["economy.income","economy.charters"]},{"title":"Who enforces the rules?","text":"The Concord owns Ironclad. The Police deal with everyday incidents under its authority. The Murmuration is the city’s surveillance network, a source of public reassurance for some and unease for others. The proposed relationship between a person’s record and their access to services is called Standing.","refs":["corporation.ironclad","culture.police","technology.murmuration","economy.standing"]}],"brands":[],"proposal":"We’d like the walk between the Concord’s gardens and Ironclad’s headquarters to tell you something about how power feels here. The role of these places in play remains open.","components":{"facilities":"The civic hall occupies a high terrace above the river. Its folded shell draws on the Sage in Gateshead. The public approach, gardens and reception appear in the current architectural studies."}},"corporation.vireon":{"type":"Transport, aerospace and infrastructure","workplace":"Vireon district · The station","colour":"#E8272C","accent":"#F2F2F2","photo":"art.rail-gallery","caption":"High Level Bridge shows the transport ideas behind the setting. Both trains are stationary models.","chapter":4,"stories":[{"title":"A city built around the station","text":"The Vireon district takes its identity from the station. Beyond the city, the working ideas for Shieldon and Ashcliffe draw on the North East’s railway and industrial heritage. A Vireon Transit connection would give those towns a place in the daily journey to Emberfall. Routes and stops are still under consideration.","refs":["district.vireon","world.main","district.sidings"]},{"title":"Who gets to travel above the road?","text":"Wheeled cars are the everyday option. A hover vehicle would be a different proposition, expensive enough to be associated with premium taxis, emergency transport and the wealthiest travellers. Even Vireon’s most ambitious consumer models would occupy a different market from the bespoke cars of Charter Holders.","refs":["technology.transport","economy.charters"]}],"brands":[{"key":"transit","name":"Vireon Transit","product":"Public hover-rail","body":"Vireon’s proposed public hover-rail could connect the station in the Vireon district to Shieldon and Ashcliffe. For a commuter, those places could be a train ride apart. Routes and stops remain open. The hover train on High Level Bridge is a stationary study.","refs":["district.vireon","world.main"]},{"key":"velocity","name":"Vireon Velocity","product":"Ground vehicles","body":"Vireon’s everyday cars run on wheels. They’re the ordinary driver’s option in a city where a hover car would be beyond most budgets. Traffic keeps left and the driver sits on the right.","refs":["corporation.vireon/ascent","technology.transport"]},{"key":"ascent","name":"Vireon Ascent","product":"Premium hover vehicles","body":"Vireon’s premium hover vehicles would be rare enough to turn heads. A resident might see one as an expensive taxi. Even for someone who could afford their own, that would be a different purchase from the bespoke cars associated with Charter Holders.","refs":["corporation.vireon/velocity","economy.charters"]},{"key":"pulse","name":"Pulse","product":"Energy drinks","body":"The same Vireon that makes vehicles could put its colours on a can of energy drink. A red glow from a vending machine might make Pulse more familiar to someone on foot than anything in a showroom.","refs":["corporation.vireon/velocity","culture.tyneside"]}],"proposal":"Choosing between public transport and owning a vehicle could become part of how a player gets to know the region. Fares, routes and vehicle ownership are still being explored.","components":{"vehicles":"The Heritage Coupe is a separate R05 model study. Its manufacturer has yet to be established."}},"corporation.core-line":{"type":"Logistics, food and retail","workplace":"Core-Line district · Industrial waterfront","colour":"#1E5AA8","accent":"#D4AF37","photo":"art.commercial-arcade","caption":"A shopping arcade in The Falls. The view illustrates city retail and does not identify a particular outlet.","chapter":4,"stories":[{"title":"From the waterfront to a flat","text":"Core-Line’s planned district sits beside the industrial waterfront. Warehouses and a drone port would connect the city’s supply of raw materials to the people making things at home. A meal, a replacement device and a kitchen table all begin somewhere along that chain.","refs":["district.core-line","district.industrial","district.south-bank"]},{"title":"The price of a table","text":"An OKEA design would print as flat parts. You supply the time and labour to assemble them. A more expensive design might arrive as a finished piece. That difference is small enough to fit inside a flat and large enough to say something about class in Emberfall.","refs":["technology.printing","economy.income","economy.charters"]}],"brands":[{"key":"okea","name":"OKEA","product":"Affordable furniture blueprints","body":"Core-Line’s budget range would sell flat-pack furniture blueprints. Imagine choosing a table for a flat on South Bank. You supply the materials to a ceiling-mounted matter printer. In the proposed interaction, the legs and top come out separately for you to assemble. A pricier Vale & Rowe design could emerge ready to use.","refs":["district.south-bank","technology.printing","economy.charters","economy.income"]},{"key":"fresh","name":"Core-Line Fresh","product":"Meal designs and groceries","body":"Core-Line’s grocery range would let you print dinner from a meal blueprint. A desktop printer still needs organic material. Even in this kitchen, someone has to supply the ingredients.","refs":["technology.printing","economy.income"]},{"key":"nexa","name":"Nexa","product":"Consumer electronics","body":"Nexa is Core-Line’s proposed range of phones, home electronics and legal cyberdeck shells. A replacement device would depend on the supply of the scarcer materials used in complex electronics.","refs":["technology.printing","corporation.core-line/express"]},{"key":"express","name":"Core-Line Express","product":"Drone deliveries","body":"Core-Line’s proposed delivery service would bring household supplies by drone. Follow the little gold arrows from a parcel back to the warehouses planned for the Core-Line district.","refs":["district.core-line","district.parkside","district.sidings"]}],"proposal":"Furnishing a home could involve choosing between a cheaper design you put together yourself and a finished piece. The assembly controls, prices and range of rooms are still open.","components":{"robotics":"Delivery drones are part of the logistics concept. Service areas and flight paths are undecided.","equipment":"A small desktop printer would handle food and everyday objects. A larger ceiling-mounted unit could produce furniture and clothing."}},"corporation.halcyon":{"type":"Healthcare, biotechnology and genetics","workplace":"Halcyon district · Old university area","colour":"#FFFFFF","accent":"#3CB878","photo":"art.water-stair","caption":"The gardens in The Falls illustrate the contrast between a pleasant public space and private wellbeing services.","chapter":4,"stories":[{"title":"A district around medicine","text":"The old university area gives the Halcyon district its starting point. We’re exploring how clinical towers and historic stone could share a street. Medicine and genetic science are central to the company’s work. Wellness products would take its name far beyond the clinics.","refs":["district.halcyon","district.parkside"]},{"title":"A treatment within reach","text":"What a doctor can do and what a patient can afford are different questions. In the proposed economy, medical care would make a claim on the same monthly allowance as a home and clothing. The scope of treatments and the rules governing access are still open.","refs":["economy.income","economy.standing","economy.charters"]}],"brands":[{"key":"care","name":"Halcyon Care","product":"Clinics and insurance","body":"Halcyon’s proposed network of clinics and insurance services raises a household question. How much of this month’s basic income is left for treatment once you’ve paid for a home?","refs":["economy.income"]},{"key":"renew","name":"Halcyon Renew","product":"Virtual wellbeing","body":"Halcyon would use immersive worlds for VR therapy and wellness. A resident looking for games instead would turn to Meridian Play. The kinds of treatment available and their cost remain open.","refs":["corporation.meridian/play","corporation.halcyon/care"]},{"key":"vitae","name":"Halcyon Vitae","product":"Health drinks and supplements","body":"Halcyon’s proposed health drinks and supplements would bring a medical company’s colours into the kitchen. The white and green packaging is a design idea. No treatment effects have been established.","refs":["corporation.halcyon/care","corporation.halcyon/renew"]}],"proposal":"A visit to a clinic could bring the difference between technological progress and personal means into a player’s own life. Treatment, prices and availability remain design questions.","components":{}},"corporation.meridian":{"type":"Media, entertainment and augmented reality","workplace":"City Centre · Markets and commercial streets","colour":"#FF2FD0","accent":"#00E5FF","photo":"art.advertising-junction","caption":"Advertising Junction in The Falls illustrates the scale of the screens. Their ownership remains open.","chapter":4,"stories":[{"title":"The price of a quiet street","text":"In City Centre, we want the colour and movement of Meridian’s media to compete with the bustle of the markets. In Northern Heights, a street almost free of advertising could be a more convincing sign of wealth than a wall of luxury brands.","refs":["district.city-centre","district.northern-heights","building.advertising"]},{"title":"What appears in public","text":"Meridian’s interests include how information appears in augmented reality. One proposal concerns the visibility of Standing, the city’s reputation system. The distinction matters. Showing a record, observing a street and enforcing the law are three different roles.","refs":["economy.standing","technology.murmuration","corporation.ironclad"]}],"brands":[{"key":"live","name":"Meridian Live","product":"Streaming and television","body":"Meridian’s streaming network would bring reality shows onto screens at home and into adverts above the street. You could recognise the faces, and the clothes they wear, without watching a whole episode.","refs":["corporation.meridian/aurora","district.city-centre"]},{"key":"play","name":"Meridian Play","product":"Virtual entertainment","body":"Meridian’s VR games would give residents a way to spend a free evening. Halcyon Renew explores a different use for virtual worlds, therapy. Playing Emberfall itself in VR remains a longer-term ambition.","refs":["corporation.halcyon/renew","mechanic.exploration"]},{"key":"aurora","name":"Aurora","product":"Fashion","body":"Meridian’s proposed designer clothing range follows personalities on entertainment feeds. A season’s look could travel from a screen above the market to the clothes people wear below it.","refs":["corporation.meridian/live","district.city-centre"]}],"proposal":"Changing signs, fashion and shared entertainment could give people a reason to look up on a familiar route. How displays respond to the street or to a particular person is still being designed.","components":{}},"corporation.ironclad":{"type":"Enforcement and security","workplace":"Concord-owned · The Falls","colour":"#4A4A4A","accent":"#C41E3A","photo":"art.baltic-mill","caption":"The Baltic Mill beneath the headquarters tower on the Tyne","chapter":5,"stories":[{"title":"The authority behind the uniform","text":"Ironclad belongs to the Concord. Its headquarters rise from the Baltic Mill in The Falls. The dark vertical tower and the long, open approach to Concord Headquarters present two very different public faces of the same governing order.","refs":["history.concord","building.ironclad","building.hall"]},{"title":"On an ordinary street","text":"A local Police officer would normally deal with a routine incident. The Police sit within Ironclad’s authority. The intention is for an officer to feel approachable in circumstances where the arrival of Ironclad would make people uneasy.","refs":["culture.police","district.falls"]},{"title":"What the city sees","text":"The Murmuration is the citywide network of cameras and drones. It observes public space. Standing is a separate proposal for how reputation might affect access to goods or places. The extent of the link between those systems and enforcement is still being designed.","refs":["technology.murmuration","economy.standing"]}],"brands":[{"key":"reserve","name":"Ironclad Reserve","product":"Police recruitment","body":"Ironclad’s proposed name for Police recruitment. Someone looking to join the Police could encounter it on a poster asking residents to serve their community. Local officers would handle everyday incidents under Ironclad’s authority.","refs":["culture.police","history.concord"]},{"key":"defense-systems","name":"Ironclad Defense Systems","product":"Home and business security","body":"Ironclad’s proposed name for home and business security products. A resident might recognise the enforcement organisation from a product at home or work before ever meeting an officer.","refs":["corporation.ironclad/reserve","culture.police"]}],"proposal":"An encounter with the Police could feel very different from the arrival of Ironclad. The rules governing those encounters and their consequences remain open.","components":{"uniforms":"Understated grey clothing and sparse markings are a visual direction for Ironclad. Final uniform designs are still open.","facilities":"Ironclad Headquarters combines the rebuilt flour mill with a new tower. The current studies show the forecourt and entrance. They do not confirm interior access."}}},"topics":{"world.main":{"title":"Beyond the city","text":"Shieldon and Ashcliffe are two working ideas for towns beyond Emberfall. Shieldon takes its cue from the railway heritage of Shildon. Ashcliffe draws on Newton Aycliffe’s industrial past for the idea of a company town. We’re also considering a Tynemouth-inspired coast, forests, the open moors and a city shaped by the surviving architecture of Durham. Vireon Transit could link both towns to Emberfall. The current map covers the city plan alone.","chapter":1,"refs":["corporation.vireon/transit","history.reconstruction"]},"history.reconstruction":{"title":"What survived","text":"Some of Tyneside’s masonry survived the Third World War. Other buildings were restored. Follow the road from Tyne Bridge between The Falls Towers, or look at the old brick frontage of the Baltic Mill beneath Ironclad Headquarters. The old city is still visible inside the new one.","chapter":2,"refs":["building.ironclad","technology.rebuilding","history.concord"]},"technology.rebuilding":{"title":"A different working day","text":"Advances in energy and artificial intelligence let machines coordinate their work. Robotics and faster manufacturing helped the new capital rise around the old crossings. A resident could see the results from the river, then feel the other consequence at home. Paid work is hard to find.","chapter":2,"refs":["history.reconstruction","economy.income"]},"technology.transport":{"title":"By road and rail","text":"Traffic keeps left and drivers sit on the right. Vireon Velocity is our idea for everyday wheeled cars. Vireon Ascent would take wealthier travellers above the road. To go farther, Vireon Transit could connect the station to Shieldon and Ashcliffe. Both the electric train and the hover train on High Level Bridge are stationary models.","chapter":7,"refs":["corporation.vireon/transit","corporation.vireon/velocity","corporation.vireon/ascent","landmark.high-level"]},"culture.police":{"title":"Reporting an incident","text":"Reporting a crime would usually bring you into contact with a local officer. The Police work under Ironclad, the Concord’s more militarised enforcement arm. The Murmuration is the surveillance network of cameras and drones. A police recruitment poster would give residents another glimpse of who runs the service.","chapter":5,"refs":["corporation.ironclad","history.concord","technology.murmuration"]},"technology.murmuration":{"title":"A record of public life","text":"The name evokes a flock moving together. Cameras and drones watch public places in the name of safety. An officer deals with incidents on the ground. How the network’s observations might affect Standing, a proposed measure of reputation, is still under discussion.","chapter":5,"refs":["culture.police","economy.standing","corporation.ironclad"]},"economy.income":{"title":"A month in a new flat","text":"Imagine paying for housing, then having to choose between replacing a table and keeping enough for a visit to a clinic. An affordable blueprint could help if you can put the parts together yourself. Standing concerns permission to use a design. Basic income concerns your budget. Token values and the rules for receiving support are still open.","chapter":6,"refs":["district.south-bank","corporation.core-line/okea","corporation.halcyon/care","district.lowside"]},"economy.standing":{"title":"Money and permission","text":"Imagine receiving your basic income, buying materials and saving up enough for a design. You could still lack permission to print it. That is one possible effect of Standing. How reputation would change and what connection it might have to the Murmuration are open questions.","chapter":6,"refs":["technology.murmuration","corporation.meridian","technology.printing","economy.income"]},"economy.charters":{"title":"Who can run a business?","text":"Money might let you buy expensive furniture. It cannot grant the commercial privileges of a Charter. Compare a table you assemble from an OKEA design with the proposed Vale & Rowe range. Even a luxury piece might come from a printer. Which designs and methods a Charter would cover is still open.","chapter":6,"refs":["corporation.core-line/okea","technology.printing","district.northern-heights","economy.income"]},"technology.printing":{"title":"From a blueprint to a table","text":"A proposed OKEA design would arrive as individual parts from a ceiling-mounted printer. Assembling them yourself would be part of the price of choosing a cheaper design. A premium piece might print fully assembled. The printer would still need the right material, and permission to use the design could matter just as much as owning the machine.","chapter":7,"refs":["corporation.core-line/okea","corporation.core-line/fresh","district.south-bank","economy.charters","economy.standing"]},"district.south-bank":{"title":"Housing and an ordinary budget","text":"What does it take to furnish a first flat? We’re exploring a home where a matter printer could turn a blueprint into a set of parts. Assemble a table yourself and there might be more of the month’s spending money left for groceries. A desktop printer could make dinner. The homes and interactions are still being designed. Home security is another expense a household might consider.","chapter":6,"refs":["corporation.core-line/okea","technology.printing","economy.income","economy.charters"]},"district.halcyon":{"title":"Medicine and the neighbourhood","text":"The early idea places biotechnology and healthcare near the old university buildings. We want the contrast between stone façades and new clinical architecture to be visible from the street. Specific clinics are still undecided. The Halcyon range would also extend into homes through health drinks and supplements.","chapter":4,"refs":["corporation.halcyon","district.parkside"]},"district.city-centre":{"title":"Above the markets","text":"Meridian’s influence could show up in entertainment and fashion displays above the commercial streets. The plan draws on the density of Grainger Town and its mix of old stone, shops and market life.","chapter":4,"refs":["corporation.meridian","district.northern-heights"]},"district.core-line":{"title":"Supplying the city","text":"Plans for the Core-Line waterfront include delivery drones, warehouses and printer materials. Imagine tracking a parcel across town, then using its contents to print dinner or put together an OKEA table. The supply chain matters even in a home that makes its own goods.","chapter":4,"refs":["corporation.core-line","corporation.core-line/express","district.south-bank"]},"district.vireon":{"title":"Journeys beyond the station","text":"The station is the starting point for the Vireon district. The proposed Vireon Transit network could connect Emberfall to Shieldon and Ashcliffe. The showrooms we’re considering here would put wheeled cars alongside far more expensive hover vehicles. Exact routes and stops remain open.","chapter":4,"refs":["corporation.vireon","corporation.vireon/transit","world.main"]},"culture.tyneside":{"title":"Working out where you belong","text":"What sounds like home after reconstruction? We want local speech and humour to carry through conversations in pubs and markets. Little Earth and Chinatown bring other tastes and languages to the mix. Look beyond Emberfall to Shieldon and Ashcliffe for two ideas rooted in the region’s railways and industry.","chapter":8,"refs":["district.little-earth","district.chinatown","district.japantown","world.main"]},"character.companions":{"title":"Time between jobs","text":"What makes someone stick by you when things go wrong? The people you get to know in the main story should have interests and loyalties of their own. A conversation over dinner might tell you as much as a difficult decision made together. We want time for quiet activities between jobs, too. The cast and relationships are still taking shape.","chapter":9,"refs":["narrative.premise","mechanic.exploration"]},"narrative.premise":{"title":"Living with the consequences","text":"It can be hard to keep a roof over your head within sight of The Falls Towers. Who do you turn to? What would you do for them in return? We want the player’s choices to matter to their companions long after a difficult day. The campaign and side stories are still being written.","chapter":9,"refs":["character.companions","history.concord","economy.income"]},"mechanic.exploration":{"title":"Between stories","text":"In the riverside gardens, it’s easy to imagine sitting beside a friend and watching the river. That kind of shared free-roam is an ambition alongside solo exploration with companions. Could a friend join a story mission too? We’re exploring the idea, but campaign co-op remains undecided. The current build is for testing walking routes.","chapter":10,"refs":["character.companions","space.quayside","technology.transport"]}},"chapters":[["world.main","district.falls","landmark.high-level"],["technology.rebuilding","landmark.tyne"],["building.hall","space.quayside","corporation.ironclad"],["corporation.vireon","corporation.halcyon","corporation.meridian","corporation.core-line/okea"],["culture.police","technology.murmuration","economy.standing","building.ironclad"],["economy.charters","economy.standing","district.lowside","district.northern-heights"],["corporation.core-line/okea","technology.transport","corporation.halcyon"],["district.japantown","district.little-earth","district.chinatown","space.landing"],["character.companions","economy.income"],["character.companions","building.twin-towers","landmark.high-level"]],"labels":{"corporation.core-line/okea":"OKEA furniture","district.south-bank":"Housing on South Bank","economy.charters":"Social class and Charter Holders","economy.income":"Work and universal basic income","technology.murmuration":"The Murmuration","technology.transport":"Vehicles and public transport","corporation.ironclad":"Ironclad · Enforcement","history.concord":"The Concord"}};
// Old URLs, photograph IDs and history still refer to the exact component.
const redirects = new Map();
for (const [id, group] of Object.entries(destinations)) {
  for (const part of group.sections) if (part.record) redirects.set(part.record,{id,key:part.key});
}
const destination = id => redirects.get(id)?.id || id;
const articlePath = id => {
  const ref = redirects.get(id);
  return 'encyclopedia/' + (ref ? ref.id + '/' + ref.key : id);
};
const distinct = list => [...new Set(list)];
const groups = new Map();
const currentFacts = new Map();
const entries = records.filter(e => !redirects.has(e.id)).map(e => {
  const extra = destinations[e.id];
  if (!extra) return e;
  const components = extra.sections.filter(p=>p.record).map(p=>records.find(t=>t.id===p.record));
  const subjects = [e,...components];
  const collect = key => subjects.flatMap(t=>details[t.id][key]);
  const pairs = (extra.compare||[]).map(([left,right])=>comparisons.findIndex(c=>c.left===left && c.right===right));
  const sections = extra.sections.map(p=>{
    const record = components.find(t=>t.id===p.record);
    return {...p,title:p.title||record.title,body:p.body||record.summary};
  });
  const images = distinct([details[e.id].images[0],...sections.map(p=>p.view),...collect('images'),...(extra.compare||[]).flat()].filter(Boolean));
  currentFacts.set(e.id,{
    ...details[e.id], images,
    districts:distinct(collect('districts')),groups:distinct(collect('groups')),
    aliases:distinct([...collect('aliases'),...components.map(c=>c.title),...sections.flatMap(p=>[p.title,p.body])])
  });
  groups.set(e.id,{...extra,sections,pairs,kinds:distinct(subjects.map(t=>t.kind))});
  return {...e,relations:subjects.flatMap(t=>t.relations)};
}).map(e=>({...e,parentId:destination(e.parentId),
  relations:e.relations.map(r=>({...r,target:destination(r.target)})).filter(r=>r.target!==e.id)
}));

const $ = selector => document.querySelector(selector);
const main = $('#main');
const dialog = $('#dialog');
const nav = $('#nav');
const menu = $('#menu');
const pages = {
  home:'Home', game:'The Game', 'world-story':'World & Story', atlas:'Atlas', encyclopedia:'Encyclopedia', life:'Life in Emberfall',
  gameplay:'Gameplay', journal:'Journal', roadmap:'Roadmap', gallery:'Gallery'
};
const mediaTypes = {concept:'Concept art',render:'Blender render',modelling:'Modelling screenshot',
  screenshot:'In-game screenshot',wireframe:'Wireframe',video:'In-game footage'};
const {icon, esc, date, number, sentence, eyebrow, link, pair, file, picture, row} = window.EmberfallUI;
const get = (items,id) => items.find(item=>item.id===id);
const credit = m => `${mediaTypes[m.kind]} · ${esc(m.source)}`;
const heroArt = id => get(media,id);
const intro = (label,title,desc='') => `<div class="intro">${eyebrow(label)}<h1>${esc(title)}</h1>${desc?`<p>${esc(desc)}</p>`:''}</div>`;
const sectionHead = (title,destination='') => `<div class="section-head"><h2>${esc(title)}</h2>${destination}</div>`;
let slide = 0;
let currentMedia = 0;
let galleryList = [];
function slideControls(){
  const m=heroArt(slides[slide]);
  return `<div class="controller">${pair('slide')}<span class="progress">${number(slide+1)}
    <span class="ticks">${slides.map((id,i)=>`<button data-pick="${i}" aria-label="Show ${esc(heroArt(id).title)}" aria-pressed="${i===slide}"></button>`).join('')}</span>
    <span>${number(slides.length)}</span></span></div>
    <button class="image-tag" data-show="${m.id}" aria-label="Expand ${esc(m.title)}"><span>${credit(m)}</span>${icon('expand')}</button>`;
}
function changeSlide(i){
  slide=(i+slides.length)%slides.length;
  const m=heroArt(slides[slide]);
  const active=document.activeElement;
  const selector=active.dataset.pick!==undefined?`[data-pick="${active.dataset.pick}"]`:`[data-action="${active.dataset.action}"]`;
  $('#scene').innerHTML=picture(m,false,true);
  $('#slide-controls').innerHTML=slideControls();
  $('#announcement').textContent=`Image ${slide+1} of ${slides.length}. ${m.title}`;
  $(selector)?.focus({preventScroll:true});
}
function journalCards(items){
  return `<div class="cards">${items.map(j=>`<a class="card" href="#journal/${j.id}">
    <div class="crop">${picture(heroArt(j.media),true)}<span class="stamp">${mediaTypes[heroArt(j.media).kind]} · ${date(heroArt(j.media).date)}</span></div>
    <div class="meta">${esc(j.category)} <span>${date(j.date)}</span></div>
    <h3>${esc(j.title)} ${icon('diagonal')}</h3></a>`).join('')}</div>`;
}
const newest = (a,b)=> b.date.localeCompare(a.date);
function home(){
  return `<section class="hero" aria-label="Emberfall architectural renders">
    <div id="scene">${picture(heroArt(slides[slide]),false,true)}</div>
    <div class="shell stage">
      <div class="hero-copy">${eyebrow('In development')}
        <h1><img src="title.svg" alt="Emberfall"></h1>
        <p class="standfirst">An open-world cyberpunk game set in a reimagined North East of England.</p>
        <div class="actions"><a class="cta" href="#world-story">World &amp; Story ${icon('next')}</a>
        <a class="ghost" href="#atlas">Explore the atlas ${icon('diagonal')}</a></div>
      </div>
      <div id="slide-controls">${slideControls()}</div><span id="announcement" class="sr" aria-live="polite"></span>
    </div>
  </section>
  <section class="shell feed">${sectionHead('Development journal',link('journal','View all entries'))}
    ${journalCards(['journal.gate','journal.coupe','journal.towers'].map(id=>get(journal,id)))}
  </section>
  <section class="shell feature-index">${sectionHead('Explore the city',link('encyclopedia','Encyclopedia'))}${cardGrid(['building.hall','building.ironclad','district.japantown'].map(id=>get(entries,id)))}</section>
  <section class="shell vehicle-banner"><a href="#encyclopedia/vehicle.heritage-coupe">${picture(coupeArt('side'))}</a><div>${eyebrow('Blender study  /  R05')}<h2>Heritage Coupe</h2><p>From the first dashboard to the curve of the rear wings.</p>${link('encyclopedia/vehicle.heritage-coupe','Explore the vehicle study')}</div></section>
  <section class="shell promo">${picture(heroArt('art.water-stair'))}
    <div>${eyebrow('World atlas')}<h2>From The Falls to Japantown</h2><p>Find the towers on the waterfront, then follow the crossings and the garden stairs down to the river.</p>
    <a class="cta" href="#atlas">Open the atlas ${icon('map')}</a></div></section>`;
}

const profiles={
  game:{label:'The Game',title:'A future drawn from Tyneside',art:'art.twin-towers',body:[
    'Emberfall is an independent open-world cyberpunk game inspired by Newcastle, Tyneside and the wider North East of England.',
    'After the Third World War, a new capital rose on the Tyne. In Emberfall, the old bridges and stone façades of Tyneside stand alongside towers built at extraordinary speed. The city is home to the Concord, the governing order that emerged after the war.',
    'Emberfall is a solo project. The design process includes AI-assisted concept artwork. Here you can compare Blender renders with screenshots from the development build.'],next:['encyclopedia/history.reconstruction','Read about reconstruction']},
  life:{label:'Life in Emberfall',title:'At street level',art:'art.market-aisle-ingame',body:[
    'In the arcade by the water, tables spill out towards the quay. An orchard crosses the road from Tyne Bridge, suspended between two towers.',
    'Emberfall draws people from across the world. We want the sound of the North East to survive in the way people talk, joke and find their way around the city.',
    'When machines do much of the work, what fills a day? Some people have time to spare. Others are still looking for a way to make ends meet.'],next:['encyclopedia','Browse the encyclopedia']},
  gameplay:{label:'Gameplay',title:'A world to inhabit',art:'art.twin-towers-ingame',body:[
    'We want to make room for quieter moments between stories, from a meal with a friend to watching the city from the river steps. Exploring together is a goal for multiplayer. A solo experience with companions matters just as much.',
    'A playable development build has been used to test walking routes at the waterfront. Some views are taken with an inspection camera. Access to individual rooms and the details of gameplay are still taking shape. No public download is available.'],next:['encyclopedia/vehicle.heritage-coupe','See the first vehicle study']}
};
function profile(key){
  const p=profiles[key],m=heroArt(p.art);
  return `<div class="shell page split"><article>${intro(p.label,p.title)}${p.body.map(t=>`<p>${readText(t,key)}</p>`).join('')}${link(...p.next)}${link('world-story','World & Story')}</article>
    <figure>${picture(m,false,true)}<figcaption>${credit(m)}</figcaption>${m.kind==='screenshot'?runtimeNote():''}</figure></div>`;
}
function roadmap(){
  const stages=[
    ['September 2026','The first studies','Early studies place a skybridge between two blocks. A terrace, benches and planting give the crossing a purpose beyond the view.'],
    ['8–10 December','A waterfront to walk through','The towers and their glazed gallery take shape. Walking tests in a playable development build lead to changes at the approach and the stairs.'],
    ['11–12 December','From the quay to the bridges','Stair halls inside the stone piers meet the garden stairs. High Level Bridge gains two separate rail levels, each with a stationary train.'],
    ['13–14 December','Around the landing','A market, dining rooms and a turning court come together near Millennium Bridge. The new gate frames the walk from the street. These are architectural studies. Shops, traffic and access to upper floors remain open questions.'],
    ['13 December','Heritage Coupe','The fifth Blender study revises the stance, wheel dishes and coachwork. The right-hand-drive vehicle is still being modelled. Driving and game integration remain unverified.'],
    ['Longer term','Time together','Exploring with friends and, further ahead, the possibility of VR are design ambitions. No multiplayer mode or VR release is confirmed.'],
    ['Further ahead','Beyond the waterfront','The rest of the city and the wider North East remain in development. The shape of the wider world is still undecided.']
  ];
  return `<div class="shell page">${intro('Project progress','Roadmap','A short record of progress and open ideas. No release window has been announced.')}
  <div class="timeline">${stages.map(([when,title,desc])=>`<div><strong>${when}</strong><section><h2>${title}</h2><p>${readText(desc)}</p></section></div>`).join('')}</div>${link('journal','Read the journal')}</div>`;
}
function journalPage(id){
  if(!id)return `<div class="shell page">${intro('Project notes','Development journal','Notes on making Emberfall, from the first city streets to the shape of the skyline.')}
    ${journalCards([...journal].sort(newest))}</div>`;
  const j=get(journal,id);
  if(!j)return missing();
  const m=heroArt(j.media);
  return `<article class="shell page article">${link('journal','All entries')}
    ${intro(`${j.category}  /  ${date(j.date)}`,j.title)}
    <figure><button data-show="${m.id}">${picture(m,false,true)}</button><figcaption>${credit(m)} · ${date(m.date)}${m.date!==j.date?' · Later view':''}</figcaption></figure>
    <div class="prose">${j.body.map(p=>`<p>${readText(p)}</p>`).join('')}${link(articlePath(j.entry),placeName(destination(j.entry)))}</div>${id==='journal.towers'?comparison(comparisons[1],1):''}</article>`;
}

// Atlas browsing uses parent links. No coordinates or speculative borders are inferred.
const places=entries.filter(e=>e.parentId||e.kind==='world');
const children=id=>places.filter(e=>e.parentId===id);
const statuses=e=>`<dl class="statuses"><div><dt>Subject</dt><dd>${esc(sentence(e.kind))}</dd></div>
  <div><dt>Development</dt><dd>${esc(sentence(e.implementationStatus))}</dd></div></dl>`;
function directory(id){
 const e=get(places,id);
 if(!e)return missing();
 if(e.kind==='district')return districtPage(e,true);
 if(e.kind==='city'||e.kind==='world')return overview(e,true);
 return encyclopedia(id);
}
let mapObserver;
// Each marker retains the original coordinates of a single verified subject in the uncropped view.
const maps=window.WATERFRONT;
const findSite=id=>maps.some(v=>v.points.some(p=>p.entry===id));
function atlas(id='waterfront'){
  if(id!=='waterfront'&&!get(places,id))return missing();
  if(id!=='waterfront'&&!findSite(id))return directory(id);
  return `<div class="shell page chart">
    ${sectionHead('World atlas',link('encyclopedia','Encyclopedia'))}
    <div class="trail"><a href="#atlas/world.main">Wider world</a>${icon('chevron')}<a href="#atlas/city.emberfall">City plan</a>${icon('chevron')}<a href="#atlas">Built waterfront</a></div>
    <div class="quick-places"><span>Find</span>${['building.twin-towers','building.hall','building.ironclad','district.japantown','building.advertising'].map(i=>`<a href="#atlas/${i}">${esc(placeName(i).replace('Headquarters','HQ'))}</a>`).join('')}</div>
    <div class="map-grid"><div class="map-panel">
    <div class="tabs" aria-label="Views of the model">${maps.map((v,i)=>`<button data-frame="${i}">${esc(heroArt(v.media).title)}</button>`).join('')}</div>
    <div class="map-window"><div class="map-layer"></div></div>
    <div class="map-notes"><p class="note">Blender view · 14 December 2026. Markers show building centres and landmark positions. Geographic north is unverified.</p>
    <button class="ghost" id="detail" aria-pressed="false">Zoom in</button><button class="round" id="zoom" aria-label="Expand map">${icon('expand')}</button></div></div>
    <section class="map-key"><label for="pin-choice">Find a landmark</label><select id="pin-choice"></select>
    <div id="pin-story" aria-live="polite"></div></section></div>
    <div class="map-directory">${sectionHead('Places in this view',link('atlas/city.emberfall','All 14 districts'))}
    <p class="note">Choose a place below to bring its marker to the front. Each landmark has one marker in this view.</p>
    <label class="field">${icon('search')}<input type="search" id="lookup" placeholder="Find a name, district or subject…" aria-label="Find a place in this view"></label>
    <div id="map-answers" class="reader-links"></div><div id="place-list"></div><p id="none-here" hidden>No matches here. Try another view or browse the <a href="#encyclopedia">encyclopedia</a>.</p></div></div>`;
}
function bindAtlas(id){
 const layer=$('.map-layer'),select=$('#pin-choice'),currentFrame=()=>maps[active];
 let focus=id,active=0,frame,index=-1;
 function declutter(){
   const win=layer.parentElement,used=[];
   const priorities=[focus,'building.hall','building.ironclad','building.advertising','building.twin-towers','building.mori','building.river-gate','building.court','building.koi'];
   const priority=(e,i)=>i===index?-2:priorities.includes(e)?priorities.indexOf(e):100;
   const ranked=[...layer.querySelectorAll('button')].sort((a,b)=>priority(frame.points[+a.dataset.pin].entry,+a.dataset.pin)-priority(frame.points[+b.dataset.pin].entry,+b.dataset.pin));
   for(const button of ranked){
     const i=+button.dataset.pin,pt=frame.points[i],x=layer.offsetWidth*pt.x/100,y=layer.offsetHeight*pt.y/100;
     const clashes=used.some(([a,b])=>Math.hypot(x-a,y-b)<(layer.offsetWidth<600?16:25));
     button.hidden=clashes;
     if(!clashes)used.push([x,y]);
   }
   const marker=frame.points[index];
   win.scrollLeft=layer.offsetWidth*marker.x/100-win.clientWidth/2;
   win.scrollTop=layer.offsetHeight*marker.y/100-win.clientHeight/2;
 }
 function pick(i){
   index=i;
   const pt=frame.points[i],e=get(places,pt.entry),f=facts(e.id);
   focus=e.id;
   select.value=String(i);
   for(const b of document.querySelectorAll('[data-pin]'))b.setAttribute('aria-pressed',String(+b.dataset.pin===i));
   galleryList=shots(focus);
   const shot=galleryList[0];
   $('#pin-story').innerHTML=`${shot?`<button class="pin-image${focus==='building.ironclad'?' mill-pin':''}" data-show="${shot.id}" aria-label="View ${esc(shot.title)}">${picture(shot,true)}<span>${f.context?'Context · ':''}${badge(shot)}</span></button>`:''}
   ${eyebrow(districtName(focus))}<h1>${esc(e.title)}</h1><p>${readText(e.summary,e.id)}</p><small class="pin-state">${esc(f.status)}${groups.get(focus)?.pinLabel?' · '+esc(groups.get(focus).pinLabel):''}${galleryList.some(t=>t.kind==='screenshot')?' · In-game view available':''}</small>
   ${link('encyclopedia/'+focus,'Read the entry')}${thumbnails(focus,3)}
   ${f.districts.map(d=>link('atlas/'+d,'Explore '+placeName(d))).join('')}`;
   declutter();
   if(location.hash!=='#atlas/'+focus){
      try { history.replaceState(null,'','#atlas/'+focus); }
      catch (error) { if(location.protocol!=='file:')throw error; }
    }
 }
 function draw(n){
   active=n;frame=currentFrame();
   const m=heroArt(frame.media);
   for(const b of document.querySelectorAll('[data-frame]'))b.setAttribute('aria-pressed',String(+b.dataset.frame===n));
   $('#zoom').dataset.show=m.id;layer.innerHTML=picture(m,false,true);
   select.replaceChildren();$('#place-list').replaceChildren();$('#lookup').value='';$('#map-answers').replaceChildren();
   frame.points.forEach((pt,i)=>{
     const e=get(places,pt.entry),label=number(i+1)+' · '+e.title;
     select.add(new Option(label,i));
     const button=document.createElement('button');
     button.className='pin';button.textContent=number(i+1);
     button.title=label;button.setAttribute('aria-label',label);button.dataset.pin=String(i);
     button.style.left=pt.x+'%';button.style.top=pt.y+'%';
     button.onclick=()=>pick(i);
     layer.append(button);
     const card=document.createElement('button');
     card.className='anchor';card.dataset.pin=String(i);card.dataset.name=tidy(keywords(e));
     card.innerHTML=`${picture(shots(e.id)[e.id==='building.ironclad'?1:0],true)}<span><small>${number(i+1)} · ${esc(districtName(e.id))}</small>${esc(e.title)}</span>`;
     card.onclick=()=>{pick(i);$('.map-grid').scrollIntoView({block:'start'});select.focus({preventScroll:true})};
     $('#place-list').append(card);
   });
   let first=frame.points.findIndex(p=>p.entry===focus);
   if(first===-1)first=frame.points.findIndex(p=>p.entry===(n===2?'building.river-gate':'building.twin-towers'));
   pick(Math.max(first,0));
 }
 select.onchange=()=>pick(+select.value);
 $('#detail').onclick=event=>{
   const zoom=layer.classList.toggle('detail');
   event.currentTarget.setAttribute('aria-pressed',String(zoom));
   event.currentTarget.textContent=zoom?'Fit map':'Zoom in';
   declutter();
 };
 $('#lookup').oninput=e=>{
    const q=searchKey(e.target.value);
    const matches=q?findReading(e.target.value,new Set(frame.points.map(p=>p.entry)))
     .filter(t=>t.path.startsWith('encyclopedia/')):[];
    const owners=new Set(matches.map(t=>t.owner));
    $('#map-answers').innerHTML=matches.filter(t=>t.path.split('/').length===3)
     .map(t=>link(t.path,t.title+' · '+t.context)).join('');
    let visible=0;
    for(const b of document.querySelectorAll('#place-list button')){
     b.hidden=!owners.has(frame.points[+b.dataset.pin].entry)&&!b.dataset.name.includes(q);if(!b.hidden)visible++;
    }
    $('#none-here').hidden=visible>0;
 };
 for(const b of document.querySelectorAll('[data-frame]'))b.onclick=()=>{$('#none-here').hidden=true;draw(+b.dataset.frame)};
 if(!findSite(focus))focus='building.twin-towers';
 draw(facts(focus).districts[0]==='district.japantown'&&maps[2].points.some(p=>p.entry===focus)?2:0);
 mapObserver=new ResizeObserver(()=>{if(layer.isConnected)declutter()});
 mapObserver.observe(layer);
}
const coupeId='vehicle.heritage-coupe';
const runtimeNote=()=>`<details class="dev-note"><summary>Developer Edition · About these early captures</summary><p>Captured in Emberfall's Developer Edition using our current development engine. These early builds are used to explore, test and refine the world. The final game is targeting a substantially higher level of visual fidelity, environmental detail and gameplay functionality.</p></details>`;
const coupeArt=key=>heroArt('art.coupe-'+key);
const angles=['front','rear','side'];
function coachwork(){
 const timeline=[
  ['controls','First components','The steering, pedals and centre console establish a right-hand driving position.'],
  ['early','First exterior','A narrow early body brings the wings and lamps together.'],
  ['geometry','R02 · Proportions','The wheelbase changes. The roof, bumpers and arches follow.'],
  ['clay','R03 · A new shell','Without paint, the shape of the front wings is easier to read.'],
  ['preview','R04 · Material study','Celadon returns in a temporary preview of the refined surfaces.'],
  ['cage','R05 · Coachwork','The control edges show how the shoulders and openings take shape beneath the finish.']
 ];
 return `<article class="shell page coachwork">
    ${link('encyclopedia','Encyclopedia')}
    <div class="vehicle-lead"><div>${eyebrow('Vehicle study  /  R05')}
    <h1>Heritage Coupe</h1><p>A low roof, wide arches and a pale celadon finish. Emberfall’s first detailed vehicle study takes its cues from the craft of a hand-built collector’s car.</p>
    <div class="vehicle-facts"><span>Right-hand drive</span><span>R05 · 13 December 2026</span></div></div>
    <div><div id="coach-angle">${plate(coupeArt('front'))}</div>
    <div class="tabs">${angles.map((a,n)=>`<button data-angle="${a}" aria-pressed="${n===0}">${sentence(a)}</button>`).join('')}</div></div></div>
    <div class="prose"><h2>Following the curve</h2>
    <p>Look past the round headlamps to the three openings in the lower bumper. From there the wings flare out over deep-dished wheels. At the back, a narrow strip of red light runs below the low spoiler.</p>
    <p>The current Blender revision focuses on matching the concept and refining the coachwork. The name is provisional and the manufacturer remains open. Driving and in-game integration are still ahead. See how <a href="#encyclopedia/technology.transport" class="read-link">travel in Emberfall</a> is taking shape.</p></div>
    <div class="compare-title" id="section-compare" tabindex="-1"><label for="pair">Compare the studies</label>
    <select id="pair">${comparisons.map((c,i)=>c.left.startsWith('art.coupe-')?`<option value="${i}">${esc(c.title)}</option>`:'').join('')}</select></div>
    <div id="chosen-pair">${comparison(comparisons[13],13)}</div>
    <div class="vehicle-lead earlier" id="section-cabin" tabindex="-1"><div>${plate(coupeArt('cockpit'))}</div><section>${eyebrow('From the archive  /  R02')}<h2>Inside the earlier cabin</h2>
    <p>Five analogue-style instruments sit behind the wheel. Rose-tan upholstery, woven panels and physical switches give the right-hand-drive cabin a mechanical feel.</p>
    <p>This is the historical R02 interior. There is no verified standalone view of the R05 cabin.</p></section></div>
    <div id="section-history" tabindex="-1">${sectionHead('From components to coachwork')}</div>
    <div class="cards">${timeline.map(([key,title,copy])=>`<button data-show="${coupeArt(key).id}" class="card"><div class="crop">${picture(coupeArt(key),true)}</div><div class="meta">${credit(coupeArt(key))}</div><h3>${title}</h3><p>${copy}</p></button>`).join('')}</div>
    <div class="prose"><h2>Next on the model</h2>
    <p>The reflections over the rear wings, the edge of the spoiler and the way the lamps meet the body are still being refined. The door panels need separating from the body before their movement can be checked.</p>
    ${link('journal/journal.coupe','Shaping the Heritage Coupe')}${link('gallery/'+coupeId,'See all vehicle studies')}${link('encyclopedia/technology.transport','Getting around Emberfall')}</div>
 </article>`;
}
function bindCoachwork(){
 if(!$('#coach-angle'))return;
 galleryList=media.filter(m=>m.entry===coupeId);
 document.querySelectorAll('[data-angle]').forEach(button=>button.onclick=()=>{
   document.querySelectorAll('[data-angle]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
   $('#coach-angle').innerHTML=plate(coupeArt(button.dataset.angle));
 });
}

const updated=new Set(["city.emberfall","building.commercial","building.frame","building.steps","landmark.tyne","landmark.high-level","landmark.swing","landmark.millennium","space.landing","building.tea","building.market","landmark.gate","building.court","building.koi","space.quayside","building.hall","building.arcade","history.concord","district.japantown","corporation.vireon","building.sakura","building.mori","space.mori-lounge","space.mori-gallery","landmark.mori-screens","building.river-gate","street.bridge-quarter","space.turning","building.ironclad","building.baltic","building.advertising","space.junction","landmark.viaduct","landmark.island","poi.hover-train","poi.heritage-train","business.coffee","space.orchard","landmark.lantern","space.terraces","landmark.riverwalk","building.riverside","space.reception","district.chinatown","district.vireon","district.halcyon","district.northern-heights","district.parkside","district.sidings","district.lowside","district.industrial","district.core-line","corporation.ironclad","culture.police","corporation.halcyon","corporation.core-line","technology.printing","economy.income","economy.charters","economy.standing","technology.murmuration","character.companions","narrative.premise","mechanic.exploration"]);
const facts=id=>currentFacts.get(id)||details[id];
const shots=id=>facts(id).images.map(heroArt);
const placeName=id=>get(entries,id).title;
const districts=entries.filter(e=>e.kind==='district').sort((a,b)=>a.title.localeCompare(b.title,'en-GB'));
const districtName=id=>facts(id).districts.map(placeName).join(' · ');
const placeIds=['building.twin-towers','history.concord','corporation.core-line','building.ironclad','district.japantown','corporation.vireon','corporation.ironclad','corporation.halcyon','corporation.meridian','vehicle.heritage-coupe','economy.income','building.hall'];
const nameOrder=(a,b)=>a.title.localeCompare(b.title,'en-GB');
const subjects=id=>facts(id).groups.map(n=>tags[n]);
const tidy=x=>x.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g,'');
const searchKey=s=>tidy(s).replace(/^(?:the)?(?:falls)?twin(?=towers)/,'falls');
const keywords=e=>[e.title,...facts(e.id).aliases,e.summary,e.kind,districtName(e.id),...subjects(e.id),...guideKeywords(e.id)].join(' ');
const humanDate=m=>m.kind==='concept'?'Reference recorded '+date(m.date):date(m.date);
const badge=m=>`${m.source==='From the archive'?'Historical ':''}${mediaTypes[m.kind]}`;
const profilesById = new Map(Object.entries(institutions.profiles));
const notesById = new Map(Object.entries(institutions.topics));
const brandIndex = new Map([...profilesById].flatMap(([id,p])=>p.brands.map(b=>[id+'/'+b.key,b])));
const profilePath = (id,key) => 'encyclopedia/'+id+(key?'/'+key:'');
const localLabel = id => institutions.labels[id] || brandIndex.get(id)?.name || placeName(id);
const crosslinks = paths => `<div class="reader-links">${distinct(paths).map(id=>link(profilePath(id),localLabel(id))).join('')}</div>`;
const chapterLink = chapter => link('world-story/'+chapter, guide[chapter-1].title);
function guideKeywords(id){
 const p=profilesById.get(id),t=notesById.get(id);
 if(t)return [t.title,t.text];
 return p?[p.type,p.workplace,...p.brands.flatMap(b=>[b.name,b.product]),...p.stories.map(s=>s.title)]:[];
}
// Search and reading links use the same public routes. Section keys are stable,
// independently of later edits to headings, captions or the order of the cards.
const storyKeys={
 'history.concord':['capital','ordinary-life','authority'],
 'corporation.vireon':['station','access'],
 'corporation.core-line':['supply','assembly'],
 'corporation.halcyon':['district','access'],
 'corporation.meridian':['advertising','visibility'],
 'corporation.ironclad':['authority','street','surveillance']
};
const componentNames={uniforms:'Uniforms',vehicles:'Vehicles',robotics:'Robotics and drone delivery',equipment:'Equipment',facilities:'Facilities'};
const premium={
 title:'Vale & Rowe',
 text:'A table from Vale & Rowe could come out of the printer ready to use. This proposed Charter Holder range gives a household that can afford it a small luxury, the time somebody else would spend assembling an OKEA design. Exactly which privileges a Charter grants is still open.'
};
const everyday={
 'corporation.vireon/velocity':'ordinary car|ordinary cars|car|cars|wheels|normal car|wheeled cars|driving|road vehicles|ground transport|everyday cars|personal transport',
 'corporation.vireon/ascent':'hover car|hover cars|flying car|flying cars|hover taxi|flying taxi|hover vehicles|premium taxi|air taxi',
 'corporation.vireon/transit':'train|trains|rail|rail station|railway|commute|commuting|train station|public transport|hover rail|railway station|station|get out of town|leaving town|travel out of town|leave the city|regional train',
 'corporation.vireon/pulse':'energy drink|energy drinks|vending|drinks can|vending machine|drink can|drinks machine',
 'corporation.core-line/okea':'furniture|flat pack|flat packs|flat pack furniture|cheap furniture|budget furniture|affordable furniture|self assembly|assembly|furniture assembly|furniture blueprints|flat parts|table|build a table|print a table|furnish|furnishing|furnish a flat|furnishing a flat|furnishes a flat|furnish my flat|furnish an apartment|furnishing an apartment|furniture for a flat',
 'corporation.core-line/fresh':'groceries|printed meal|printed meals|food|food printing|print dinner|print food|groceries delivery|grocery|meal design|dinner|kitchen|meals',
 'corporation.core-line/nexa':'consumer tech|phone|phones|smartphone|home electronics|consumer electronics|home devices|cyberdeck|cyberdeck shells|handset',
 'corporation.core-line/express':'parcel|parcels|drone delivery|delivery|deliveries|delivery drone|drone deliveries|household supplies|courier|post',
 'corporation.halcyon/vitae':'health drink|health drinks|supplements|supplement|vitamins|wellness products',
 'corporation.halcyon/renew':'VR therapy|wellness|virtual therapy|virtual treatment|therapy|VR wellness|wellbeing|health VR',
 'corporation.halcyon/care':'clinic|clinics|health insurance|medical insurance|doctor|hospital|afford treatment|health care|medical care|access to treatment|sick',
 'corporation.meridian/live':'reality TV|TV|streaming|television|TV shows|shows|street screens|reality shows|reality television',
 'corporation.meridian/play':'VR games|games|gaming|virtual games|VR gaming|VR entertainment|virtual entertainment|virtual reality games|virtual recreation',
 'corporation.meridian/aurora':'clothes|clothing|designer fashion|fashion|designer clothes|what to wear|outfits|style',
 'corporation.ironclad/defense-systems':'Ironclad Defence Systems|defence systems|business security|security|home security|security systems|security products|shop security',
 'corporation.ironclad/reserve':'recruitment|police recruitment|joining the police|join the police|police jobs|become a police officer|police force recruitment',
 'technology.printing/vale-rowe':'Vale and Rowe|Vale Rowe|premium furniture|luxury furniture|fully assembled|ready assembled|assembled furniture|bespoke furniture|designer furniture',
 'building.twin-towers/skybridge':'skybridge|Lantern Gallery|sky garden|roof garden|roof garden above the bridge|bridge garden|garden above the bridge|rooftop garden|garden on the bridge|orchard|orchard promenade|sky walk|letters|illuminated letters|bridge between the towers|bridge orchard',
 'building.twin-towers/arrival':'entrances|concierge|concierge areas|dining rooms|towers entrance',
 'building.twin-towers/lantern-lounges':'lantern lounge|lantern lounges|residents lounges|glass lounge|tower lounges',
 'building.twin-towers/garden-stairs':'reading courts|bridge steps|garden stairs|garden steps|bronze relief',
 'building.ironclad/baltic-mill':'on top of the mill|building on top of the mill|old mill under the tower|Baltic|Baltic Mill|Baltic flour mill|old flour mill|flour mill|old mill|historic mill|mill under the tower',
 'building.ironclad/tower':'headquarters tower|Ironclad tower|tower on the mill',
 'building.ironclad/entrance':'Ironclad forecourt|Ironclad reception|Ironclad entrance',
 'building.hall/reception':'Concord entrance|Concord reception|civic reception',
 'building.commercial/coffee-bar':'cafe|coffee|coffee shop|coffee bar',
 'building.advertising/underpass':'junction underpass|road under the tower|underpass',
 'space.quayside/orchard':'orchard terraces|weirs',
 'space.quayside/water-stair':'Concord water stair|water stairs|water stair',
 'space.quayside/terraces':'terrace galleries|civic steps',
 'space.quayside/pool':'collection pool|lily pool|garden pool',
 'landmark.swing/pilot-island':'pilot island|control house|pivot',
 'landmark.high-level/hover-train':'hover train|suspended train|upper train|guideway|upper line',
 'landmark.high-level/electric-train':'electric train|heritage train|lower train|lower line|rail gallery',
 'building.mori/displays':'Mori signs|Mori screens|blossom portrait',
 'building.mori/gallery':'Mori gallery|entrance gallery|Mori entrance',
 'building.mori/lounge':'Crown lounge|Mori lounge|Mori Tower lounge',
 'space.landing/turning-court':'turning court|orchard by the landing',
 'space.landing/bridge-quarter':'bridge quarter|bridge quarter road|riverside road|river walk',
 'city.emberfall':'Newcastle upon Tyne|waterfront|city map|city plan|districts|neighbourhoods|neighborhoods|14 districts',
 'world.main':'Shieldon|Shildon|Ashcliffe|Newton Aycliffe|company town|forests|northern countryside|regional ambitions|towns|outside the city|wider region|satellite towns|coast|beach|moors|moorland|Durham|Tynemouth|wider map|railway towns',
 'district.city-centre':'city center|Grainger Town|shopping district',
 'district.falls':'Falls district|waterfront district|quayside district',
 'district.sidings':'railway housing|railway homes',
 'district.south-bank':'homes|flats|flat|home|apartment|housing|residential|where to live|first flat',
 'district.industrial':'Byker|warehouses|industrial buildings',
 'district.parkside':'Heaton Park|smaller homes|quiet neighbourhood|quiet neighborhood',
 'district.little-earth':'independent shops|international food',
 'district.northern-heights':'Leazes Park|expensive homes|wealthy|quiet streets',
 'district.lowside':'homelessness|poor|poverty|low income|struggling',
 'district.chinatown':'China Town|stadium',
 'district.core-line':'logistics district|delivery district|drone port|warehousing|industrial waterfront',
 'district.halcyon':'medical district|medical area|health district|Halycon district|old university|university district',
 'district.vireon':'station district|transport district|showrooms',
 'district.japantown':'waterfront changes|Japan Town|Japanese district|Japanese quarter|Japantown waterfront|street vendors|street food|waterfront to inland|leaving the waterfront',
 'space.quayside':'riverbank|sit by the river|riverside|riverside gardens|quayside gardens|river steps|sit by the river with a friend|watch the river',
 'space.landing':'landing|Millennium landing|bridge landing',
 'landmark.tyne':'bridge arch|steel arch',
 'landmark.high-level':'rail bridge|railway bridge|double decker bridge|train bridge|two trains',
 'landmark.millennium':'pedestrian bridge|cycle bridge|Millenium Bridge',
 'landmark.gate':'vermilion gate|orchard gateway',
 'landmark.viaduct':'elevated road|viaduct',
 'landmark.lantern':'winter lantern|lantern walkway',
 'landmark.riverwalk':'river walk bridge|pool footbridge',
 'building.tea':'tea|tea house|tea shop|tea room|tea salon',
 'building.sakura':'tea garden|corner restaurant',
 'building.market':'market passage|food market|market aisle',
 'building.mori':'Mori building|double crown',
 'building.river-gate':'cherry court|rooftop pavilions',
 'building.court':'cascade pool|cascade terrace',
 'building.koi':'koi|fish sculpture',
 'building.hall':'Sage|government building|civic hall|Concord building|seat of government',
 'building.arcade':'glazed arcade|outdoor dining',
 'building.commercial':'waterfront shops|commercial frontage',
 'building.frame':'double roof|braces',
 'building.riverside':'bronze gallery|quay passage',
 'building.steps':'stepped terraces|limestone tower',
 'building.ironclad':'Ironclad building|enforcement headquarters',
 'building.twin-towers':'Falls Towers|residential towers|towers by the bridge',
 'history.concord':'government|governing order|political authority|rulers|who governs|who runs the city|authority',
 'corporation.core-line':'household goods|supply chain|retail|supplies|Core Line company',
 'corporation.vireon':'aerospace|transport company|vehicle company',
 'corporation.halcyon':'Halycon|biotech|medical company|biotechnology|genetics|medicine',
 'corporation.meridian':'media company|screens|media|advertising|adverts|entertainment|augmented reality|AR',
 'corporation.ironclad':'law enforcement|enforcement arm|Ironclad organisation|Ironclad organization',
 'history.reconstruction':'old buildings|historic buildings|old towers|WWIII|Third World War|world war three|post war|history|London|old and new buildings|historic buildings|why old buildings|rebuilding|restoration|ruins',
 'culture.tyneside':'North East|Northeast|local speech|dialect|pub|pubs|pub culture|local pub|pub life|local accent|Geordie|slang|local identity|regional identity|industrial heritage|accents|speech|culture|what survives',
 'technology.transport':'transport|transportation|road travel|travel|left hand traffic|right hand drive|traffic|cars and trains|how to travel',
 'culture.police':'cops|cop|police|officer|police officer|local police|routine crime|crime|incident|reporting a crime|report a crime|reported a crime|who responds|law and order',
 'technology.murmuration':'surveillance|surveillance network|CCTV|cameras|security cameras|who is watching|public safety|drone network',
 'technology.rebuilding':'built the city|rebuild the city|rebuilt the city|built quickly|rebuild so fast|AI|automation|robotics|robots|construction|industry|manufacturing|rebuild|rebuild quickly|reconstruction speed|how was the city built|artificial intelligence|who rebuilt the city|rapid reconstruction',
 'technology.printing':'matter printer|3D printer|printing|printer|print materials|raw materials|3D printing|synthetics|metals|organic matter|materials|permission to print',
 'economy.income':'UBI|basic income|universal income|income|allowance|benefits|money|jobs|job|find work|wages|no job|out of work|lost my job|unemployed|unemployment|no work|cant find work|cannot find work|cant find a job|cost of living|budget|rent|work|housing costs|corporate tokens',
 'economy.charters':'charter|charter holder|rich|wealth|social class|commercial privileges|class|privilege|granted privileges|get rich|getting rich|inequality|exclusive business|bespoke cars',
 'economy.standing':'reputation|social credit|access to services|permissions|access rules|purchase restrictions|standing rules|reputation score',
 'narrative.premise':'story|plot|human stakes|main story|who is the story about|who is this story about|premise|player story|side stories|campaign|loyalty|loss',
 'character.companions':'people|characters|companions|NPCs|NPC|friendship|relationships|cast|friends|solo companions|loyalties|characters and companions',
 'mechanic.exploration':'co op|cooperative|cooperation|shared play|play together|join a story mission|story mission|campaign co op|story co op|story missions|multiplayer|friends online|play with friends|shared exploration|free roam|free roaming|shared free roam|solo|single player|quiet activities|sport|boating|racing|jogging|VR',
 'vehicle.heritage-coupe':'drivable|driveable|can i drive|coupe|collector car|car study|sports coupe|R05|celadon|classic car|Heritage Coupé',
 'vehicle.heritage-coupe/cabin':'interior|car interior|R02 interior|cockpit|steering wheel|cabin',
 'vehicle.heritage-coupe/history':'car development|R02|R03|R04|vehicle development|coachwork',
 'world-story/1':'setting|what is emberfall|introduction|world',
 'world-story/2':'war and reconstruction|what happened|when|game year|what year|year|war history|war',
 'world-story/3':'governance|who governs it',
 'world-story/4':'corporations|corporate power|companies|consumer brands|brands',
 'world-story/5':'law order|law|public order',
 'world-story/6':'society|economy|money and work',
 'world-story/7':'technology|innovation|neural interfaces|cybernetics|immersive worlds',
 'world-story/8':'life|everyday life|hobbies|living here|daily life|street life|culture and language',
 'world-story/9':'narrative|story direction',
 'world-story/10':'headset|VR headset|play in VR|virtual reality headset|player experience|what can I do|what is playable|what is built|how to play|developer edition|gameplay ambitions'
};
const readingIndex=[];
const readingTargets=new Map();
const titlesByKind={district:'District',building:'Building',landmark:'Landmark',space:'Public space',corporation:'Corporation',city:'City',world:'Geography'};
function addReading(path,title,context,summary,owner='',aliases=[],more='',image=''){
 const key=path.replace(/^encyclopedia\//,'');
 const names=distinct([...aliases,...(everyday[key]?.split('|')||[])].filter(Boolean));
 const text=[title,...names,context,summary,more].join(' ');
 const item={path,title,context,summary,owner,aliases:names,image,
   tokens:new Set(text.toLowerCase().split(/[^a-z0-9]+/)),name:tidy(title),keys:names.map(tidy),heading:tidy(context+' '+title),words:tidy(text),body:tidy(summary+' '+more)};
 readingIndex.push(item);
 readingTargets.set(path,item);
}
for(const e of entries){
 const id=e.id,p=profilesById.get(id),note=notesById.get(id),group=groups.get(id);
 const label=id==='history.concord'?'Governing institution':id==='corporation.ironclad'?'Enforcement organisation':
  titlesByKind[e.kind]||subjects(id)[0];
 const context=distinct([label,e.kind!=='district'&&districtName(id),p?.type].filter(Boolean)).join(' · ');
 const noRepeat=new Set([...(p?.brands||[]).map(b=>b.name),...group?.sections.flatMap(s=>everyday[id+'/'+s.key]?.split('|')||[])||[]].map(tidy));
 const aliases=details[id].aliases.filter(a=>!noRepeat.has(tidy(a)) && a!==premium.title);
 addReading(profilePath(id),e.title,context,e.summary,id,aliases,[p?.workplace,...subjects(id),facts(id).status].join(' '));
 const child=(key,title,summary,aliases=[],type='',image='')=>
   addReading(profilePath(id,key),title,[e.title,type].filter(Boolean).join(' · '),summary,id,aliases,'',image);
 if(note)child('reading',note.title,note.text,[],'In context');
 if(id==='technology.printing')child('vale-rowe',premium.title,premium.text,[],'Charter Holders');
 if(p){
   p.stories.forEach((s,i)=>child(storyKeys[id][i],s.title,s.text));
   p.brands.forEach(b=>child(b.key,b.name,b.body,[b.product],b.product));
   for(const [key,text] of Object.entries(p.components))child(key,componentNames[key],text);
   child('in-play','In play',p.proposal,[],'Design proposal');
 }
 if(group){
   for(const s of group.sections){
     const part=get(records,s.record);
     child(s.key,s.title,s.body,part?[part.title,...details[part.id].aliases]:[],'',s.view);
   }
   if(group.history)child('history','Development history',group.history.map(h=>h.join(' · ')).join(' '));
   if(group.pairs.length)child('compare','Compare views',group.pairs.map(i=>comparisons[i].title).join(' · '));
 }
 if(id===coupeId){
   child('cabin','Inside the earlier cabin','The historical R02 interior. A more recent standalone cabin view has yet to be verified.',[],'R02','art.coupe-cockpit');
   child('history','From components to coachwork','An illustrated sequence of studies from the first controls to the R05 body.');
   child('compare','Compare the studies','Concept, geometry and Blender studies of the Heritage Coupe.');
 }
}
guide.forEach((s,i)=>addReading('world-story/'+(i+1),s.title,'World & Story · Chapter '+(i+1),s.body.join(' '),s.entry,[],'','art.'+s.photo));
for(const [path,title] of Object.entries(pages))addReading(path,title,'Page',profiles[path]?.body.join(' ')||'');
for(const j of journal)addReading('journal/'+j.id,j.title,'Journal · '+date(j.date),j.body.join(' '));
for(const m of media){
 const id=destination(m.entry);
 addReading('gallery/'+id+'/'+m.id,m.title,'Gallery · '+placeName(id)+' · '+badge(m),m.alt);
}
function closeSpelling(a,b){
 if(a.length<5||b.length<5||Math.abs(a.length-b.length)>1)return false;
 let i=0;
 while(i<a.length && a[i]===b[i])i++;
 if(a.length===b.length)return a.slice(i+1)===b.slice(i+1)||
   (a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2));
 return a.length>b.length?a.slice(i+1)===b.slice(i):a.slice(i)===b.slice(i+1);
}
function findReading(query,allowed=null){
 const q=searchKey(query);
 if(!q)return [];
 const terms=distinct(query.toLowerCase().replace(/[’']/g,'').split(/[^a-z0-9]+/).filter(w=>w.length>1&&
    !/^(a|an|and|about|are|as|at|be|but|by|can|could|did|do|does|for|from|how|if|in|is|it|just|me|my|of|on|or|out|someone|the|their|there|this|to|was|what|where|who|why|with|would|you|your)$/.test(w)));
 function score(t){
   const keys=t.keys;
   if(q===t.name)return t.owner?125:117;
   if(keys.includes(q))return 120;
   if(t.name.length>=5&&terms.length>=3&&terms.includes(t.name))return 84;
   if(t.name==='the'+q||q==='the'+t.name||q===t.heading||q===tidy(t.title+' '+t.context))return 116;
   if(terms.length>0&&terms.join('')!==q){
     const phrase=terms.join('');
     if(t.name===phrase||t.name==='the'+phrase||keys.includes(phrase))return 113;
   }
   if(t.name.startsWith(q))return t.owner&&t.path===profilePath(t.owner)?112:110;
   if(q.length<2)return 0;
   if(q.length<=3&&!t.tokens.has(q))return 0;
   if(t.name.includes(q))return 104;
   if(keys.some(k=>k.startsWith(q)))return 98;
   if(q.length>=4&&keys.some(k=>k.includes(q)))return 90;
   if(q.length>=5&&(closeSpelling(q,t.name)||keys.some(k=>closeSpelling(q,k))))return 86;
   if(q.length>=3&&t.heading.includes(q))return 74;
   if(q.length>=3&&t.body.includes(q))return 60;
   if(terms.length>=2){
     // A question may wrap an ordinary phrase in unfamiliar words. Match
     // whole phrases only, so "pub" never means "public" here.
     const haystack=' '+query.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ')+' ';
     const inQuestion=[t.title,...t.aliases].filter(alias=>alias.length>=6&&
       haystack.includes(' '+alias.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ')+' '));
     if(inQuestion.length){
       const n=Math.max(...inQuestion.map(alias=>alias.length));
       return 61+Math.min(12,n)+(t.path.split('/').length===2&&t.path.startsWith('encyclopedia/')?1:0);
     }
   }
   if(terms.length&&terms.every(w=>t.words.includes(w))){
     const strong=terms.filter(w=>t.name.includes(w)||keys.some(k=>k.includes(w))).length;
     return 40+Math.min(30,strong*10);
   }
   return 0;
 }
 return readingIndex.filter(t=>!allowed||allowed.has(t.owner)).map(t=>[t,score(t)])
   .filter(([,n])=>n).sort(([a,n],[b,m])=>m-n||Number(!a.owner)-Number(!b.owner)||a.name.length-b.name.length||nameOrder(a,b)).map(([t])=>t);
}
function readingCard(t){
 const m=heroArt(t.image),owner=get(entries,t.owner);
 const status=t.path.startsWith('world-story/')?'World & Story':facts(owner.id).status;
 return `<a class="ref-card found-reading" href="#${esc(t.path)}">
  ${m?`<div class="crop">${picture(m,true)}<span class="stamp">${esc(badge(m))}</span></div>`:''}
  <div class="ref-info"><small class="meta">${esc(t.context)}</small><h3>${esc(t.title)} ${icon('diagonal')}</h3>
  <p>${esc(t.summary)}</p><small>${esc(status)}</small></div></a>`;
}
// These phrases are edited with the prose. A whole phrase wins over a shorter
// one ("Vireon Transit", "Vireon district", "Vireon"). No search text is HTML.
const phrases={
 'corporation.core-line/okea':'furnish a first flat|furnish a flat|affordable blueprint|budget furniture|furniture blueprints|table blueprint|blueprint into a set of parts',
 'technology.printing/vale-rowe':'Vale & Rowe|premium furniture|fully assembled',
 'corporation.core-line/fresh':'print dinner|printed meals|meal designs|meal blueprints|make dinner',
 'corporation.core-line/nexa':'phones|home electronics|home devices|phone',
 'corporation.core-line/express':'delivery drones|drone deliveries|delivery drone|parcel deliveries|parcel delivered by drone',
 'corporation.halcyon/care':'clinic|clinics|medical care|insurance',
 'corporation.halcyon/renew':'immersive therapy|VR therapy|virtual treatment',
 'corporation.halcyon/vitae':'health drinks|wellness products|supplements',
 'corporation.meridian/play':'VR games|virtual games|immersive games|virtual entertainment',
 'corporation.meridian/live':'streaming|reality shows|television|streamed shows',
 'corporation.meridian/aurora':'fashion|clothing range|designer fashion',
 'corporation.vireon/transit':'public hover-rail|regional rail|rail network|hover-rail|Vireon Transit|rail connection',
 'corporation.vireon/velocity':'wheeled cars|on wheels|ground vehicles',
 'corporation.vireon/ascent':'hovering car|hover vehicles|hover vehicle|premium taxis|hover cars',
 'corporation.vireon/pulse':'energy drinks|energy drink|drinks cans',
 'corporation.ironclad/defense-systems':'home security|business security|security products',
 'corporation.ironclad/reserve':'police recruitment|joining the police',
 'building.twin-towers/skybridge':'sky garden|orchard above a bridge|skybridge|orchard grows above a road|orchard crosses the road|Lantern Gallery',
 'building.twin-towers/lantern-lounges':'lantern lounges|upper lounges',
 'building.twin-towers/arrival':'concierge areas|glazed entrances',
 'building.twin-towers/garden-stairs':'garden stairs|reading courts',
 'building.ironclad/baltic-mill':'Baltic Mill|Baltic flour mill|former flour mill|the Baltic',
 'building.ironclad/tower':'headquarters tower',
 'building.mori/lounge':'Crown lounge|lounge high above the road',
 'building.mori/gallery':'entrance gallery',
 'building.mori/displays':'illuminated signs|Mori Tower displays',
 'landmark.high-level/electric-train':'electric train|lower line',
 'landmark.high-level/hover-train':'hover train|second train|upper line',
 'space.landing/turning-court':'turning court',
 'space.landing/bridge-quarter':'riverside road|riverside street|Bridge Quarter',
 'building.tea':'tea salon|Kasen',
 'building.commercial/coffee-bar':'coffee bar',
 'building.advertising/underpass':'junction underpass',
 'space.quayside/pool':'collection pool',
 'space.quayside':'riverside gardens|river steps|watch the river|watching the river',
 'space.landing':'bridge landing|the landing',
 'district.falls':'The Falls',
 'district.japantown':'Japantown',
 'district.vireon':'Vireon district|the station',
 'history.reconstruction':'Third World War|reconstruction|after the war|post-war|rebuilt city|old masonry',
 'technology.rebuilding':'robotics|machines|automation|manufacturing|pace of construction|rebuilding',
 'technology.printing':'matter printer|matter printers|matter printing|desktop printer|ceiling-mounted printer|printer materials|materials|printer|printers',
 'technology.transport':'transport|trains|wheeled vehicles',
 'technology.murmuration':'Murmuration|cameras and drones|surveillance network',
 'economy.standing':'Standing|reputation',
 'economy.income':'universal basic income|basic income|UBI|income|month’s spending|corporate tokens|affordability|paid work|paid jobs|work is hard to find|make ends meet|household budget|monthly allowance|pay for a place to sleep',
 'economy.charters':'Charter Holders|Charter Holder|charter|commercial privileges|privileges|social class|bespoke cars',
 'culture.police':'Police|local officer|report a crime',
 'culture.tyneside':'accents|humour of the North East|local speech|sound of the North East|local pride|people have come to the new capital|street life|pubs|industrial heritage',
 'history.concord':'The Concord|governing order',
 'character.companions':'companions|companions and friends|friendship|cast|relationships|loyalties|people beside you|time spent together',
 'mechanic.exploration':'shared exploration|shared free-roam|multiplayer|quiet activities|watching the city|sit with a friend|story co-operation|co-operative story play|exploring together|spend an evening|boating',
 'narrative.premise':'main story|story we’re developing|campaign|side stories|cinematic campaign|player’s story',
 'world.main':'Shieldon|Ashcliffe|wider world|wider game world|railway towns|towns beyond Emberfall|smaller settlements|beyond the city|moorland',
 'city.emberfall':'fourteen city districts|city plan|fourteen districts',
 'building.twin-towers':'The Falls Towers|two high residences',
 'world-story/8':'farther inland|street vendors|everyday life|life on the street',
 'world-story/10':'playable development build|developer edition',
 'world-story/7':'neural interfaces|cybernetics',
 'world-story/4':'corporations',
 'gallery':'the gallery'
};
const linkTargets=new Map();
for(const e of entries){
 if(e.title==='Emberfall'||e.title==='Getting around')continue;
 linkTargets.set(e.title.toLowerCase(),articlePath(e.id));
}
for(const [route,b] of brandIndex)linkTargets.set(b.name.toLowerCase(),profilePath(route));
for(const [key,list] of Object.entries(phrases)){
 const path=readingTargets.has(key)?key:profilePath(key);
 for(const phrase of list.split('|'))linkTargets.set(phrase.toLowerCase(),path);
}
const readerPattern=new RegExp('\\b(?:'+[...linkTargets.keys()].sort((a,b)=>b.length-a.length)
 .map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')\\b','gi');
function readText(text,here='',seen=new Set()){
 seen.add(here);seen.add(profilePath(here));
 let offset=0,html='';
 for(const match of text.matchAll(readerPattern)){
   const path=linkTargets.get(match[0].toLowerCase());
   if(seen.has(path)||!readingTargets.has(path))continue;
   // A company and a place can share a name. Give assistive readers and
   // hovering visitors the same disambiguation that search shows.
   if(match[0]==='the falls'||(match[0]==='the gallery'&&here!=='world-story/10'))continue;
   const item=readingTargets.get(path);
   const label=esc(item.title+' · '+item.context);
   html+=esc(text.slice(offset,match.index))+`<a href="#${esc(path)}" class="read-link" title="${label}">${esc(match[0])}</a>`;
   seen.add(path);
   offset=match.index+match[0].length;
 }
 return html+esc(text.slice(offset));
}

function topic(id){
 const t=notesById.get(id);
 if(!t)return '';
 return `<section class="topic-note" id="section-reading" tabindex="-1"><div><h2>${esc(t.title)}</h2><p>${readText(t.text,id)}</p></div><aside>
 ${eyebrow('Explore the subject')}${crosslinks(t.refs)}${chapterLink(t.chapter)}</aside></section>
 ${id==='technology.printing'?`<section class="topic-note" id="section-vale-rowe" tabindex="-1"><div>${eyebrow('Matter printing · Charter Holders')}<h2>${esc(premium.title)}</h2><p>${readText(premium.text,id+'/vale-rowe')}</p></div>
 <aside>${eyebrow('Compare designs')}${crosslinks(['corporation.core-line/okea','economy.charters'])}</aside></section>`:''} `;
}
function institutionalLinks(id){
 return `<aside class="names" aria-label="Explore institutions"><span>World &amp; Story</span>${[...profilesById.keys()].map(k=>`<a href="#encyclopedia/${k}"${k===id?' aria-current="page"':''}>${esc(placeName(k))}</a>`).join('')}</aside>`;
}
function identityPage(e){
 const id=e.id,p=profilesById.get(id),m=heroArt(p.photo);
 const concord=id==='history.concord',ironclad=id==='corporation.ironclad';
 galleryList=distinct([m,...shots(id)]);
 const subjects=componentNames;
 const sections=p.stories.map((s,i)=>`<section class="profile-story" id="section-${storyKeys[id][i]}" tabindex="-1"><h2>${esc(s.title)}</h2>
   <p>${readText(s.text,id)}</p>${crosslinks(s.refs)}</section>`);
 const heading=ironclad?'Public identities':id==='corporation.core-line'?'At home with Core-Line':'Brands and services';
 const caption=ironclad?'Two proposed public-facing names for Ironclad’s recruitment and security work. Names and colours are provisional.':
   `These working names belong to ${e.title}’s proposed range. Their colours, products and services are still being designed.`;
 const brands=p.brands.length?`<section class="brand-range"><h2>${esc(heading)}</h2><p>${esc(caption)}</p>
   <div class="brand-list">${p.brands.map(b=>`<details class="brand-card" data-brand="${b.key}" id="brand-${b.key}"><summary>
      <strong>${esc(b.name)}</strong><span>${esc(b.product)}</span><i aria-hidden="true">${icon('chevron')}</i></summary>
      <div><p>${readText(b.body,id+'/'+b.key)}</p>${crosslinks(b.refs)}
        <a class="brand-link" href="#${profilePath(id,b.key)}">Link to ${esc(b.name)} ${icon('diagonal')}</a></div></details>`).join('')}</div></section>`:'';
 const notes=Object.entries(p.components);
 const related=entries.filter(t=>e.relations.some(r=>r.target===t.id)||t.relations.some(r=>r.target===id))
    .filter(t=>!p.stories.some(s=>s.refs.includes(t.id))&&!profilesById.has(t.id));
 return `<article class="shell page area-page institution" data-profile="${esc(id)}">
    ${trail(e)}
    <div class="identity-lead"><div>${eyebrow(p.type)}<h1>${esc(e.title)}</h1>
      <p>${readText(e.summary,id)}</p><div class="presence">${readText(p.workplace,id)}</div>
      ${id==='corporation.core-line'?link('encyclopedia/corporation.core-line/okea','Explore OKEA furniture'):ironclad?link('encyclopedia/building.ironclad','Visit Ironclad Headquarters'):concord?link('encyclopedia/building.hall','Visit Concord Headquarters'):chapterLink(p.chapter)}</div>
      <figure><button data-show="${m.id}" aria-label="Expand ${esc(m.title)}">${picture(m,false,true)}<i>${icon('expand')}</i></button><figcaption>${esc(p.caption)} · ${badge(m)} · ${date(m.date)}</figcaption></figure></div>
    ${institutionalLinks(id)}
    <div class="profile-reader"><div>${sections[0]}${brands}${sections.slice(1).join('')}</div>
      <aside class="profile-margin">
      <div class="profile-notes" id="section-in-play" tabindex="-1">${eyebrow('In development')}<h2>In play</h2><p>${readText(p.proposal,id)}</p>
      ${notes.map(([key,note])=>`<h3 id="section-${key}" tabindex="-1">${subjects[key]}</h3><p>${readText(note,id)}</p>`).join('')}</div>
      <div class="profile-route">${eyebrow('World & Story')}${chapterLink(p.chapter)}${link('world-story','Read the whole guide')}</div></aside>
    </div>
    ${related.length?`<section class="profile-more">${sectionHead('Further reading')}${crosslinks(related.map(t=>t.id))}</section>`:''}
    <div class="world-next">${link('encyclopedia','All entries')}${link('atlas','Explore the city')}</div>
 </article>`;
}
function bindIdentity(id,brand){
 const page=$('.institution');
 if(!page)return;
 const p=profilesById.get(id);
 page.style.setProperty('--livery',p.colour);
 page.style.setProperty('--trim',p.accent);
 if(brand){
   const card=document.getElementById('brand-'+brand);
   card.open=true;
   card.scrollIntoView({block:'start'});
   card.querySelector('summary').focus({preventScroll:true});
 }
}
function storyPage(){
 return `<section class="intro-banner" id="reading-start">${picture(heroArt('art.twin-towers'),false,true)}
   <div class="shell">${eyebrow('An introduction to Emberfall')}<h1>World &amp; Story</h1><p>A new capital has grown up around the Tyne. What would it be like to call it home?</p>
   <small>Blender render · The Falls Towers · 14 December 2026</small></div></section>
   <div class="shell chapter-layout"><aside class="chapter-toc" aria-label="Chapters"><div class="meta">In this guide</div>
   ${guide.map((s,i)=>`<a href="#world-story/${i+1}" data-part="${i}" data-number="${number(i+1)}" aria-label="${esc(s.title)}">${esc(s.title)}</a>`).join('')}<a href="#world-story">Back to top ↑</a></aside>
   <article class="chapter-main">${guide.map((s,i)=>{
    const m=heroArt('art.'+s.photo),seen=new Set();
    return `<section id="part-${i}" tabindex="-1" aria-labelledby="chapter-${i}"><h2 id="chapter-${i}">${esc(s.title)}</h2>
      ${s.body.map(t=>`<p>${readText(t,'world-story/'+(i+1),seen)}</p>`).join('')}
      <figure><button data-show="${m.id}" aria-label="Expand ${esc(m.title)}">${picture(m)}</button><figcaption>${esc(s.caption)} · ${badge(m)} · ${date(m.date)}</figcaption></figure>
      ${m.kind==='screenshot'?runtimeNote():''}
      ${crosslinks([s.entry,...institutions.chapters[i]])}</section>`;
   }).join('')}
   <div class="world-next"><a class="cta" href="#atlas">Explore the waterfront ${icon('map')}</a>${link('encyclopedia','Browse the encyclopedia')}${link('journal','Development journal')}${link('gallery','Gallery')}</div></article></div>`;
}
let storyWatcher;
function bindStory(id){
 galleryList=guide.map(s=>heroArt('art.'+s.photo));
 const toc=$('.chapter-toc'),navs=[...toc.querySelectorAll('[data-part]')];
 const parts=[...document.querySelectorAll('.chapter-main section')];
 let queued=false,active=-1;
 const choose=i=>{
    if(i===active)return;
    active=i;
    navs.forEach(a=>a.removeAttribute('aria-current'));
    const a=navs[i];
    a.setAttribute('aria-current','location');
    const x=a.getBoundingClientRect(),b=toc.getBoundingClientRect();
    if(x.left<b.left||x.right>b.right)toc.scrollLeft+=x.left-b.left-5;
    if(x.top<b.top||x.bottom>b.bottom)toc.scrollTop+=x.top-b.top-10;
 };
 const read=()=>{
   queued=false;
   if(!toc.isConnected)return;
   const y=Math.max(104,Math.min(140,innerHeight*.27));
   const index=parts.reduce((i,p,n)=>p.getBoundingClientRect().top<=y?n:i,0);
   choose(scrollY+innerHeight>=document.documentElement.scrollHeight-3?parts.length-1:index);
 };
 const signal=()=>{if(!queued){queued=true;requestAnimationFrame(read)}};
 storyWatcher=new AbortController();
 for(const type of ['scroll','resize'])window.addEventListener(type,signal,{passive:true,signal:storyWatcher.signal});
 if(id){
   const i=Number(id)-1;
   parts[i].scrollIntoView({block:'start'});
   parts[i].focus({preventScroll:true});
   choose(i);
 }else choose(0);
}

function trail(e,atlasMode=false){
 const parents=[];
 let cursor=e;
 while(cursor.parentId){
   cursor=get(entries,cursor.parentId);
   if(cursor.kind!=='world')parents.unshift(cursor);
 }
 return `<div class="trail">${[atlasMode?'<a href="#atlas">World atlas</a>':'<a href="#encyclopedia">Encyclopedia</a>',
    ...parents.map(p=>`<a href="#${atlasMode?'atlas':'encyclopedia'}/${p.id}">${esc(p.title)}</a>`),`<span>${esc(e.title)}</span>`].join(icon('chevron'))}</div>`;
}
function cover(id,m){
 // The archive tower study is a portrait. Keep the full silhouette beside the mill.
 return id==='building.ironclad'?`<div class="mill-cover">${picture(m,true)}${picture(heroArt('art.baltic-mill'),true)}</div>`:picture(m,true);
}
function card(e,mode='encyclopedia',recent=false){
 const f=facts(e.id),m=shots(e.id)[0];
 return `<a href="#${mode}/${e.id}" class="ref-card">
    ${m?`<div class="crop">${cover(e.id,m)}<span class="stamp">${f.context?'Context · ':''}${esc(badge(m))}</span></div>`:''}
    <div class="ref-info"><small class="meta">${esc(districtName(e.id)||subjects(e.id)[0])}</small><h3>${esc(e.title)} ${icon('diagonal')}</h3>
    <p>${esc(e.summary)}</p><small>${esc(f.status)}${recent?` · ${(groups.has(e.id)||updated.has(e.id))?'Revised':'Reviewed'} ${date(f.date)}`:''}</small></div></a>`;
}
const cardGrid=(list,mode)=>`<div class="ref-grid">${list.map(e=>card(e,mode)).join('')}</div>`;
const libraryState={query:'',selected:new Set(),district:'',kind:'',sort:'featured'};
function library(){
 const filters=tags.map((tag,n)=>`<label><input type="checkbox" name="subject" value="${n}" ${libraryState.selected.has(n)?'checked':''}><span>${esc(tag)}</span><small>${entries.filter(e=>facts(e.id).groups.includes(n)).length}</small></label>`).join('');
 return `<section class="shell page library"><div class="lib-title"><h1>Encyclopedia</h1>${link('world-story','New here? Read World & Story')}</div>
   <div class="find-grid"><label class="field">${icon('search')}<input type="search" id="filter" value="${esc(libraryState.query)}" placeholder="Search people, places and ideas…" aria-label="Search entries"></label>
   <select id="district" aria-label="District"><option value="">All districts</option>${districts.map(d=>`<option value="${d.id}">${esc(d.title)}</option>`).join('')}</select>
   <select id="sort" aria-label="Sort entries"><option value="featured">Featured first</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option><option value="recent">Recently updated</option></select></div>
   <div class="ref-layout"><aside class="facets"><details id="facet-list" ${innerWidth>800?'open':''}><summary>Categories</summary>
   <p class="note">Choose one or more</p>${filters}
   <select id="kind" aria-label="Filter by type"><option value="">All entry types</option>${[...new Set(records.map(e=>e.kind))].sort().map(k=>`<option value="${k}">${esc(sentence(k))}</option>`).join('')}</select></details>
   <button id="reset" class="more">Clear filters ${icon('close')}</button></aside>
   <div><div class="result-line"><small id="total" aria-live="polite"></small><button id="recent">Recently updated ${icon('next')}</button></div>
   <div id="results" class="ref-grid"></div></div></div></section>`;
}
function filterEntries(){
 const state=libraryState;
 state.query=$('#filter').value;
 const q=searchKey(state.query);
 state.district=$('#district').value;
 state.kind=$('#kind').value;
 state.sort=$('#sort').value;
 state.selected=new Set([...document.querySelectorAll('input[name="subject"]:checked')].map(c=>+c.value));
 const ranked=e=>placeIds.includes(e.id)?placeIds.indexOf(e.id):100;
 const list=entries.filter(e=>{
  const f=facts(e.id);
  return (!state.district||f.districts.includes(state.district))&&
      (!state.kind||e.kind===state.kind||groups.get(e.id)?.kinds.includes(state.kind))&&(!state.selected.size||f.groups.some(i=>state.selected.has(i)));
 });
 const revised=e=>profilesById.has(e.id)||notesById.has(e.id)?3:groups.has(e.id)?2:Number(updated.has(e.id));
 const order=state.sort;
 list.sort((a,b)=>order==='az'?nameOrder(a,b):order==='za'?nameOrder(b,a):order==='recent'?
    revised(b)-revised(a)||facts(b.id).date.localeCompare(facts(a.id).date)||nameOrder(a,b):
    ranked(a)-ranked(b)||nameOrder(a,b));
 if(q){
   const allowed=new Set(list.map(e=>e.id));
   const found=findReading(state.query,allowed);
   if(order==='az')found.sort(nameOrder);
   if(order==='za')found.sort((a,b)=>nameOrder(b,a));
   if(order==='recent')found.sort((a,b)=>facts(b.owner).date.localeCompare(facts(a.owner).date));
   $('#results').innerHTML=found.map(readingCard).join('')||empty;
   $('#total').textContent=found.length+(found.length===1?' match':' matches');
   $('#reset').hidden=false;
   return;
 }
 $('#results').innerHTML=list.map(e=>card(e,'encyclopedia',order==='recent')).join('')||empty;
 $('#total').textContent=list.length+(list.length===1?' entry':' entries')+(order==='recent'?' · New and revised entries first':'');
 $('#reset').hidden=!(q||state.district||state.kind||state.selected.size||order!=='featured');
}
function bindLibrary(){
 for(const name of ['district','sort','kind']){
  $('#'+name).value=libraryState[name];
  $('#'+name).onchange=filterEntries;
 }
 $('#filter').oninput=filterEntries;
 document.querySelectorAll('input[name="subject"]').forEach(box=>box.onchange=filterEntries);
 $('#recent').onclick=()=>{$('#sort').value='recent';filterEntries()};
 $('#reset').onclick=()=>{
  document.querySelectorAll('input[name="subject"]').forEach(c=>c.checked=false);
  $('#filter').value='';$('#kind').value='';$('#district').value='';$('#sort').value='featured';filterEntries();
 };
 filterEntries();
}
function districtPage(e,atlasMode){
 const id=e.id,m=shots(id)[0];
 const list=entries.filter(p=>p.id!==id&&facts(p.id).districts.includes(id));
 const sections=[
  ['Buildings and landmarks',p=>p.kind==='building'||p.id==='building.advertising'],
  ['Shops, businesses and organisations',p=>subjects(p.id).includes(tags[4])||p.kind==='corporation'],
  ['Bridges, streets and transport',p=>subjects(p.id).includes(tags[2])||['street','landmark'].includes(p.kind)],
  ['Gardens, interiors and public spaces',p=>p.kind==='space']
 ];
 const used=new Set();
 const groups=sections.map(([name,test])=>{
   const items=list.filter(p=>!used.has(p.id)&&test(p)&&!(name.startsWith('Buildings')&&subjects(p.id).includes(tags[4])&&[ 'building.market','building.tea','building.sakura','building.arcade'].includes(p.id)));
   for(const p of items)used.add(p.id);
   return [name,items];
 });
 groups.push(['Related subjects',list.filter(p=>!used.has(p.id))]);
 const target=id==='district.japantown'?'building.river-gate':id==='district.falls'?'building.twin-towers':null;
 return `<section class="shell page area-page">${trail(e,atlasMode)}
   <div class="place-lead ${m?'':'textual'}"><article>${eyebrow('District  /  '+facts(id).status)}
   <h1>${esc(e.title)}</h1><p>${readText(e.summary,id)}</p>
   ${target?link('atlas/'+target,'Find landmarks on the waterfront'):link('atlas/city.emberfall','Explore the city plan')}
   </article>${m?plate(m):''}</div>
   ${topic(id)}
   ${list.length?`<div class="group-menu">${groups.map(([t,a],i)=>a.length?`<button data-group="${i}">${esc(t)} · ${a.length}</button>`:'').join('')}</div>`:''}
   ${groups.map(([title,items],i)=>items.length?`<section class="area-group" id="group-${i}" tabindex="-1">${sectionHead(title)}${cardGrid(items.sort(nameOrder))}</section>`:'').join('')}
   ${!list.length?'<p class="note">This district appears in the city plan. Its individual buildings and routes are still being developed.</p>':''}
   <p class="note">Names and uses are working descriptions. The atlas shows model positions, without defining boundaries or access.</p>
   <div class="world-next">${link('atlas/city.emberfall','All city districts')}${link('world-story','World & Story')}</div></section>`;
}
function overview(e,atlasMode){
 const city=e.id==='city.emberfall';
 return `<article class="shell page area-page">${trail(e,atlasMode)}<div class="intro">${eyebrow(city?'City plan':'Geography')}<h1>${esc(e.title)}</h1><p>${readText(e.summary,e.id)}</p></div>
  <div class="world-next">${link('world-story','Read World & Story')}${link('atlas','Explore the built waterfront')}</div>
  ${topic(e.id)}
  ${city?`<p class="note">Fourteen districts are named in the city plan. The Falls and Japantown have the most detailed architectural studies. The images below show the current model only.</p>
  ${cardGrid([...districts].sort((a,b)=>(+!!shots(b.id).length)-(+!!shots(a.id).length)||nameOrder(a,b)),atlasMode?'atlas':'encyclopedia')}`:
  `<div class="place-lead">${plate(heroArt('art.wider-assembly'))}<div><h2>Beyond the Tyne</h2><p>Rail towns, a Tynemouth-inspired coast, moorland, a possible second city inspired by Durham and the hazardous land towards London are ideas for the wider world.</p><p>The overhead image shows the waterfront model and its surroundings. No wider region is mapped here.</p>${link('atlas/city.emberfall','Explore all 14 city districts')}</div></div>`}</article>`;
}
function thumbnails(id,limit=4){
 const list=shots(id);
 return list.length>1?`<div class="other-photos">${list.slice(1,limit+1).map(m=>`<button data-show="${m.id}" title="${esc(m.title)} · ${badge(m)}" aria-label="Expand ${esc(m.title)}">${picture(m,true)}</button>`).join('')}</div>`:'';
}
function landmarkLead(id,photos){
  const m=photos[0];
  if(!m)return '';
  // Keep the mill and entrance adjacent to the portrait study, with uncropped views.
  if(id==='building.ironclad'){
    return `<div class="mill-views">${photos.map((m,i)=>`<button data-show="${m.id}" aria-label="Expand ${esc(m.title)}">${picture(m,false,!i)}<span>${['Tower','Mill','Entrance'][i]} ${icon('expand')}</span></button>`).join('')}
      <small>Historical Blender renders · 8 December 2026</small></div>`;
  }
  return `<div class="landmark-lead-art">${plate(m)}${photos.length>1?thumbnails(id,4):''}</div>`;
}
function landmarkContents(id,g){
  const partLink=(key,label)=>`<a href="#encyclopedia/${id}/${key}">${esc(label)}</a>`;
  return `<div class="landmark-links" role="navigation" aria-label="On this page">
    ${g.sections.map(p=>partLink(p.key,p.title)).join('')}
    ${g.history?partLink('history','Development history'):''}
    ${g.pairs.length?partLink('compare','Compare views'):''}</div>`;
}
function landmarkSections(id,g){
  const section = (key,title,body,view)=>{
    const m=heroArt(view);
    return `<section class="landmark-part${m?' illustrated':''}" id="section-${key}" tabindex="-1">
      <div><h2>${esc(title)}</h2><p>${readText(body,id+'/'+key)}</p></div>
      ${m?`<figure><button data-show="${m.id}" aria-label="Expand ${esc(m.title)}">${picture(m)}<i>${icon('expand')}</i></button>
        <figcaption>${esc(m.title)} · ${badge(m)} · ${humanDate(m)}</figcaption></figure>`:''}
    </section>`;
  };
  const pair=g.pairs[0];
  return `<div class="landmark-body">
    ${g.sections.map(p=>section(p.key,p.title,p.body,p.view)).join('')}
    ${g.history?`<section class="landmark-history" id="section-history" tabindex="-1">
      ${sectionHead('Development history')}
      <div class="timeline">${g.history.map(([when,details])=>`<div><strong>${esc(when)}</strong><p>${readText(details,id)}</p></div>`).join('')}</div></section>`:''}
    ${g.pairs.length?`<section class="landmark-comparisons" id="section-compare" tabindex="-1">
      ${g.pairs.length>1?`<div class="compare-title"><label for="pair">Compare views</label>
        <select id="pair">${g.pairs.map(i=>`<option value="${i}">${esc(comparisons[i].title)}</option>`).join('')}</select></div>`:sectionHead('Compare views')}
      <div id="chosen-pair">${comparison(comparisons[pair],pair,true)}</div>
      ${link('gallery/'+id,'Browse the gallery')}</section>`:''}
  </div>`;
}

function encyclopedia(id){
 if(!id)return library();
 const e=get(entries,id);
 if(!e)return missing();
 if(id===coupeId)return coachwork();
 if(profilesById.has(id))return identityPage(e);
 if(e.kind==='district')return districtPage(e,false);
 if(['world','city'].includes(e.kind))return overview(e,false);
 const f=facts(id),photos=shots(id),m=photos[0],g=groups.get(id);
 galleryList=photos;
 const connections=new Map();
 if(e.parentId) connections.set(e.parentId,'Part of');
 children(id).forEach(c=>connections.set(c.id,'Contains'));
 e.relations.forEach(r=>connections.set(r.target,sentence(r.type)));
 entries.filter(p=>p.relations.some(r=>r.target===id)&&!connections.has(p.id)).forEach(p=>connections.set(p.id,'Related'));
 const related=journal.filter(j=>destination(j.entry)===id);
 const game=photos.some(p=>p.kind==='screenshot');
 return `<article class="shell page area-page${g?' landmark':''}">${trail(e)}
  <div class="place-lead ${m?'':'textual'}"><div>${eyebrow(districtName(id)||subjects(id)[0])}<h1>${esc(e.title)}</h1>
  <p>${readText(e.summary,id)}</p><div class="facts-line">${esc(f.status)}${game&&!f.context?' · In-game view available':''}</div>
  ${findSite(id)?link('atlas/'+id,'Show on the atlas'):''}
  ${photos.length>1?link('gallery/'+id,g?'View gallery · '+photos.length+' images':photos.length+' related images'):''}</div>
  ${g?landmarkLead(id,photos):m?`<div>${plate(m)}${f.context?'<p class="note">Context view · This image illustrates the wider setting.</p>':''}${thumbnails(id,5)}</div>`:''}</div>
  ${topic(id)}
  ${g?landmarkContents(id,g):''}
  ${game?runtimeNote():''}
  ${g?landmarkSections(id,g):''}
  ${connections.size?`${sectionHead('Connections')}${cardGrid([...connections].map(([target])=>get(entries,target)))}`:''}
  ${related.length?`${sectionHead('Journal')}${related.map(j=>row('journal/'+j.id,j.title,date(j.date))).join('')}`:''}
  <div class="world-next">${link('encyclopedia','All entries')}${link('world-story','Read World & Story')}</div></article>`;
}

const empty='<p class="note">No matches. Try another word or a broader selection.</p>';
function plate(m){
  return `<figure><button data-show="${m.id}">${picture(m)}</button><figcaption>${credit(m)} · ${m.kind==='concept'?'Reference recorded ':''}${date(m.date)}</figcaption></figure>`;
}
function comparison(c,i,inGallery=false){
  const left=heroArt(c.left),right=heroArt(c.right);
  const matched=right.kind==='screenshot',revisit=right.slug.endsWith('-return');
  const coach=left.slug.startsWith('coupe-proof-');
  const note=coach?'Blender renders · The same studio camera, lighting and exposure show how the coachwork changed between R04 and R05.':
    left.kind==='concept'?'The original AI-generated concept and the R05 Blender model. Compare the wings, the depth of the wheels and the three openings below the lamps.':
    matched?'Matching camera positions on 14 December 2026. The Blender view uses presentation lighting. The game view uses an inspection camera. Lighting, lens shift and exposure differ.':
    revisit?'The camera from 9 December revisits the model on 14 December 2026. Lighting and lens rendering can change the appearance.':
    i===9?'Follow the display frames along the quay. Seven storeys bring the roof up to the gallery. The framing differs slightly.':
    i===10?'The first view is a portrait of the pair. The wider view places the gallery above the road from Tyne Bridge.':
    i===11?'The second view looks back from the other direction. Look for the illuminated displays next to the residences.':
    'Two views beneath the bridge. The camera has moved, so the images are shown side by side.';
  return `<section class="comparison">
    ${matched||revisit||coach?`<div class="compare">${picture(right)}<div class="overlay">${picture(left)}</div>
      <span>${esc(c.leftLabel)}</span><span>${esc(c.rightLabel)}</span>
      <i>${icon('swap')}</i>
      <input aria-label="Compare ${esc(c.leftLabel)} and ${esc(c.rightLabel)}" type="range" value="50" min="0" max="100" data-compare="${i}"></div>
      <p class="note">${revisit?'Blender renders · ':''}${note} Drag the divider or use the arrow keys.</p>${matched&&!inGallery?runtimeNote():''}`:
    `<div class="two-plates">${plate(left)}${plate(right)}</div><p class="note">${note}</p>`}</section>`;
}
function gallery(id){
  const early=id==='then',entry=early?null:get(entries,id);
  if(id&&!entry&&!early)return missing();
  galleryList=entry?shots(entry.id):[...media].sort(newest);
  return `<div class="shell page collection">${intro('Visual archive',entry?entry.title:'Gallery')}
    ${entry?`<div class="gallery-route">${link('encyclopedia/'+entry.id,'Read the entry')}${link('gallery','All images')}</div>`:`<div class="compare-title"><label for="pair">Compare views</label>
    <select id="pair">${comparisons.map((c,i)=>`<option value="${i}" ${i===(early?10:0)?'selected':''}>${number(i+1)} · ${esc(c.title)}</option>`).join('')}</select></div>
    <div id="chosen-pair">${comparison(comparisons[early?10:0],early?10:0,true)}</div>`}
    ${galleryList.some(m=>m.kind==='screenshot')?runtimeNote():''}<div class="compare-title"><h2>Image archive</h2><select id="medium" aria-label="Filter images">
    <option value="">All images</option><option value="render">Blender renders</option><option value="screenshot">In-game screenshots</option><option value="concept">Concept art</option><option value="wireframe">Wireframes</option><option value="vehicle">Vehicle studies</option><option value="archive">Historical views</option><option value="map">Atlas views</option></select></div>
    <div class="gallery">${tiles()}</div></div>`;
}
function tiles(){
  return galleryList.map(m=>`<button data-show="${m.id}"><div class="crop">${picture(m,true)}<i>${icon('expand')}</i></div>
    <strong>${esc(m.title)}</strong><small>${credit(m)} · ${m.kind==='concept'?'Reference recorded ':''}${date(m.date)}</small></button>`).join('')||empty;
}
function bindArchive(){
  if($('#pair'))$('#pair').onchange=e=>{
    const i=+e.target.value;
    $('#chosen-pair').innerHTML=comparison(comparisons[i],i,true);
  };
  if($('#medium')){
    const all=[...galleryList];
    $('#medium').onchange=e=>{
      const kind=e.target.value;
      galleryList=all.filter(m=>!kind||m.kind===kind||kind==='map'&&maps.some(v=>v.media===m.id)||kind==='vehicle'&&m.entry===coupeId||kind==='archive'&&(m.source.startsWith('Historical')||m.source==='From the archive'||m.source==='Early study'));
      $('.gallery').innerHTML=tiles();
    };
  }
}

function openDialog(content,mode){
  dialog.className=mode;
  dialog.innerHTML=`<button data-action="close" aria-label="Close" class="round close">${icon('close')}</button>${content}`;
  if(!dialog.open)dialog.showModal();
}
function showMedia(id){
  if(!galleryList.some(m=>m.id===id))galleryList=[...media].sort(newest);
  currentMedia=galleryList.findIndex(m=>m.id===id);
  const m=galleryList[currentMedia];
  const action=document.activeElement?.dataset.action;
  openDialog(`${m.kind==='video'?`<video src="media/${m.slug}.mp4" poster="${file(m)}" controls preload="metadata" aria-label="${esc(m.alt)}"></video>`:picture(m,false,true)}
    <div class="modal-caption"><div aria-live="polite"><h2 id="modal-title">${esc(m.title)}</h2>
    <small>${credit(m)} · ${m.kind==='concept'?'Reference recorded ':''}${date(m.date)}${m.kind==='screenshot'?' · Inspection camera':''}</small></div><div class="controller">${pair('media')}</div></div>
    ${link(articlePath(m.entry),'Related entry')}${m.kind==='screenshot'?runtimeNote():''}`,'lightbox');
  (dialog.querySelector(`[data-action="${action}"]`)||dialog.querySelector('.close')).focus({preventScroll:true});
}
function advanceMedia(n){
  if(dialog.className==='lightbox'&&dialog.open)showMedia(galleryList[(currentMedia+n+galleryList.length)%galleryList.length].id);
}
function siteSearch(saved=null){
  openDialog(`<h2 id="modal-title">Search Emberfall</h2><label class="field">${icon('search')}
    <input type="search" id="query" autocomplete="off" aria-label="Search pages, entries and journal" placeholder="Try furniture, trains or the sky garden"></label>
    <div id="hits" aria-live="polite"></div>`,'finder');
  const input=$('#query');
  const update=()=>{
    const matches=searchKey(input.value)?findReading(input.value):readingIndex.filter(t=>Object.hasOwn(pages,t.path));
    $('#hits').innerHTML=matches.map(t=>row(t.path,t.title,t.context)).join('')||empty;
  };
  input.value=saved?.value||'';
  input.oninput=update;
  input.focus({preventScroll:true});
  update();
}
// Hash paths remain shareable. A result's return position belongs only to the
// previous history entry, never to the shared URL, catalogue or local storage.
function rememberReading(el){
 const h=window.history;
 if(!h?.replaceState)return;
 const query=$('#query');
 const state={hash:location.hash,y:scrollY,focus:[...document.links].indexOf(el),
   map:$('#lookup')?{frame:document.querySelector('[data-frame][aria-pressed="true"]')?.dataset.frame,q:$('#lookup').value}:null,
   opened:[...document.querySelectorAll('details[open][id]')].map(d=>d.id),
   library:$('#filter')?{...libraryState,selected:[...libraryState.selected]}:null,
   finder:query?{value:query.value,top:dialog.scrollTop,list:$('#hits').scrollTop}:null};
 h.replaceState({reading:state},'');
}
function restoreReading(saved){
 if(saved.map&&$('#lookup')){
   document.querySelector('[data-frame="'+saved.map.frame+'"]')?.click();
   $('#lookup').value=saved.map.q;
   $('#lookup').dispatchEvent(new Event('input'));
 }
 for(const el of document.querySelectorAll('details[id]'))el.open=saved.opened.includes(el.id);
 window.scrollTo(0,saved.y);
 if(saved.finder){
   siteSearch(saved.finder);
   dialog.scrollTop=saved.finder.top;
   $('#hits').scrollTop=saved.finder.list;
 }
 document.links[saved.focus]?.focus({preventScroll:true});
}
function toggleMenu(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.innerHTML=icon(open?'close':'menu');
}
function missing(){
  return `<div class="page shell">${intro('Unavailable','Page not found','This link does not lead to a published entry.')}${link('home','Return home')}</div>`;
}
function render(event){
  const previous=event?.type==='hashchange'&&window.history?.state?.reading;
  const saved=previous&&previous.hash===location.hash?previous:null;
  if(saved?.library)Object.assign(libraryState,saved.library,{selected:new Set(saved.library.selected)});
  mapObserver?.disconnect();
  storyWatcher?.abort();
  if(location.hash==='#main'){location.replace('#home');return}
  if(dialog.open)dialog.close();
  toggleMenu(false);
  galleryList=[];
  const path=(location.hash.slice(1)||'home').split('/');
  const [section,id,extra]=path;
  if(path.length===2 && redirects.has(id) && ['encyclopedia','atlas','gallery'].includes(section)){
    const root=destination(id);
    const target=section==='gallery'?'gallery/'+root:section==='atlas'&&findSite(root)?'atlas/'+root:articlePath(id);
    location.replace('#'+target);
    return;
  }
  const target=path.length===3&&readingTargets.has(path.join('/'));
  const brand=target&&section==='encyclopedia'&&brandIndex.has(id+'/'+extra);
  const subsection=target&&section==='encyclopedia'&&!brand;
  const photo=target&&section==='gallery';
  const active=section;
  nav.innerHTML=Object.entries(pages).map(([hash,title])=>`<a href="#${hash}" ${hash===active?'aria-current="page"':''}>${title}</a>`).join('');
  const routes={home,'world-story':storyPage,atlas,encyclopedia,roadmap,journal:journalPage,gallery};
  let view=missing();
  if((extra===undefined||subsection||brand||photo) && (!id || ['atlas','encyclopedia','journal','gallery'].includes(section) || (section==='world-story'&&/^(?:[1-9]|10)$/.test(id)))){
    if(Object.hasOwn(routes,section))view=routes[section](id);
    else if(Object.hasOwn(profiles,section))view=profile(section);
  }
  main.innerHTML=view;
  const title=main.querySelector('h1')?.textContent;
  document.title=title ? `${title} · Emberfall` : 'Emberfall - A future drawn from the North-East';
  if($('#filter'))bindLibrary();
  for(const b of document.querySelectorAll('[data-group]'))b.onclick=()=>{const el=$('#group-'+b.dataset.group);el.scrollIntoView();el.focus({preventScroll:true})};
  if($('.map-layer'))bindAtlas(id);
  bindArchive();bindCoachwork();
  window.scrollTo(0,0);
  main.focus({preventScroll:true});
  if(subsection){
    const part=document.getElementById('section-'+extra);
    part?.scrollIntoView({block:'start'});
    part?.focus({preventScroll:true});
  }
  if($('.chapter-main'))bindStory(id);
  if($('.institution'))bindIdentity(id,brand?extra:null);
  if(photo){
    if(!galleryList.some(m=>m.id===extra)){
      galleryList=[...galleryList,heroArt(extra)];
      $('.gallery').innerHTML=tiles();
    }
    const tile=[...document.querySelectorAll('.gallery [data-show]')].find(el=>el.dataset.show===extra);
    tile?.scrollIntoView({block:'center'});
    tile?.focus({preventScroll:true});
  }
  if(saved)restoreReading(saved);
}
main.addEventListener('input',e=>{
  if(e.target.matches('[data-compare]'))e.target.parentElement.style.setProperty('--split',e.target.value+'%');
});
$('#search').innerHTML=icon('search');
$('#search').onclick=()=>{toggleMenu(false);siteSearch()};
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
dialog.onclose=()=>{if(!dialog.open) dialog.replaceChildren()};
dialog.onclick=e=>{if(e.target===dialog){
  const b=dialog.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();
}};
document.addEventListener('click',event=>{
  const el=event.target.closest('button,a');
  if(!el)return;
  if(el.matches('a')){
    if(el.matches('.skip')){event.preventDefault();main.focus();return}
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||el.target==='_blank')return;
    if(el.hash && el.hash!==location.hash)rememberReading(el);
    if(dialog.open)dialog.close();
    toggleMenu(false);
    if(el.hash===location.hash)render();
    return;
  }
  if(el.dataset.show)showMedia(el.dataset.show);
  if(el.dataset.pick!==undefined)changeSlide(Number(el.dataset.pick));
  switch(el.dataset.action){
    case 'close':dialog.close();break;
    case 'slide-next':changeSlide(slide+1);break;
    case 'slide-prev':changeSlide(slide-1);break;
    case 'media-next':advanceMedia(1);break;
    case 'media-prev':advanceMedia(-1);break;
  }
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}
  if(e.key==='ArrowLeft')advanceMedia(-1);
  if(e.key==='ArrowRight')advanceMedia(1);
});
if(window.history&&'scrollRestoration' in window.history)window.history.scrollRestoration='manual';
window.addEventListener('hashchange',render);
render();
