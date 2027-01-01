'use strict';

// The same public records feed every view, including search.
const {entries: records, journal, media, slides, comparisons} = window.CATALOGUE;
const {tags,details,guide} = window.GUIDE;
const destinations = {"building.twin-towers":{"sections":[{"key":"lantern-lounges","title":"The two towers and their lantern lounges","body":"Follow the bands of glass up the two façades. On one side of the road they break just above the arch of Tyne Bridge. On the other, the break comes near the roof. A glazed lounge projects from each opening. The light from these rooms makes it easy to tell the towers apart from across the river.","view":"art.waterfront-return"},{"key":"skybridge","record":"landmark.skybridge","title":"The skybridge and sky garden","body":"The illuminated letters spelling EMBERFALL hang along the Lantern Gallery, an enclosed skybridge between the two residences. Behind the lettering, the gallery meets lift landings at the towers. One level higher, an open promenade threads through the trees of the residents’ sky garden. From the quay, the orchard is just visible above the roofline. Closer to the water, the garden stairs rise beside the bridge piers.","view":"art.skybridge"},{"key":"arrival","title":"Inside the entrances","body":"The street frontage brings the scale of the towers back down to the pavement. Planting and sheltered seats edge the arcade. Glazed entrances open onto concierge areas and dining rooms. The model shows the rooms and their furnishings. A continuous visitor route from here to the upper lounges has yet to be confirmed."},{"key":"garden-stairs","record":"space.garden","title":"The garden stairs","body":"Beside the towers, paired stairs climb from the quay towards the stone piers of Tyne Bridge. Cascades run into basins alongside the steps. Between the two gardens, a bronze relief of the bridge and small reading courts give people a place to pause.","view":"art.garden-court"}],"history":[["17 September 2026","An early study joins two simple blocks high above the ground. The terrace already has railings, benches and built-in planters."],["9 December 2026","The two residences appear with the enclosed gallery and orchard. The gallery sets a new roofline for the neighbouring commercial building, which gains seven storeys."],["10 December 2026","A walking test finds an obstruction on the approach. After the route is cleared, both directions and the residential stairs are checked again."],["12 December 2026","Continuous paving through the stone arches and a planted court connect the neighbourhood to the bridge."],["14 December 2026","A return to the earlier waterfront camera shows how the skyline has changed. A second pair of views compares the towers in Blender and the Developer Edition."]],"compare":[["art.twin-towers","art.twin-towers-ingame"],["art.skybridge","art.skybridge-ingame"],["art.first-waterfront","art.waterfront-return"],["art.first-residences","art.twin-towers"]]},"building.ironclad":{"sections":[{"key":"operations-compound","title":"Operations Compound","body":"The hillside entrance opens onto a broad yard behind Baltic Mill. Look through the tall gate towards the row of workshop bays. From the river, the brick frontage hides much of this part of Ironclad Headquarters.","view":"art.operations-gate"},{"key":"baltic-mill","record":"building.baltic","title":"The historic Baltic Mill","body":"From the river, the long brick frontage and tall bays of the former flour mill give the building its familiar outline. The name across the façade has changed. In Emberfall’s reimagining of the Baltic, the mill, its gantry and the trusses above it form the base of Ironclad Headquarters. That mix of restored masonry and new construction is a reminder of how reconstruction reshaped Tyneside.","view":"art.baltic-mill"},{"key":"tower","title":"The headquarters tower","body":"Look just above the mill’s roof. A dark truss runs across the gap between the brickwork and the tower. Above this transfer gallery, folded ribs rise up the glass. The long, low profile of the mill makes the blade of the new tower look narrower still."},{"key":"entrance","title":"Forecourt and reception","body":"At street level a suspended canopy projects beyond the glass doors. A ramp and steps lead from the forecourt to the entrance. The reception desk is visible behind the glazing. Access to the upper floors is still undecided.","view":"art.ironclad-entrance"}],"history":[["15 September 2026","An early study takes the Baltic as its starting point. The roof truss and the tower are already part of the design."],["8 December 2026","Three Blender studies show the headquarters from different heights. The view over the Tyne sets the tower against the skyline. The two closer views pick out the mill frontage and the sheltered entrance."]]},"building.commercial":{"sections":[{"key":"coffee-bar","record":"business.coffee","view":"art.quay-coffee"}],"compare":[["art.first-roofline","art.roofline-return"],["art.river-elevation","art.first-roofline"]]},"building.advertising":{"sections":[{"key":"underpass","record":"space.junction","body":"Follow the road beneath the cylindrical screens. Two lanes run through the junction underpass beneath the transfer deck. A side road turns off towards the lower buildings. The view from outside shows how the two routes meet."}],"compare":[["art.advertising-junction","art.advertising-junction-ingame"],["art.first-river","art.junction-view"]]},"building.hall":{"sections":[{"key":"reception","record":"space.reception","title":"The entrance and reception","body":"A deep canopy shelters the glass doors on the public terrace. Just inside, a timber wall runs behind the reception counter. Internal bridges link the upper landings above the planted concourse.","view":"art.concord-reception"}],"compare":[["art.concord-entrance","art.concord-entrance-ingame"]]},"space.quayside":{"pinLabel":"Marker at the water stair","sections":[{"key":"orchard","record":"space.orchard","title":"Orchard terraces","body":"Beside the orchard, water drops in broken sheets from one terrace to the next. Follow the chain of pools and weirs down towards the river."},{"key":"water-stair","record":"space.stairs","title":"The water stair","view":"art.market-gallery"},{"key":"terraces","record":"space.terraces","view":"art.terrace-returns"},{"key":"pool","record":"space.pool","view":"art.riverwalk"}],"compare":[["art.water-stair","art.water-stair-ingame"]]},"landmark.swing":{"sections":[{"key":"pilot-island","record":"landmark.island"}],"compare":[["art.two-crossings","art.two-crossings-ingame"]]},"landmark.high-level":{"sections":[{"key":"hover-train","record":"poi.hover-train","title":"Above the arches · The hover train"},{"key":"electric-train","record":"poi.heritage-train","title":"Inside the arches · The electric train"}],"compare":[["art.rail-gallery","art.rail-gallery-ingame"]]},"building.mori":{"sections":[{"key":"displays","record":"landmark.mori-screens"},{"key":"gallery","record":"space.mori-gallery","view":"art.mori-gallery"},{"key":"lounge","record":"space.mori-lounge","view":"art.mori-lounge"}],"compare":[["art.mori-tower","art.mori-tower-ingame"]]},"space.landing":{"sections":[{"key":"turning-court","record":"space.turning","view":"art.orchard-court"},{"key":"bridge-quarter","record":"street.bridge-quarter"}]}};
const institutions = {"profiles":{"history.concord":{"type":"Governing order","workplace":"Concord Headquarters · The Falls","colour":"#EBA370","accent":"#FFC796","photo":"art.concord-archive","caption":"The curved roof of Concord Headquarters above the gardens","chapter":3,"stories":[{"title":"A new capital on the Tyne","text":"After the Third World War, Emberfall became the Concord’s global capital. The public promise of this new order is peace through a shared reconstruction. The most visible expression of that promise is the civic terrace on the river. A canopy stretches out over glass doors, with a reception hall behind them.","refs":["history.reconstruction","building.hall","district.falls","corporation.kensei"]},{"title":"Power in everyday life","text":"A government can promise a better standard of living. The cost of a journey, the contents of a home and the treatment available at a clinic bring that promise into focus. Vireon, Core-Line, Halcyon and Meridian shape different parts of daily life. Their influence extends well beyond the districts where their names are most visible.","refs":["economy.income","economy.charters"]},{"title":"Who enforces the rules?","text":"The Concord owns Ironclad. The Police deal with everyday incidents under its authority. The Murmur system is the city’s surveillance network, a source of public reassurance for some and unease for others. The proposed relationship between a person’s record and their access to services is called Standing.","refs":["corporation.ironclad","culture.police","technology.murmuration","economy.standing"]}],"brands":[],"proposal":"We’d like the walk between the Concord’s gardens and Ironclad’s headquarters to tell you something about how power feels here. The role of these places in play remains open.","components":{"facilities":"The civic hall occupies a high terrace above the river. Its folded shell draws on the Sage in Gateshead. The public approach, gardens and reception appear in the current architectural studies."}},"corporation.vireon":{"type":"Transport, aerospace and infrastructure","workplace":"Vireon district · The station","colour":"#E8272C","accent":"#F2F2F2","photo":"art.rail-gallery","caption":"High Level Bridge shows the transport ideas behind the setting. Both trains are stationary models.","chapter":4,"stories":[{"title":"A city built around the station","text":"The Vireon district takes its identity from the station. Beyond the city, the working ideas for Shieldon and Ashcliffe draw on the North East’s railway and industrial heritage. A Vireon Transit connection would give those towns a place in the daily journey to Emberfall. Routes and stops are still under consideration.","refs":["district.vireon","world.main","district.sidings"]},{"title":"Who gets to travel above the road?","text":"Wheeled cars are the everyday option. A hover vehicle would be a different proposition, expensive enough to be associated with premium taxis, emergency transport and the wealthiest travellers. Even Vireon’s most ambitious consumer models would occupy a different market from the bespoke cars of Charter Holders.","refs":["technology.transport","economy.charters"]}],"brands":[{"key":"transit","name":"Vireon Transit","product":"Public hover-rail","body":"Vireon’s proposed public hover-rail could connect the station in the Vireon district to Shieldon and Ashcliffe. For a commuter, those places could be a train ride apart. Routes and stops remain open. The hover train on High Level Bridge is a stationary study.","refs":["district.vireon","world.main"]},{"key":"velocity","name":"Vireon Velocity","product":"Ground vehicles","body":"Vireon’s everyday cars run on wheels. They’re the ordinary driver’s option in a city where a hover car would be beyond most budgets. Traffic keeps left and the driver sits on the right.","refs":["corporation.vireon/ascent","technology.transport"]},{"key":"ascent","name":"Vireon Ascent","product":"Premium hover vehicles","body":"Vireon’s premium hover vehicles would be rare enough to turn heads. A resident might see one as an expensive taxi. Even for someone who could afford their own, that would be a different purchase from the bespoke cars associated with Charter Holders.","refs":["corporation.vireon/velocity","economy.charters"]},{"key":"pulse","name":"Pulse","product":"Energy drinks","body":"The same Vireon that makes vehicles could put its colours on a can of energy drink. A red glow from a vending machine might make Pulse more familiar to someone on foot than anything in a showroom.","refs":["corporation.vireon/velocity","culture.tyneside"]}],"proposal":"Choosing between public transport and owning a vehicle could become part of how a player gets to know the region. Fares, routes and vehicle ownership are still being explored.","components":{"vehicles":"The Heritage Coupe is a separate R05 model study. Its manufacturer has yet to be established."}},"corporation.core-line":{"type":"Logistics, food and retail","workplace":"Core-Line district · Industrial waterfront","colour":"#1E5AA8","accent":"#D4AF37","photo":"art.commercial-arcade","caption":"A shopping arcade in The Falls. The view illustrates city retail and does not identify a particular outlet.","chapter":4,"stories":[{"title":"From the waterfront to a flat","text":"Core-Line’s planned district sits beside the industrial waterfront. Warehouses and a drone port would connect the city’s supply of raw materials to the people making things at home. A meal, a replacement device and a kitchen table all begin somewhere along that chain.","refs":["district.core-line","district.industrial","district.south-bank"]},{"title":"The price of a table","text":"An OKEA design would print as flat parts. You supply the time and labour to assemble them. A more expensive design might arrive as a finished piece. That difference is small enough to fit inside a flat and large enough to say something about class in Emberfall.","refs":["technology.printing","economy.income","economy.charters"]}],"brands":[{"key":"okea","name":"OKEA","product":"Affordable furniture blueprints","body":"OKEA is Core-Line’s budget furniture range. You buy the blueprint for a table, print the parts and assemble them yourself. A proposed premium design from Vale & Rowe could come out of the printer already assembled.","refs":["district.south-bank","technology.printing","economy.charters","economy.income"]},{"key":"fresh","name":"Core-Line Fresh","product":"Meal designs and groceries","body":"Core-Line’s grocery range would let you print dinner from a meal blueprint. A desktop printer still needs organic material. Even in this kitchen, someone has to supply the ingredients.","refs":["technology.printing","economy.income"]},{"key":"nexa","name":"Nexa","product":"Consumer electronics","body":"Nexa is Core-Line’s proposed range of phones, home electronics and legal cyberdeck shells. A replacement device would depend on the supply of the scarcer materials used in complex electronics.","refs":["technology.printing","corporation.core-line/express"]},{"key":"express","name":"Core-Line Express","product":"Drone deliveries","body":"Core-Line’s proposed delivery service would bring household supplies by drone. Follow the little gold arrows from a parcel back to the warehouses planned for the Core-Line district.","refs":["district.core-line","district.parkside","district.sidings"]}],"proposal":"Furnishing a home could involve choosing between a cheaper design you put together yourself and a finished piece. The assembly controls, prices and range of rooms are still open.","components":{"robotics":"Delivery drones are part of the logistics concept. Service areas and flight paths are undecided.","equipment":"A small desktop printer would handle food and everyday objects. A larger ceiling-mounted unit could produce furniture and clothing."}},"corporation.halcyon":{"type":"Healthcare, biotechnology and genetics","workplace":"Halcyon district · Old university area","colour":"#FFFFFF","accent":"#3CB878","photo":"art.water-stair","caption":"The gardens in The Falls illustrate the contrast between a pleasant public space and private wellbeing services.","chapter":4,"stories":[{"title":"A district around medicine","text":"The old university area gives the Halcyon district its starting point. We’re exploring how clinical towers and historic stone could share a street. Medicine and genetic science are central to the company’s work. Wellness products would take its name far beyond the clinics.","refs":["district.halcyon","district.parkside"]},{"title":"A treatment within reach","text":"What a doctor can do and what a patient can afford are different questions. In the proposed economy, medical care would make a claim on the same monthly allowance as a home and clothing. The scope of treatments and the rules governing access are still open.","refs":["economy.income","economy.standing","economy.charters"]}],"brands":[{"key":"care","name":"Halcyon Care","product":"Clinics and insurance","body":"Halcyon’s proposed network of clinics and insurance services raises a household question. How much of this month’s basic income is left for treatment once you’ve paid for a home?","refs":["economy.income"]},{"key":"renew","name":"Halcyon Renew","product":"Virtual wellbeing","body":"Halcyon would use immersive worlds for VR therapy and wellness. A resident looking for games instead would turn to Meridian Play. The kinds of treatment available and their cost remain open.","refs":["corporation.meridian/play","corporation.halcyon/care"]},{"key":"vitae","name":"Halcyon Vitae","product":"Health drinks and supplements","body":"Halcyon’s proposed health drinks and supplements would bring a medical company’s colours into the kitchen. The white and green packaging is a design idea. No treatment effects have been established.","refs":["corporation.halcyon/care","corporation.halcyon/renew"]}],"proposal":"A visit to a clinic could bring the difference between technological progress and personal means into a player’s own life. Treatment, prices and availability remain design questions.","components":{}},"corporation.meridian":{"type":"Media, entertainment and augmented reality","workplace":"City Centre · Markets and commercial streets","colour":"#FF2FD0","accent":"#00E5FF","photo":"art.advertising-junction","caption":"Advertising Junction in The Falls illustrates the scale of the screens. Their ownership remains open.","chapter":4,"stories":[{"title":"The price of a quiet street","text":"In City Centre, we want the colour and movement of Meridian’s media to compete with the bustle of the markets. In Northern Heights, a street almost free of advertising could be a more convincing sign of wealth than a wall of luxury brands.","refs":["district.city-centre","district.northern-heights","building.advertising"]},{"title":"What appears in public","text":"Meridian’s interests include how information appears in augmented reality. One proposal concerns the visibility of Standing, the city’s reputation system. The distinction matters. Showing a record, observing a street and enforcing the law are three different roles.","refs":["economy.standing","technology.murmuration","corporation.ironclad"]}],"brands":[{"key":"live","name":"Meridian Live","product":"Streaming and television","body":"Meridian’s streaming network would bring reality shows onto screens at home and into adverts above the street. You could recognise the faces, and the clothes they wear, without watching a whole episode.","refs":["corporation.meridian/aurora","district.city-centre"]},{"key":"play","name":"Meridian Play","product":"Virtual entertainment","body":"Meridian’s VR games would give residents a way to spend a free evening. Halcyon Renew explores a different use for virtual worlds, therapy. Playing Emberfall itself in VR remains a longer-term ambition.","refs":["corporation.halcyon/renew","mechanic.exploration"]},{"key":"aurora","name":"Aurora","product":"Fashion","body":"Meridian’s proposed designer clothing range follows personalities on entertainment feeds. A season’s look could travel from a screen above the market to the clothes people wear below it.","refs":["corporation.meridian/live","district.city-centre"]}],"proposal":"Changing signs, fashion and shared entertainment could give people a reason to look up on a familiar route. How displays respond to the street or to a particular person is still being designed.","components":{}},"corporation.ironclad":{"type":"Enforcement and security","workplace":"Concord-owned · The Falls","colour":"#4A4A4A","accent":"#C41E3A","photo":"art.baltic-mill","caption":"The Baltic Mill beneath the headquarters tower on the Tyne","chapter":5,"stories":[{"title":"The authority behind the uniform","text":"Ironclad belongs to the Concord. Its headquarters rise from the Baltic Mill in The Falls. The dark vertical tower and the long, open approach to Concord Headquarters present two very different public faces of the same governing order.","refs":["history.concord","building.ironclad","building.hall","corporation.kensei"]},{"title":"On an ordinary street","text":"A local Police officer would normally deal with a routine incident. The Police sit within Ironclad’s authority. The intention is for an officer to feel approachable in circumstances where the arrival of Ironclad would make people uneasy.","refs":["culture.police","district.falls"]},{"title":"What the city sees","text":"The Murmur system is the citywide network of cameras and drones. It observes public space. Standing is a separate proposal for how reputation might affect access to goods or places. The extent of the link between those systems and enforcement is still being designed.","refs":["technology.murmuration","economy.standing"]}],"brands":[{"key":"reserve","name":"Ironclad Reserve","product":"Police recruitment","body":"Ironclad’s proposed name for Police recruitment. Someone looking to join the Police could encounter it on a poster asking residents to serve their community. Local officers would handle everyday incidents under Ironclad’s authority.","refs":["culture.police","history.concord"]},{"key":"defense-systems","name":"Ironclad Defense Systems","product":"Home and business security","body":"Ironclad’s proposed name for home and business security products. A resident might recognise the enforcement organisation from a product at home or work before ever meeting an officer.","refs":["corporation.ironclad/reserve","culture.police"]}],"proposal":"An encounter with the Police could feel very different from the arrival of Ironclad. The rules governing those encounters and their consequences remain open.","components":{"uniforms":"Understated grey clothing and sparse markings are a visual direction for Ironclad. Final uniform designs are still open.","facilities":"Ironclad Headquarters combines the rebuilt flour mill with a new tower. The current studies show the forecourt and entrance. They do not confirm interior access."}},"corporation.kensei":{"type":"Private company · Defence technology","workplace":"Research in Japantown · Manufacturing in the Industrial Area","colour":null,"accent":null,"photo":"art.plan-district1","caption":"Japantown from the river · district context","chapter":4,"brands":[],"components":{},"proposal":"A headquarters building is being explored for the city plan. Its location is still open.","stories":[{"title":"A family business","text":"The founding family still controls Kensei. The Concord hires the company to supply weapons, robotics and specialist vehicles for security work. Kensei has no seat in the governing order.","refs":["history.concord","corporation.ironclad","culture.police"]},{"title":"Two sides of the city","text":"In Japantown, office staff and researchers share the streets with independent traders. Across in the Industrial Area, the unusually well-kept manufacturing sites are another sign of the company’s reach. Vireon covers civilian transport.","refs":["district.japantown","district.industrial","corporation.vireon"]},{"title":"Who benefits?","text":"Some residents credit Kensei with safer streets. Others see how much its executives earn while surveillance spreads and wonder who benefits most from security spending.","refs":["economy.income"]}]}},"topics":{"world.main":{"title":"Beyond the city","text":"Shieldon and Ashcliffe are two working ideas for towns beyond Emberfall. Shieldon takes its cue from the railway heritage of Shildon. Ashcliffe draws on Newton Aycliffe’s industrial past for the idea of a company town. We’re also considering a Tynemouth-inspired coast, forests, the open moors and a city shaped by the surviving architecture of Durham. Vireon Transit could link both towns to Emberfall. The current map covers the city plan alone.","chapter":1,"refs":["corporation.vireon/transit","history.reconstruction"]},"history.reconstruction":{"title":"What survived","text":"Some of Tyneside’s masonry survived the Third World War. Other buildings were restored. Follow the road from Tyne Bridge between The Falls Towers, or look at the old brick frontage of the Baltic Mill beneath Ironclad Headquarters. The old city is still visible inside the new one.","chapter":2,"refs":["building.ironclad","technology.rebuilding","history.concord"]},"technology.rebuilding":{"title":"A different working day","text":"Advances in energy and artificial intelligence let machines coordinate their work. Robotics and faster manufacturing helped the new capital rise around the old crossings. A resident could see the results from the river, then feel the other consequence at home. Paid work is hard to find.","chapter":2,"refs":["history.reconstruction","economy.income"]},"technology.transport":{"title":"By road and rail","text":"Traffic keeps left and drivers sit on the right. Vireon Velocity is our idea for everyday wheeled cars. Vireon Ascent would take wealthier travellers above the road. To go farther, Vireon Transit could connect the station to Shieldon and Ashcliffe. Both the electric train and the hover train on High Level Bridge are stationary models.","chapter":7,"refs":["corporation.vireon/transit","corporation.vireon/velocity","corporation.vireon/ascent","landmark.high-level"]},"culture.police":{"title":"Reporting an incident","text":"Reporting a crime would usually bring you into contact with a local officer. The Police work under Ironclad, the Concord’s more militarised enforcement arm. The Murmur system is the surveillance network of cameras and drones. A police recruitment poster would give residents another glimpse of who runs the service.","chapter":5,"refs":["corporation.ironclad","history.concord","technology.murmuration","corporation.kensei"]},"technology.murmuration":{"title":"A record of public life","text":"For some residents it is reassuring to know there is a camera at the market. Others wonder how much of an ordinary day the city needs to see.","chapter":5,"refs":["culture.police","economy.standing","corporation.ironclad"]},"economy.income":{"title":"A month in a new flat","text":"After rent, a family may still need a table. OKEA sells a budget blueprint, but printing the parts takes material and assembling them takes time. A few streets can separate a rented flat over the market from a waterfront penthouse. Standing is a separate proposal about access to services.","chapter":6,"refs":["district.south-bank","corporation.core-line/okea","corporation.halcyon/care","district.lowside","district.japantown","district.little-earth"]},"economy.standing":{"title":"Money and permission","text":"Imagine receiving your basic income, buying materials and saving up enough for a design. You could still lack permission to print it. That is one possible effect of Standing. How reputation would change and what connection it might have to the Murmur system are open questions.","chapter":6,"refs":["technology.murmuration","corporation.meridian","technology.printing","economy.income"]},"economy.charters":{"title":"Who can run a business?","text":"Money might let you buy expensive furniture. It cannot grant the commercial privileges of a Charter. Compare a table you assemble from an OKEA design with the proposed Vale & Rowe range. Even a luxury piece might come from a printer. Which designs and methods a Charter would cover is still open.","chapter":6,"refs":["corporation.core-line/okea","technology.printing","district.northern-heights","economy.income"]},"technology.printing":{"title":"From a blueprint to a table","text":"A proposed OKEA design would arrive as individual parts from a ceiling-mounted printer. Assembling them yourself would be part of the price of choosing a cheaper design. A premium piece might print fully assembled. The printer would still need the right material, and permission to use the design could matter just as much as owning the machine.","chapter":7,"refs":["corporation.core-line/okea","corporation.core-line/fresh","district.south-bank","economy.charters","economy.standing"]},"district.south-bank":{"title":"Housing and an ordinary budget","text":"What does it take to furnish a first flat? We’re exploring a home where a matter printer could turn a blueprint into a set of parts. Assemble a table yourself and there might be more of the month’s spending money left for groceries. A desktop printer could make dinner. The homes and interactions are still being designed. Home security is another expense a household might consider.","chapter":6,"refs":["corporation.core-line/okea","technology.printing","economy.income","economy.charters"]},"district.halcyon":{"title":"Medicine and the neighbourhood","text":"The early idea places biotechnology and healthcare near the old university buildings. We want the contrast between stone façades and new clinical architecture to be visible from the street. Specific clinics are still undecided. The Halcyon range would also extend into homes through health drinks and supplements.","chapter":4,"refs":["corporation.halcyon","district.parkside"]},"district.city-centre":{"title":"Above the markets","text":"Meridian’s influence could show up in entertainment and fashion displays above the commercial streets. The plan draws on the density of Grainger Town and its mix of old stone, shops and market life.","chapter":4,"refs":["corporation.meridian","district.northern-heights"]},"district.core-line":{"title":"Supplying the city","text":"Plans for the Core-Line waterfront include delivery drones, warehouses and printer materials. Imagine tracking a parcel across town, then using its contents to print dinner or put together an OKEA table. The supply chain matters even in a home that makes its own goods.","chapter":4,"refs":["corporation.core-line","corporation.core-line/express","district.south-bank"]},"district.vireon":{"title":"Journeys beyond the station","text":"The station is the starting point for the Vireon district. The proposed Vireon Transit network could connect Emberfall to Shieldon and Ashcliffe. The showrooms we’re considering here would put wheeled cars alongside far more expensive hover vehicles. Exact routes and stops remain open.","chapter":4,"refs":["corporation.vireon","corporation.vireon/transit","world.main"]},"culture.tyneside":{"title":"Working out where you belong","text":"What sounds like home after reconstruction? We want local speech and humour to carry through conversations in pubs and markets. Little Earth and Chinatown bring other tastes and languages to the mix. Look beyond Emberfall to Shieldon and Ashcliffe for two ideas rooted in the region’s railways and industry.","chapter":8,"refs":["district.little-earth","district.chinatown","district.japantown","world.main"]},"character.companions":{"title":"Time between jobs","text":"What makes someone stick by you when things go wrong? The people you get to know in the main story should have interests and loyalties of their own. A conversation over dinner might tell you as much as a difficult decision made together. We want time for quiet activities between jobs, too. The cast and relationships are still taking shape.","chapter":9,"refs":["narrative.premise","mechanic.exploration"]},"narrative.premise":{"title":"Living with the consequences","text":"It can be hard to keep a roof over your head within sight of The Falls Towers. Who do you turn to? What would you do for them in return? We want the player’s choices to matter to their companions long after a difficult day. The campaign and side stories are still being written.","chapter":9,"refs":["character.companions","history.concord","economy.income"]},"mechanic.exploration":{"title":"Between stories","text":"In the riverside gardens, it’s easy to imagine sitting beside a friend and watching the river. That kind of shared free-roam is an ambition alongside solo exploration with companions. Could a friend join a story mission too? We’re exploring the idea, but campaign co-op remains undecided. The current build is for testing walking routes.","chapter":10,"refs":["character.companions","space.quayside","technology.transport"]}},"chapters":[["world.main","district.falls","landmark.high-level"],["technology.rebuilding","landmark.tyne"],["building.hall","space.quayside","corporation.ironclad","history.concord","building.ironclad"],["corporation.vireon","corporation.halcyon","corporation.meridian","corporation.core-line/okea","corporation.kensei"],["culture.police","technology.murmuration","economy.standing","building.ironclad","corporation.ironclad"],["economy.charters","economy.standing","district.lowside","district.northern-heights","economy.income","corporation.core-line/okea"],["corporation.core-line/okea","technology.transport","corporation.halcyon"],["district.japantown","district.little-earth","district.chinatown","space.landing"],["character.companions","economy.income"],["character.companions","building.twin-towers","landmark.high-level"]],"labels":{"corporation.core-line/okea":"OKEA furniture","district.south-bank":"Housing on South Bank","economy.charters":"Social class and Charter Holders","economy.income":"Work and universal basic income","technology.murmuration":"Murmur","technology.transport":"Vehicles and public transport","corporation.ironclad":"Ironclad · Enforcement","history.concord":"The Concord"}};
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
const mediaTypes = {concept:'Concept art',render:'Blender render',modelling:'Planning study',
  screenshot:'Developer Edition screenshot',wireframe:'Wireframe',video:'In-game footage'};
const {icon, esc, date, number, sentence, eyebrow, link, pair, file, picture, row} = window.EmberfallUI;
const get = (items,id) => items.find(item=>item.id===id);
const isStudy=m=>/^(study-|japan-|atlas-)/.test(m.slug);
const credit = m => `${mediaTypes[m.kind]} · ${esc(m.source)}`;
const heroArt = id => get(media,id);
const intro = (label,title,desc='') => `<div class="intro">${eyebrow(label)}<h1>${esc(title)}</h1>${desc?`<p>${esc(desc)}</p>`:''}</div>`;
const sectionHead = (title,destination='') => `<div class="section-head"><h2>${esc(title)}</h2>${destination}</div>`;
let slide = 0;
let currentMedia = 0;
let galleryList = [];
const motion=window.matchMedia?.('(prefers-reduced-motion: reduce)');
let paused=!!motion?.matches, slideTimer;
function slideControls(){
 const m=heroArt(slides[slide]);
 return `<div class="controller">${pair('slide')}<button class="round" data-action="pause" aria-label="${paused?'Play slideshow':'Pause slideshow'}">${paused?'▶':'Ⅱ'}</button>
 <span class="progress"><span id="frame-no">${number(slide+1)}</span>
 <span class="ticks">${slides.map((id,i)=>`<button data-pick="${i}" aria-label="Show ${esc(heroArt(id).title)}" aria-pressed="${i===slide}"></button>`).join('')}</span>
 <span>${number(slides.length)}</span></span></div>
 <button class="image-tag" data-show="${m.id}" aria-label="Expand ${esc(m.title)}"><span>${esc(m.title)} · ${credit(m)}</span>${icon('expand')}</button>`;
}
function scheduleSlide(){
 clearTimeout(slideTimer);
 if(!paused && $('#scene') && !document.hidden && !dialog.open){
   slideTimer=setTimeout(()=>changeSlide(slide+1,true),3000);
 }
}
function setPaused(value){
 paused=value;
 const button=$('[data-action="pause"]');
 if(button){
   button.textContent=paused?'▶':'Ⅱ';
   button.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');
 }
 scheduleSlide();
}
function changeSlide(i,auto=false){
 const scene=$('#scene');
 if(!scene)return;
 slide=(i+slides.length)%slides.length;
 const m=heroArt(slides[slide]);
 [...scene.children].forEach((el,n)=>el.setAttribute('aria-hidden',String(n!==slide)));
 $('#frame-no').textContent=number(slide+1);
 for(const b of document.querySelectorAll('[data-pick]'))b.setAttribute('aria-pressed',String(+b.dataset.pick===slide));
 const tag=$('#slide-controls .image-tag');
 tag.dataset.show=m.id;
 tag.setAttribute('aria-label','Expand '+m.title);
 tag.querySelector('span').innerHTML=esc(m.title)+' · '+credit(m);
 if(!auto)$('#announcement').textContent=`Image ${slide+1} of ${slides.length}. ${m.title}`;
 scheduleSlide();
}

function journalCards(items){
  return `<div class="cards">${items.map(j=>`<a class="card" href="#journal/${j.id}">
    <div class="crop">${picture(heroArt(j.media),true)}<span class="stamp">${mediaTypes[heroArt(j.media).kind]} · ${date(heroArt(j.media).date)}</span></div>
    <div class="meta">${esc(j.category)} <span>${date(j.date)}</span></div>
    <h3>${esc(j.title)} ${icon('diagonal')}</h3></a>`).join('')}</div>`;
}
const newest = (a,b)=> b.date.localeCompare(a.date);
function home(){
  slide=0;galleryList=slides.map(heroArt);
  return `<section class="hero" aria-label="Emberfall architectural renders">
    <div id="scene">${slides.map((id,i)=>`<div aria-hidden="${!!i}">${picture(heroArt(id),false,!i)}</div>`).join("")}</div>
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
    ${journalCards(['journal.city-light','journal.station-walk','journal.ouseburn'].map(id=>get(journal,id)))}
  </section>
  <section class="shell feature-index">${sectionHead('Explore the city',link('encyclopedia','Encyclopedia'))}${cardGrid(['building.hall','building.ironclad','district.japantown'].map(id=>get(entries,id)))}</section>
  <section class="shell vehicle-banner"><a href="#encyclopedia/vehicle.heritage-coupe">${picture(coupeArt('eight-front'))}</a><div>${eyebrow('Blender study  /  R08')}<h2>Heritage Coupe</h2><p>From the first dashboard to the curve of the rear wings.</p>${link('encyclopedia/vehicle.heritage-coupe','Explore the vehicle study')}</div></section>
  <section class="shell promo">${picture(heroArt('art.water-stair'))}
    <div>${eyebrow('World atlas')}<h2>From The Falls to Japantown</h2><p>Find the towers on the waterfront, then follow the crossings and the garden stairs down to the river.</p>
    <a class="cta" href="#atlas">Open the atlas ${icon('map')}</a></div></section>
`;
}

const profiles={
  game:{label:'The Game',title:'A future drawn from Tyneside',art:'art.twin-towers',body:[
    'Emberfall is an independent open-world cyberpunk game inspired by Newcastle, Tyneside and the wider North East of England.',
    'After the Third World War, a new capital rose on the Tyne. In Emberfall, the old bridges and stone façades of Tyneside stand alongside towers built at extraordinary speed. The city is home to the Concord, the governing order that emerged after the war.',
    'Emberfall is a solo project. Here you can compare Blender renders with screenshots from the development build.'],next:['encyclopedia/history.reconstruction','Read about reconstruction']},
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
    ['15 December','The R08 driving position','The Heritage Coupe now has a higher steering wheel. The front study also shows the wider stance and recessed bonnet opening from the previous revisions.'],
    ['Longer term','Time together','Exploring with friends and, further ahead, the possibility of VR are design ambitions. No multiplayer mode or VR release is confirmed.'],
    ['Further ahead','Beyond the waterfront','The rest of the city and the wider North East remain in development. The shape of the wider world is still undecided.']
  ];
  return `<div class="shell page">${intro('Project progress','Roadmap','A short record of progress and open ideas. No release window has been announced.')}
  <div class="timeline">${stages.map(([when,title,desc])=>`<div><strong>${when}</strong><section><h2>${title}</h2><p>${readText(desc)}</p></section></div>`).join('')}</div>${link('journal','Read the journal')}</div>`;
}
const storyImages={"walk": ["art.study-31", "art.study-32", "art.study-33", "art.study-34", "art.study-35", "art.study-36", "art.study-37", "art.study-38", "art.study-39", "art.study-40", "art.study-41", "art.study-42"], "street": "art.study-30", "hall": ["art.japan-01", "art.japan-04"], "hero": "art.study-01", "light": [["art.study-04", "art.study-05", "art.study-06"], ["art.study-02", "art.study-03", "art.study-01"], ["art.study-07", "art.study-08", "art.study-09"]], "context": ["art.study-11", "art.study-12", "art.study-14", "art.study-13"], "pairs": {"city": ["art.atlas-city-centre", "art.study-14"], "manors": ["art.atlas-little-earth", "art.study-43"], "pond": ["art.study-79", "art.study-80"], "ash": ["art.study-81", "art.study-82"], "hal": ["art.study-77", "art.study-78"]}};
function studyFigure(id,caption=''){
 const m=heroArt(id);
 return `<figure><button class="study-open" data-show="${id}" aria-label="Expand ${esc(m.title)}">${picture(m)}<i>${icon('expand')}</i></button><figcaption>${esc(caption||m.title)} · ${esc(m.source)} · ${humanDate(m)} · ${mappingLink}</figcaption></figure>`;
}
function twinStudy(title,body,ids,labels){
 if(ids===storyImages.pairs.city||ids===storyImages.pairs.manors){
  const [left,right]=ids.map(heroArt);
  
  return `<section class="study-pair"><h2>${title}</h2><p>${body}</p>
   <div class="compare map-wipe ${ids===storyImages.pairs.city?'city-wipe':'earth-wipe'}">${picture(right)}<div class="overlay">${picture(left)}</div>
   <span>Earlier</span><span>Later</span><i>${icon('expand')}</i>
   <input type="range" value="50" min="0" max="100" data-compare="history" aria-label="Compare ${title}"></div>
   <p class="note">Drag to compare the same camera · December 2026 · ${mappingLink}</p>
   <div class="study-picks">${ids.map((id,i)=>`<button data-show="${id}">${labels[i]} ↗</button>`).join('')}</div></section>`;
 }
 return `<section class="study-pair"><h2>${title}</h2><p>${body}</p><div>${ids.map((id,i)=>studyFigure(id,labels[i])).join('')}</div></section>`;
}
function streetFrame(index){
 const m=heroArt(storyImages.walk[index]);
 return `<div class="street-frame" aria-live="polite">${studyFigure(m.id)}<div class="walk-copy">${eyebrow(String(index+1).padStart(2,'0')+' / 12')}<h2>${esc(m.title)}</h2><p>${[
 'From the roof, follow the straight line from the hall to the stripes. At street level the canopy hides much of what comes next.',
 'The clock above the doors is a useful landmark. Turn away from it and the street opens towards the junction.',
 'The covered edge keeps the station in view as the first shop windows come into sight.',
 'Under the canopy the shopfronts divide the walk into short stretches. Look ahead for the first white markings.',
 'Above the road the six crossings come into view together. The gallery takes a different line through the blocks.',
 'Count the crossings from the west side, then look for the stair near the junction.',
 'At pavement height the stripes fill the foreground. The buildings frame a much narrower view along the road.',
 'Take the public stair up to the gallery. From the landing you can look back across the markings.',
 'The upper buildings frame the junction. Some of the shops face this level, a storey above the street.',
 'Turn back towards the station. The elevated walk runs alongside the upper shopfronts.',
 'Under the bridge, look west along the sheltered pavement. The supports break the view into short sections again.',
 'Back at the roof garden the station comes into focus as a crossing in its own right, above the trains and beside the shops.'
 ][index]}</p></div></div>`;
}
function story(j){
 const street=j.id===walkStory.slice(8),s=storyImages;
 galleryList=distinct(street?[...s.walk,s.street,...s.hall]:[s.hero,...s.light.flat(),...s.context,...Object.values(s.pairs).flat()]).map(heroArt);
 const header=`<div class="study-nav">${link('journal','Development journal')}${link(street?'atlas/station-walk':'atlas/overview',street?'Station Walk map':'City overview')}</div>`;
 if(street)return `<article class="shell page field-story">${header}${intro('Japantown  /  Street study · 1 January 2027',j.title,j.body[0])}
 <div class="reader-links">${link('atlas/station-walk','Explore the street map')}${link('gallery/building.japantown-station','Full station gallery')}${link('atlas/rail','The cutting')}</div>
 <section class="walk-stage"><div id="walk-frame">${streetFrame(0)}</div>
 <div class="walk-controls"><button id="walk-prev" aria-label="Previous viewpoint">←</button><label for="walk-index">Viewpoint</label><select id="walk-index">${s.walk.map((id,i)=>`<option value="${i}">${i+1} · ${esc(heroArt(id).title)}</option>`).join('')}</select><button id="walk-next" aria-label="Next viewpoint">→</button></div>
 <div class="walk-strip">${s.walk.map((id,i)=>`<button data-view="${i}" aria-pressed="${!i}" aria-label="View ${i+1}, ${esc(heroArt(id).title)}">${picture(heroArt(id),true)}</button>`).join('')}</div></section>
 <p class="note">Blender blockout · December 2026. People, vehicles and signs give a sense of scale. The shop names on the model are provisional. Train services, open shops and playable routes remain unconfirmed. The road junction is separate from the development called The Crossing. ${mappingLink}</p>
 <div class="study-pair"><h2>From the roof to the rails</h2><p>On the plan, trace the south entrance towards the crossroads. The earlier platform view shows how much of the street disappears behind the columns below the hall.</p><div>${studyFigure(s.street)}${studyFigure(s.hall[1])}</div></div>
 ${link('atlas/station-walk','Back to Station Walk')}${crosslinks(['building.japantown-station','district.japantown','technology.transport','landmark.japantown-crossings'])}${creditLine()}</article>`;
 return `<article class="shell page field-story">${header}<div class="sky-story"><button data-show="${s.hero}" aria-label="Enlarge the skyline">${picture(heroArt(s.hero),false,true)}</button><div>${eyebrow('World planning / 1 January 2027')}<h1>${esc(j.title)}</h1></div></div>
 <p class="note">Provisional city planning · December 2026. These Blender studies show the layout under development. The white model and evening lighting were created to study its shape. ${mappingLink}</p>
 <div class="prose">${j.body.map(p=>`<p>${esc(p)}</p>`).join('')}</div>
 <div class="reader-links">${link('gallery/city.emberfall','Full city gallery')}${link('atlas/overview','Open the Atlas')}${link(walkStory,'Follow Station Walk')}</div>
 <section class="light-lab"><h2>One camera, three lights</h2><div class="light-options"><label>View <select id="camera"><option value="0">Three districts from above</option><option value="1">From the north-east</option><option value="2">Above the gardens</option></select></label>
 <div>${['Planning colours','White model','Blue hour'].map((label,i)=>`<button data-light="${i}" aria-pressed="${!i}">${label}</button>`).join('')}</div></div>
 <div id="light-view" aria-live="polite">${studyFigure(s.light[0][0])}</div></section>
 <section class="study-pair"><h2>How the map grew</h2><p>The Tyne forms a bend between Newcastle and Gateshead. Each wider view brings more of the northern approaches into the picture.</p><div>${s.context.map((id,i)=>`<div>${studyFigure(id)}${link('atlas/'+['terrain','region','earlier-frame','north'][i],'Explore this map')}</div>`).join('')}</div></section>
 ${twinStudy('From the waterfront to the campus','The bend in the river gives both views a common starting point. Look north of the bridges for the new blocks beyond the railway.',s.pairs.city,['Earlier city plan','Later planning study · same camera'])}
 ${twinStudy('Manors fills in','The selected market site sits between road and railway. The later study fills in the streets around it, extending housing towards Jubilee.',s.pairs.manors,['Earlier market proposal','Market and housing study'])}
 ${twinStudy('Water comes to Wretham','A pond takes the place of the open court. Winter gardens and the shared potting room now face the water.',s.pairs.pond,['The open court','Wretham Water Court'])}
 ${twinStudy('Ash and Alder','The smooth blocks give way to brick bays and recessed windows. A passage between the two houses frames a view towards Helix.',s.pairs.ash,['Early massing','The brick street'])}
 ${twinStudy('Halcyon from above','Approximate framing. Look for the line of gardens between the campus and the newer brick courts. The two cameras differ.',s.pairs.hal,['First district composition','Water Court study · Approximate framing'])}
 ${crosslinks(['district.japantown','district.little-earth','district.halcyon'])}${creditLine()}</article>`;
}
function bindStories(){
 if($('#camera')){
  let light=0;
  function paint(){
   $('#light-view').innerHTML=studyFigure(storyImages.light[+$('#camera').value][light]);
   for(const b of document.querySelectorAll('[data-light]'))b.setAttribute('aria-pressed',String(+b.dataset.light===light));
  }
  $('#camera').onchange=paint;
  for(const b of document.querySelectorAll('[data-light]'))b.onclick=()=>{light=+b.dataset.light;paint()};
 }
 const pick=$('#walk-index');
 if(pick){
  function go(i){
   i=(12+i)%12;pick.value=String(i);$('#walk-frame').innerHTML=streetFrame(i);
   for(const b of document.querySelectorAll('[data-view]'))b.setAttribute('aria-pressed',String(+b.dataset.view===i));
  }
  $('#walk-prev').onclick=()=>go(+pick.value-1);$('#walk-next').onclick=()=>go(+pick.value+1);
  pick.onchange=()=>go(+pick.value);
  for(const b of document.querySelectorAll('[data-view]'))b.onclick=()=>go(+b.dataset.view);
 }
}


function journalPage(id){
  if(!id)return `<div class="shell page">${intro('Project notes','Development journal','Notes on making Emberfall, from the first city streets to the shape of the skyline.')}
    ${journalCards([...journal].sort(newest))}</div>`;
  const j=get(journal,id);
  if(!j)return missing();
  if([walkStory,lightStory].includes('journal/'+id))return story(j);
  if(id==='journal.ouseburn')galleryList=['art.japan-19','art.japan-11','art.japan-18'].map(heroArt);
  const m=heroArt(j.media);
  return `<article class="shell page article">${link('journal','All entries')}
    ${intro(`${j.category}  /  ${date(j.date)}`,j.title)}
    <figure><button data-show="${m.id}">${picture(m,false,true)}</button><figcaption>${credit(m)} · ${date(m.date)}${m.date!==j.date?' · Later view':''}</figcaption></figure>
    <div class="prose">${j.body.map((p,i)=>`<p>${readText(p)}</p>${id==='journal.ouseburn'&&i<2?plate(galleryList[i+1]):''}`).join('')}${id==='journal.ouseburn'?link('atlas/rail','See the three decks from above')+link('encyclopedia/building.japantown-station','Japantown Station'):''}${id==='journal.tyne'?link('atlas/overview','Explore the wider map')+link('atlas/neighbours','See Little Earth in context'):''}${link(articlePath(j.entry)+(id==='journal.market'?'/lantern-market':id==='journal.stance'?'/compare':''),placeName(destination(j.entry)))}</div>${id==='journal.towers'?comparison(comparisons[1],1):''}</article>`;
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
const pinNumbers={"landmark.high-level": 1, "landmark.swing": 2, "building.advertising": 3, "building.twin-towers": 4, "landmark.tyne": 5, "building.commercial": 6, "building.frame": 7, "building.steps": 8, "building.tea": 9, "building.sakura": 10, "building.market": 11, "building.mori": 12, "landmark.gate": 13, "building.river-gate": 14, "building.court": 15, "building.koi": 16, "landmark.millennium": 17, "building.arcade": 18, "space.quayside": 19, "building.hall": 20, "landmark.riverwalk": 21, "building.riverside": 22, "building.ironclad": 23, "landmark.viaduct": 24, "landmark.lantern": 25};
let mapPosition;
const findSite=id=>maps.some(v=>v.points.some(p=>p.entry===id));
// Only the six uncropped overheads use registered coordinates. The
// perspective images and the independent architectural maps have no shared pins.
const plans=[{"key": "overview", "group": "world", "view": "City overview", "title": "From the Tyne northwards", "body": "Start at the bridges of The Falls. The railway cuts through Little Earth and Japantown, with the lakes and gardens of Halcyon beyond it.", "status": "Provisional city planning", "metres": 2090, "photo": "art.study-10", "pictures": ["art.study-04", "art.study-19", "art.study-65"], "points": [{"n": 73, "name": "Fern Lake", "path": "encyclopedia/district.halcyon/fern-lake", "picture": "art.study-65", "text": "Fern Lake and gardens", "action": "Read the district guide", "u": 0.41570478, "v": 0.16615906}, {"n": 32, "name": "Grand Bazaar", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-44", "text": "The Grand Bazaar at Manors", "action": "Read the district guide", "u": 0.32100622, "v": 0.53222427}, {"n": 31, "name": "Japantown Station", "path": "atlas/station-walk", "picture": "art.japan-01", "text": "Bridge hall", "action": "Open Station Walk", "u": 0.51793517, "v": 0.47493713}, {"n": 4, "name": "The Falls", "path": "atlas/building.twin-towers", "picture": "art.twin-towers", "text": "The Falls Towers", "action": "Detailed waterfront", "u": 0.32173708, "v": 0.77927632}, {"n": 26, "name": "Floating Village inn", "path": "encyclopedia/district.japantown/floating-village", "picture": "art.atlas-village", "text": "Floating Village", "action": "Read the district guide", "u": 0.59831172, "v": 0.32835}, {"n": 82, "name": "The Stacks", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-26", "text": "The Stacks and eastern approaches", "action": "Read the district guide", "u": 0.74536005, "v": 0.46540673}, {"n": 79, "name": "Baltic", "path": "atlas/building.ironclad", "picture": "art.operations-mill", "text": "The mill, tower and river", "action": "Detailed waterfront", "u": 0.51116244, "v": 0.78207076}, {"n": 53, "name": "Station crossroads", "path": "atlas/station-walk", "picture": "art.study-36", "text": "The six crossings from the west", "action": "Open Station Walk", "u": 0.554711, "v": 0.47321374}, {"n": 68, "name": "Wretham pond", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-72", "text": "Wretham pond", "action": "Read the district guide", "u": 0.44739545, "v": 0.32618392}, {"n": 75, "name": "Helix", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-64", "text": "Helix and the gardens", "action": "Read the district guide", "u": 0.3429622, "v": 0.20401871}, {"n": 35, "name": "Byker Bridge", "path": "encyclopedia/landmark.japantown-crossings/ouseburn", "picture": "art.study-25", "text": "Byker and the split valley levels", "action": "Read the article", "u": 0.68497177, "v": 0.43891725}, {"n": 28, "name": "Lantern Market", "path": "encyclopedia/district.japantown/lantern-market", "picture": "art.study-20", "text": "Lantern Market and the residential court", "action": "Read the district guide", "u": 0.49746842, "v": 0.54239415}, {"n": 61, "name": "Manors platform", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-51", "text": "Station bridge", "action": "Read the district guide", "u": 0.34810215, "v": 0.57118567}, {"n": 62, "name": "Jubilee homes", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-53", "text": "Jubilee garden", "action": "Read the district guide", "u": 0.42911483, "v": 0.6077193}, {"n": 63, "name": "Velvet approach", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-55", "text": "Velvet Quarter entrance", "action": "Read the district guide", "u": 0.43483445, "v": 0.56746462}, {"n": 64, "name": "All Saints", "path": "encyclopedia/district.falls/croft", "picture": "art.study-83", "text": "The viaduct and eastern infill", "action": "Read the district guide", "u": 0.2883756, "v": 0.7338152}, {"n": 65, "name": "Croft Stairs", "path": "encyclopedia/district.falls/croft", "picture": "art.study-85", "text": "Croft pedestrian approach", "action": "Read the district guide", "u": 0.30725287, "v": 0.67757047}, {"n": 66, "name": "Ash", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-69", "text": "Ash and Alder", "action": "Read the district guide", "u": 0.4413945, "v": 0.27775088}, {"n": 67, "name": "Alder", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-69", "text": "Ash and Alder", "action": "Read the district guide", "u": 0.44473206, "v": 0.26656784}, {"n": 69, "name": "Wretham west", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-73", "text": "Water Court from above", "action": "Read the district guide", "u": 0.43565957, "v": 0.32876491}, {"n": 70, "name": "Coppice passage", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-71", "text": "Coppice passage", "action": "Read the district guide", "u": 0.4463012, "v": 0.30585117}, {"n": 71, "name": "University clinic", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-60", "text": "City campus crescent", "action": "Read the district guide", "u": 0.34575766, "v": 0.4390652}, {"n": 72, "name": "Flight hall", "path": "encyclopedia/district.halcyon/fern-lake", "picture": "art.study-68", "text": "Flight hall apron", "action": "Read the district guide", "u": 0.41981172, "v": 0.09773392}, {"n": 74, "name": "Teaching hospital", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-61", "text": "Sheltered hospital entrance", "action": "Read the district guide", "u": 0.36170383, "v": 0.28351199}, {"n": 76, "name": "Canopy", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-76", "text": "Helix and Canopy", "action": "Read the district guide", "u": 0.33082392, "v": 0.16933713}, {"n": 77, "name": "Harrison lab", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-63", "text": "Harrison Place botanical laboratory", "action": "Read the district guide", "u": 0.37957249, "v": 0.15993889}, {"n": 78, "name": "New Bridge roundabout", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-75", "text": "New Bridge Street and the A167", "action": "Read the district guide", "u": 0.30403038, "v": 0.46317105}, {"n": 80, "name": "Millennium Bridge", "path": "atlas/landmark.millennium", "picture": "art.two-crossings", "text": "Two crossings", "action": "Detailed waterfront", "u": 0.46457799, "v": 0.7635117}, {"n": 81, "name": "Watergate", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.66019928, "v": 0.4089383}, {"n": 83, "name": "Metro frontage", "path": "encyclopedia/building.japantown-station/metro", "picture": "art.study-27", "text": "Station and Metro cutting", "action": "Read the article", "u": 0.59221794, "v": 0.44502515}, {"n": 84, "name": "T Tower", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.51882344, "v": 0.58523655}, {"n": 85, "name": "Rounded tower", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.58572177, "v": 0.62941345}, {"n": 86, "name": "Manors car park", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-57", "text": "Swan House and the layered approaches", "action": "Read the district guide", "u": 0.28463206, "v": 0.62793129}, {"n": 87, "name": "Swan House", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-57", "text": "Swan House and the layered approaches", "action": "Read the district guide", "u": 0.24066938, "v": 0.65084357}, {"n": 88, "name": "The Sage", "path": "atlas/building.hall", "picture": "art.study-04", "text": "High view of the three districts", "action": "Detailed waterfront", "u": 0.43029474, "v": 0.88752018}, {"n": 89, "name": "Tyne Bridge", "path": "atlas/landmark.tyne", "picture": "art.tyne-arch", "text": "Stone and steel", "action": "Detailed waterfront", "u": 0.32222249, "v": 0.8427652}]}, {"key": "station-walk", "group": "japan", "view": "Station Walk", "title": "Along the covered street", "body": "The bridge hall is on the left. Six crossings meet to the east, with a second shopping walk above the street.", "status": "Provisional city planning", "metres": 240, "photo": "art.study-30", "pictures": ["art.study-31", "art.study-37", "art.study-38"], "points": [{"n": 31, "name": "Japantown Station", "path": "journal/journal.station-walk", "picture": "art.japan-01", "text": "Bridge hall", "action": "Walk the station street", "u": 0.26035208, "v": 0.51428333}, {"n": 53, "name": "Station crossroads", "path": "journal/journal.station-walk", "picture": "art.study-36", "text": "The six crossings from the west", "action": "Walk the station street", "u": 0.58060833, "v": 0.49463667}, {"n": 95, "name": "East gallery", "path": "journal/journal.station-walk", "picture": "art.study-38", "text": "The public gallery above the crossing", "action": "Walk the station street", "u": 0.66558333, "v": 0.39953333}, {"n": 90, "name": "Station Walk stair", "path": "journal/journal.station-walk", "picture": "art.study-38", "text": "The public gallery above the crossing", "action": "Walk the station street", "u": 0.56189792, "v": 0.50447333}, {"n": 91, "name": "New Bridge Street span", "path": "journal/journal.station-walk", "picture": "art.study-39", "text": "The junction between the upper buildings", "action": "Walk the station street", "u": 0.74254583, "v": 0.42577}, {"n": 92, "name": "Eastern stair", "path": "journal/journal.station-walk", "picture": "art.study-40", "text": "The upper walk back towards the station", "action": "Walk the station street", "u": 0.77359792, "v": 0.55597}, {"n": 93, "name": "Lookout", "path": "journal/journal.station-walk", "picture": "art.study-35", "text": "Station Walk from above the road", "action": "Walk the station street", "u": 0.58592917, "v": 0.47601333}, {"n": 94, "name": "Western gallery", "path": "journal/journal.station-walk", "picture": "art.study-34", "text": "Shopfronts on the way to the crossing", "action": "Walk the station street", "u": 0.54322917, "v": 0.48842333}, {"n": 83, "name": "Metro frontage", "path": "encyclopedia/building.japantown-station/metro", "picture": "art.study-27", "text": "Station and Metro cutting", "action": "Read the article", "u": 0.90723125, "v": 0.17328667}]}, {"key": "japantown", "group": "japan", "view": "Whole district", "title": "Japantown", "body": "Follow the waterfront inland to Lantern Market, then look north for the moorings below the terraces.", "status": "Provisional city planning", "metres": 1440, "photo": "art.study-17", "pictures": ["art.study-19", "art.atlas-terraces", "art.atlas-village"], "points": [{"n": 28, "name": "Lantern Market", "path": "encyclopedia/district.japantown/lantern-market", "picture": "art.study-20", "text": "Lantern Market and the residential court", "action": "Read the district guide", "u": 0.32757569, "v": 0.66210469}, {"n": 31, "name": "Japantown Station", "path": "atlas/station-walk", "picture": "art.japan-01", "text": "Bridge hall", "action": "Open Station Walk", "u": 0.3572809, "v": 0.57198633}, {"n": 26, "name": "Floating Village inn", "path": "encyclopedia/district.japantown/floating-village", "picture": "art.atlas-village", "text": "Floating Village", "action": "Read the district guide", "u": 0.47393854, "v": 0.37615508}, {"n": 35, "name": "Byker Bridge", "path": "encyclopedia/landmark.japantown-crossings/ouseburn", "picture": "art.study-25", "text": "Byker and the split valley levels", "action": "Read the article", "u": 0.59971597, "v": 0.52386602}, {"n": 82, "name": "The Stacks", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-26", "text": "The Stacks and eastern approaches", "action": "Read the district guide", "u": 0.68736285, "v": 0.5592543}, {"n": 53, "name": "Station crossroads", "path": "atlas/station-walk", "picture": "art.study-36", "text": "The six crossings from the west", "action": "Open Station Walk", "u": 0.41065694, "v": 0.56968398}, {"n": 32, "name": "Grand Bazaar", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-44", "text": "The Grand Bazaar at Manors", "action": "Read the district guide", "u": 0.07146042, "v": 0.64851836}, {"n": 61, "name": "Manors platform", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-51", "text": "Station bridge", "action": "Read the district guide", "u": 0.11078715, "v": 0.70056836}, {"n": 62, "name": "Jubilee homes", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-53", "text": "Jubilee garden", "action": "Read the district guide", "u": 0.22836806, "v": 0.749375}, {"n": 63, "name": "Velvet approach", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-55", "text": "Velvet Quarter entrance", "action": "Read the district guide", "u": 0.23666944, "v": 0.69559727}, {"n": 64, "name": "All Saints", "path": "encyclopedia/district.falls/croft", "picture": "art.study-83", "text": "The viaduct and eastern infill", "action": "Read the district guide", "u": 0.02410069, "v": 0.91783125}, {"n": 65, "name": "Croft Stairs", "path": "encyclopedia/district.falls/croft", "picture": "art.study-85", "text": "Croft pedestrian approach", "action": "Read the district guide", "u": 0.05149896, "v": 0.8426918}, {"n": 66, "name": "Ash", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-69", "text": "Ash and Alder", "action": "Read the district guide", "u": 0.24619062, "v": 0.30855781}, {"n": 67, "name": "Alder", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-69", "text": "Ash and Alder", "action": "Read the district guide", "u": 0.25103472, "v": 0.29361797}, {"n": 68, "name": "Wretham pond", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-72", "text": "Wretham pond", "action": "Read the district guide", "u": 0.25490035, "v": 0.37326133}, {"n": 69, "name": "Wretham west", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-73", "text": "Water Court from above", "action": "Read the district guide", "u": 0.23786701, "v": 0.37670938}, {"n": 70, "name": "Coppice passage", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-71", "text": "Coppice passage", "action": "Read the district guide", "u": 0.25331215, "v": 0.34609805}, {"n": 71, "name": "University clinic", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-60", "text": "City campus crescent", "action": "Read the district guide", "u": 0.10738438, "v": 0.52406367}, {"n": 72, "name": "Flight hall", "path": "encyclopedia/district.halcyon/fern-lake", "picture": "art.study-68", "text": "Flight hall apron", "action": "Read the district guide", "u": 0.21486563, "v": 0.06806641}, {"n": 73, "name": "Fern Lake", "path": "encyclopedia/district.halcyon/fern-lake", "picture": "art.study-65", "text": "Fern Lake and gardens", "action": "Read the district guide", "u": 0.20890486, "v": 0.15947813}, {"n": 74, "name": "Teaching hospital", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-61", "text": "Sheltered hospital entrance", "action": "Read the district guide", "u": 0.13052847, "v": 0.3162543}, {"n": 75, "name": "Helix", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-64", "text": "Helix and the gardens", "action": "Read the district guide", "u": 0.10332708, "v": 0.21005625}, {"n": 76, "name": "Canopy", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-76", "text": "Helix and Canopy", "action": "Read the district guide", "u": 0.08570972, "v": 0.16372383}, {"n": 77, "name": "Harrison lab", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-63", "text": "Harrison Place botanical laboratory", "action": "Read the district guide", "u": 0.15646285, "v": 0.15116836}, {"n": 78, "name": "New Bridge roundabout", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-75", "text": "New Bridge Street and the A167", "action": "Read the district guide", "u": 0.04682187, "v": 0.55626758}, {"n": 4, "name": "The Falls", "path": "atlas/building.twin-towers", "picture": "art.twin-towers", "text": "The Falls Towers", "action": "Detailed waterfront", "u": 0.07252118, "v": 0.97856445}, {"n": 79, "name": "Baltic", "path": "atlas/building.ironclad", "picture": "art.operations-mill", "text": "The mill, tower and river", "action": "Detailed waterfront", "u": 0.34745104, "v": 0.98229766}, {"n": 80, "name": "Millennium Bridge", "path": "atlas/landmark.millennium", "picture": "art.two-crossings", "text": "Two crossings", "action": "Detailed waterfront", "u": 0.27983889, "v": 0.95750391}, {"n": 81, "name": "Watergate", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.56376146, "v": 0.48381602}, {"n": 83, "name": "Metro frontage", "path": "encyclopedia/building.japantown-station/metro", "picture": "art.study-27", "text": "Station and Metro cutting", "action": "Read the article", "u": 0.4650941, "v": 0.53202578}, {"n": 84, "name": "T Tower", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.35857014, "v": 0.71933945}, {"n": 85, "name": "Rounded tower", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.45566563, "v": 0.77835703}, {"n": 86, "name": "Manors car park", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-57", "text": "Swan House and the layered approaches", "action": "Read the district guide", "u": 0.01866736, "v": 0.77637695}]}, {"key": "rail", "group": "japan", "view": "Rail cutting", "title": "Through the cutting", "body": "The bridge hall spans the tracks. Farther east the railway and Metro cross the valley on separate decks.", "status": "Provisional city planning", "metres": 512, "photo": "art.study-18", "pictures": ["art.study-27", "art.study-23", "art.study-25"], "points": [{"n": 31, "name": "Japantown Station", "path": "atlas/station-walk", "picture": "art.japan-01", "text": "Bridge hall", "action": "Open Station Walk", "u": 0.22946191, "v": 0.59771701}, {"n": 35, "name": "Byker Bridge", "path": "encyclopedia/landmark.japantown-crossings/ouseburn", "picture": "art.study-25", "text": "Byker and the split valley levels", "action": "Read the article", "u": 0.91131055, "v": 0.38384896}, {"n": 53, "name": "Station crossroads", "path": "atlas/station-walk", "picture": "art.study-36", "text": "The six crossings from the west", "action": "Open Station Walk", "u": 0.37958203, "v": 0.58748438}, {"n": 81, "name": "Watergate", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.81018848, "v": 0.20584896}, {"n": 28, "name": "Lantern Market", "path": "encyclopedia/district.japantown/lantern-market", "picture": "art.study-20", "text": "Lantern Market and the residential court", "action": "Read the district guide", "u": 0.14591602, "v": 0.99824306}, {"n": 83, "name": "Metro frontage", "path": "encyclopedia/building.japantown-station/metro", "picture": "art.study-27", "text": "Station and Metro cutting", "action": "Read the article", "u": 0.53268652, "v": 0.42011458}]}, {"key": "station", "group": "japan", "view": "Hall & platforms", "title": "The bridge hall", "body": "Follow the tracks from New Bridge Street to the platforms, then look for the public passage across the cutting. The unfinished Metro deck lies to the north-east.", "status": "Earlier station blockout", "metres": 237, "points": [{"n": 31, "name": "Japantown Station", "picture": "art.japan-01", "text": "The hall bridges the railway and carries a public passage between neighbourhoods.", "path": "encyclopedia/building.japantown-station", "action": "Explore the station", "u": 0.5104831, "v": 0.5310736}, {"n": 52, "name": "A · New Bridge Street", "picture": "art.japan-10", "text": "The road crosses the cutting just west of the hall.", "path": "encyclopedia/landmark.japantown-crossings/new-bridge-street", "action": "Explore the crossings", "u": 0.1751055, "v": 0.8244118}, {"n": 39, "name": "Metro deck end", "picture": "art.japan-09", "text": "The deck ends beside the main line. An interchange remains unconfirmed.", "path": "encyclopedia/building.japantown-station/metro", "action": "Explore the station", "u": 0.8420485, "v": 0.3162063}, {"n": 43, "name": "Public passage", "picture": "art.japan-03", "text": "A six-metre-wide walkway crosses the tracks outside the ticket gates.", "path": "encyclopedia/building.japantown-station/forecourt", "action": "Explore the station", "u": 0.464097, "v": 0.5735827}, {"n": 44, "name": "Platform 1", "picture": "art.japan-04", "text": "One of two planned 125-metre platforms beneath the hall.", "path": "encyclopedia/building.japantown-station/platforms", "action": "Explore the station", "u": 0.3857173, "v": 0.5950567}, {"n": 45, "name": "Platform 2", "picture": "art.japan-05", "text": "The second platform faces the first across the tracks. Boarding gaps are under review.", "path": "encyclopedia/building.japantown-station/platforms", "action": "Explore the station", "u": 0.406962, "v": 0.6697553}], "photo": "art.japan-06", "pictures": ["art.japan-01", "art.japan-05", "art.japan-08"]}, {"key": "little-earth", "group": "earth", "view": "Manors", "title": "Little Earth", "body": "The market roof fills the space between road and rail. Follow the tracks towards Jubilee.", "status": "Provisional city planning", "metres": 740, "photo": "art.study-43", "pictures": ["art.study-44", "art.study-48", "art.study-51"], "points": [{"n": 32, "name": "Grand Bazaar", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-44", "text": "The Grand Bazaar at Manors", "action": "Read the district guide", "u": 0.46338243, "v": 0.34442981}, {"n": 62, "name": "Jubilee homes", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-53", "text": "Jubilee garden", "action": "Read the district guide", "u": 0.76871622, "v": 0.59269231}, {"n": 87, "name": "Swan House", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-57", "text": "Swan House and the layered approaches", "action": "Read the district guide", "u": 0.23648514, "v": 0.73450481}, {"n": 63, "name": "Velvet approach", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-55", "text": "Velvet Quarter entrance", "action": "Read the district guide", "u": 0.78487027, "v": 0.46031635}, {"n": 61, "name": "Manors platform", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-51", "text": "Station bridge", "action": "Read the district guide", "u": 0.53991014, "v": 0.47255288}, {"n": 65, "name": "Croft Stairs", "path": "encyclopedia/district.falls/croft", "picture": "art.study-85", "text": "Croft pedestrian approach", "action": "Read the district guide", "u": 0.42453851, "v": 0.82239519}, {"n": 71, "name": "University clinic", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-60", "text": "City campus crescent", "action": "Read the district guide", "u": 0.53328851, "v": 0.03807981}, {"n": 78, "name": "New Bridge roundabout", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-75", "text": "New Bridge Street and the A167", "action": "Read the district guide", "u": 0.41543716, "v": 0.11735096}, {"n": 28, "name": "Lantern Market", "path": "encyclopedia/district.japantown/lantern-market", "picture": "art.study-20", "text": "Lantern Market and the residential court", "action": "Read the district guide", "u": 0.96176892, "v": 0.37787308}, {"n": 86, "name": "Manors car park", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-57", "text": "Swan House and the layered approaches", "action": "Read the district guide", "u": 0.36065, "v": 0.65915865}]}, {"key": "neighbours", "group": "earth", "view": "Three districts", "title": "Across the railway", "body": "Little Earth sits between the university gardens and the high streets of Japantown.", "status": "Provisional city planning", "metres": 1410, "photo": "art.study-16", "pictures": ["art.study-57", "art.study-20", "art.study-60"], "points": [{"n": 32, "name": "Grand Bazaar", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-44", "text": "The Grand Bazaar at Manors", "action": "Read the district guide", "u": 0.3460305, "v": 0.36259952}, {"n": 31, "name": "Japantown Station", "path": "atlas/station-walk", "picture": "art.japan-01", "text": "Bridge hall", "action": "Open Station Walk", "u": 0.63793227, "v": 0.26840625}, {"n": 4, "name": "The Falls", "path": "atlas/building.twin-towers", "picture": "art.twin-towers", "text": "The Falls Towers", "action": "Detailed waterfront", "u": 0.34711383, "v": 0.7688101}, {"n": 26, "name": "Floating Village inn", "path": "encyclopedia/district.japantown/floating-village", "picture": "art.atlas-village", "text": "Floating Village", "action": "Read the district guide", "u": 0.75707199, "v": 0.02738317}, {"n": 82, "name": "The Stacks", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-26", "text": "The Stacks and eastern approaches", "action": "Read the district guide", "u": 0.97503723, "v": 0.25273606}, {"n": 79, "name": "Baltic", "path": "atlas/building.ironclad", "picture": "art.operations-mill", "text": "The mill, tower and river", "action": "Detailed waterfront", "u": 0.62789326, "v": 0.77340481}, {"n": 53, "name": "Station crossroads", "path": "atlas/station-walk", "picture": "art.study-36", "text": "The six crossings from the west", "action": "Open Station Walk", "u": 0.69244397, "v": 0.2655726}, {"n": 68, "name": "Wretham pond", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-72", "text": "Wretham pond", "action": "Read the district guide", "u": 0.5333734, "v": 0.02382163}, {"n": 35, "name": "Byker Bridge", "path": "encyclopedia/landmark.japantown-crossings/ouseburn", "picture": "art.study-25", "text": "Byker and the split valley levels", "action": "Read the article", "u": 0.88552553, "v": 0.20918125}, {"n": 28, "name": "Lantern Market", "path": "encyclopedia/district.japantown/lantern-market", "picture": "art.study-20", "text": "Lantern Market and the residential court", "action": "Read the district guide", "u": 0.60759504, "v": 0.37932115}, {"n": 61, "name": "Manors platform", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-51", "text": "Station bridge", "action": "Read the district guide", "u": 0.38619397, "v": 0.42666106}, {"n": 62, "name": "Jubilee homes", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-53", "text": "Jubilee garden", "action": "Read the district guide", "u": 0.5062766, "v": 0.48673077}, {"n": 63, "name": "Velvet approach", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-55", "text": "Velvet Quarter entrance", "action": "Read the district guide", "u": 0.51475461, "v": 0.42054279}, {"n": 64, "name": "All Saints", "path": "encyclopedia/district.falls/croft", "picture": "art.study-83", "text": "The viaduct and eastern infill", "action": "Read the district guide", "u": 0.29766312, "v": 0.69406154}, {"n": 65, "name": "Croft Stairs", "path": "encyclopedia/district.falls/croft", "picture": "art.study-85", "text": "Croft pedestrian approach", "action": "Read the district guide", "u": 0.32564433, "v": 0.60158221}, {"n": 69, "name": "Wretham west", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-73", "text": "Water Court from above", "action": "Read the district guide", "u": 0.51597766, "v": 0.02806538}, {"n": 71, "name": "University clinic", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-60", "text": "City campus crescent", "action": "Read the district guide", "u": 0.38271879, "v": 0.20942452}, {"n": 78, "name": "New Bridge roundabout", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-75", "text": "New Bridge Street and the A167", "action": "Read the district guide", "u": 0.32086773, "v": 0.2490601}, {"n": 80, "name": "Millennium Bridge", "path": "atlas/landmark.millennium", "picture": "art.two-crossings", "text": "Two crossings", "action": "Detailed waterfront", "u": 0.55884255, "v": 0.74288942}, {"n": 81, "name": "Watergate", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.84880603, "v": 0.15988894}, {"n": 83, "name": "Metro frontage", "path": "encyclopedia/building.japantown-station/metro", "picture": "art.study-27", "text": "Station and Metro cutting", "action": "Read the article", "u": 0.74803936, "v": 0.21922404}, {"n": 84, "name": "T Tower", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.63924894, "v": 0.44976394}, {"n": 85, "name": "Rounded tower", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.73841028, "v": 0.52240096}, {"n": 86, "name": "Manors car park", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-57", "text": "Swan House and the layered approaches", "action": "Read the district guide", "u": 0.29211418, "v": 0.51996394}, {"n": 87, "name": "Swan House", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-57", "text": "Swan House and the layered approaches", "action": "Read the district guide", "u": 0.22694965, "v": 0.55763702}, {"n": 88, "name": "The Sage", "path": "atlas/building.hall", "picture": "art.study-04", "text": "High view of the three districts", "action": "Detailed waterfront", "u": 0.50802553, "v": 0.94678798}, {"n": 89, "name": "Tyne Bridge", "path": "atlas/landmark.tyne", "picture": "art.tyne-arch", "text": "Stone and steel", "action": "Detailed waterfront", "u": 0.34783333, "v": 0.87320048}]}, {"key": "halcyon", "group": "north", "view": "Campus and gardens", "title": "Halcyon district", "body": "Start at Fern Lake and look south towards Wretham. The district takes shape around the old university.", "status": "Provisional city planning", "metres": 818, "photo": "art.study-59", "pictures": ["art.study-60", "art.study-65", "art.study-72"], "points": [{"n": 73, "name": "Fern Lake", "path": "encyclopedia/district.halcyon/fern-lake", "picture": "art.study-65", "text": "Fern Lake and gardens", "action": "Read the district guide", "u": 0.55968582, "v": 0.28660888}, {"n": 68, "name": "Wretham pond", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-72", "text": "Wretham pond", "action": "Read the district guide", "u": 0.64065587, "v": 0.57587156}, {"n": 75, "name": "Helix", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-64", "text": "Helix and the gardens", "action": "Read the district guide", "u": 0.37382763, "v": 0.3550444}, {"n": 72, "name": "Flight hall", "path": "encyclopedia/district.halcyon/fern-lake", "picture": "art.study-68", "text": "Flight hall apron", "action": "Read the district guide", "u": 0.5701791, "v": 0.16292283}, {"n": 74, "name": "Teaching hospital", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-61", "text": "Sheltered hospital entrance", "action": "Read the district guide", "u": 0.42171271, "v": 0.49873732}, {"n": 53, "name": "Station crossroads", "path": "atlas/station-walk", "picture": "art.study-36", "text": "The six crossings from the west", "action": "Open Station Walk", "u": 0.91484841, "v": 0.84164429}, {"n": 32, "name": "Grand Bazaar", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-44", "text": "The Grand Bazaar at Manors", "action": "Read the district guide", "u": 0.31772983, "v": 0.94831237}, {"n": 66, "name": "Ash", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-69", "text": "Ash and Alder", "action": "Read the district guide", "u": 0.62532335, "v": 0.48832347}, {"n": 67, "name": "Alder", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-69", "text": "Ash and Alder", "action": "Read the district guide", "u": 0.63385086, "v": 0.46810888}, {"n": 69, "name": "Wretham west", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-73", "text": "Water Court from above", "action": "Read the district guide", "u": 0.61067054, "v": 0.580537}, {"n": 70, "name": "Coppice passage", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-71", "text": "Coppice passage", "action": "Read the district guide", "u": 0.63786002, "v": 0.53911786}, {"n": 71, "name": "University clinic", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-60", "text": "City campus crescent", "action": "Read the district guide", "u": 0.38097005, "v": 0.77991702}, {"n": 76, "name": "Canopy", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-76", "text": "Helix and Canopy", "action": "Read the district guide", "u": 0.34281418, "v": 0.29235359}, {"n": 77, "name": "Harrison lab", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-63", "text": "Harrison Place botanical laboratory", "action": "Read the district guide", "u": 0.46736736, "v": 0.27536522}, {"n": 78, "name": "New Bridge roundabout", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-75", "text": "New Bridge Street and the A167", "action": "Read the district guide", "u": 0.27435636, "v": 0.82349101}, {"n": 28, "name": "Lantern Market", "path": "encyclopedia/district.japantown/lantern-market", "picture": "art.study-20", "text": "Lantern Market and the residential court", "action": "Read the district guide", "u": 0.76859291, "v": 0.96669556}, {"n": 31, "name": "Japantown Station", "path": "atlas/station-walk", "picture": "art.japan-01", "text": "Bridge hall", "action": "Open Station Walk", "u": 0.8208857, "v": 0.84475951}]}, {"key": "terrain", "group": "world", "view": "Foundations", "title": "The shape of the land", "body": "The bend of the Tyne and the steep banks of the Ouseburn set the gradients for streets and bridges. Terrain at the edges is unfinished.", "status": "Provisional city planning", "metres": 5700, "photo": "art.study-11", "pictures": ["art.study-83", "art.study-23"], "points": [{"n": 73, "name": "Fern Lake", "path": "encyclopedia/district.halcyon/fern-lake", "picture": "art.study-65", "text": "Fern Lake and gardens", "action": "Read the district guide", "u": 0.44488123, "v": 0.28917702}, {"n": 32, "name": "Grand Bazaar", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-44", "text": "The Grand Bazaar at Manors", "action": "Read the district guide", "u": 0.41015842, "v": 0.42236245}, {"n": 31, "name": "Japantown Station", "path": "atlas/station-walk", "picture": "art.japan-01", "text": "Bridge hall", "action": "Open Station Walk", "u": 0.4823657, "v": 0.40151968}, {"n": 4, "name": "The Falls", "path": "atlas/building.twin-towers", "picture": "art.twin-towers", "text": "The Falls Towers", "action": "Detailed waterfront", "u": 0.4104264, "v": 0.51224734}, {"n": 26, "name": "Floating Village inn", "path": "encyclopedia/district.japantown/floating-village", "picture": "art.atlas-village", "text": "Floating Village", "action": "Read the district guide", "u": 0.51183711, "v": 0.34818691}, {"n": 82, "name": "The Stacks", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-26", "text": "The Stacks and eastern approaches", "action": "Read the district guide", "u": 0.56575482, "v": 0.39805223}, {"n": 79, "name": "Baltic", "path": "atlas/building.ironclad", "picture": "art.operations-mill", "text": "The mill, tower and river", "action": "Detailed waterfront", "u": 0.47988237, "v": 0.51326404}, {"n": 53, "name": "Station crossroads", "path": "atlas/station-walk", "picture": "art.study-36", "text": "The six crossings from the west", "action": "Open Station Walk", "u": 0.49585018, "v": 0.40089266}, {"n": 68, "name": "Wretham pond", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-72", "text": "Wretham pond", "action": "Read the district guide", "u": 0.45650114, "v": 0.34739883}, {"n": 75, "name": "Helix", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-64", "text": "Helix and the gardens", "action": "Read the district guide", "u": 0.41820895, "v": 0.30295149}, {"n": 35, "name": "Byker Bridge", "path": "encyclopedia/landmark.japantown-crossings/ouseburn", "picture": "art.study-25", "text": "Byker and the split valley levels", "action": "Read the article", "u": 0.54361246, "v": 0.38841457}, {"n": 28, "name": "Lantern Market", "path": "encyclopedia/district.japantown/lantern-market", "picture": "art.study-20", "text": "Lantern Market and the residential court", "action": "Read the district guide", "u": 0.47486123, "v": 0.42606255}, {"n": 61, "name": "Manors platform", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-51", "text": "Station bridge", "action": "Read the district guide", "u": 0.4200936, "v": 0.43653777}, {"n": 62, "name": "Jubilee homes", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-53", "text": "Jubilee garden", "action": "Read the district guide", "u": 0.44979825, "v": 0.44982979}, {"n": 63, "name": "Velvet approach", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-55", "text": "Velvet Quarter entrance", "action": "Read the district guide", "u": 0.45189544, "v": 0.43518394}, {"n": 64, "name": "All Saints", "path": "encyclopedia/district.falls/croft", "picture": "art.study-83", "text": "The viaduct and eastern infill", "action": "Read the district guide", "u": 0.39819386, "v": 0.49570723}, {"n": 65, "name": "Croft Stairs", "path": "encyclopedia/district.falls/croft", "picture": "art.study-85", "text": "Croft pedestrian approach", "action": "Read the district guide", "u": 0.40511553, "v": 0.47524372}, {"n": 66, "name": "Ash", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-69", "text": "Ash and Alder", "action": "Read the district guide", "u": 0.45430079, "v": 0.32977745}, {"n": 67, "name": "Alder", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-69", "text": "Ash and Alder", "action": "Read the district guide", "u": 0.45552456, "v": 0.32570872}, {"n": 69, "name": "Wretham west", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-73", "text": "Water Court from above", "action": "Read the district guide", "u": 0.45219798, "v": 0.34833787}, {"n": 70, "name": "Coppice passage", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-71", "text": "Coppice passage", "action": "Read the district guide", "u": 0.45609991, "v": 0.34000117}, {"n": 71, "name": "University clinic", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-60", "text": "City campus crescent", "action": "Read the district guide", "u": 0.41923395, "v": 0.3884684}, {"n": 72, "name": "Flight hall", "path": "encyclopedia/district.halcyon/fern-lake", "picture": "art.study-68", "text": "Flight hall apron", "action": "Read the district guide", "u": 0.44638711, "v": 0.26428191}, {"n": 74, "name": "Teaching hospital", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-61", "text": "Sheltered hospital entrance", "action": "Read the district guide", "u": 0.42508088, "v": 0.33187351}, {"n": 76, "name": "Canopy", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-76", "text": "Helix and Canopy", "action": "Read the district guide", "u": 0.41375825, "v": 0.2903333}, {"n": 77, "name": "Harrison lab", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-63", "text": "Harrison Place botanical laboratory", "action": "Read the district guide", "u": 0.43163272, "v": 0.28691394}, {"n": 78, "name": "New Bridge roundabout", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-75", "text": "New Bridge Street and the A167", "action": "Read the district guide", "u": 0.40393395, "v": 0.39723883}, {"n": 80, "name": "Millennium Bridge", "path": "atlas/landmark.millennium", "picture": "art.two-crossings", "text": "Two crossings", "action": "Detailed waterfront", "u": 0.4628014, "v": 0.5065117}, {"n": 81, "name": "Watergate", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.53452921, "v": 0.37750734}, {"n": 83, "name": "Metro frontage", "path": "encyclopedia/building.japantown-station/metro", "picture": "art.study-27", "text": "Station and Metro cutting", "action": "Read the article", "u": 0.50960272, "v": 0.39063681}, {"n": 84, "name": "T Tower", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.4826914, "v": 0.44164989}, {"n": 85, "name": "Rounded tower", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.50722079, "v": 0.45772277}, {"n": 86, "name": "Manors car park", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-57", "text": "Swan House and the layered approaches", "action": "Read the district guide", "u": 0.39682123, "v": 0.45718351}, {"n": 87, "name": "Swan House", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-57", "text": "Swan House and the layered approaches", "action": "Read the district guide", "u": 0.38070158, "v": 0.46551968}, {"n": 88, "name": "The Sage", "path": "atlas/building.hall", "picture": "art.study-04", "text": "High view of the three districts", "action": "Detailed waterfront", "u": 0.45023088, "v": 0.55162968}, {"n": 89, "name": "Tyne Bridge", "path": "atlas/landmark.tyne", "picture": "art.tyne-arch", "text": "Stone and steel", "action": "Detailed waterfront", "u": 0.41060439, "v": 0.53534649}]}, {"key": "region", "group": "world", "view": "Both banks", "title": "Newcastle and Gateshead", "body": "Look across the river from the simplified towers on the south bank to the railway at Manors.", "status": "Provisional city planning", "metres": 3300, "photo": "art.study-12", "pictures": ["art.study-02", "art.study-44"], "points": [{"n": 73, "name": "Fern Lake", "path": "encyclopedia/district.halcyon/fern-lake", "picture": "art.study-65", "text": "Fern Lake and gardens", "action": "Read the district guide", "u": 0.53509788, "v": 0.18405867}, {"n": 32, "name": "Grand Bazaar", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-44", "text": "The Grand Bazaar at Manors", "action": "Read the district guide", "u": 0.47512212, "v": 0.46226822}, {"n": 31, "name": "Japantown Station", "path": "atlas/station-walk", "picture": "art.japan-01", "text": "Bridge hall", "action": "Open Station Walk", "u": 0.59984379, "v": 0.41873}, {"n": 4, "name": "The Falls", "path": "atlas/building.twin-towers", "picture": "art.twin-towers", "text": "The Falls Towers", "action": "Detailed waterfront", "u": 0.475585, "v": 0.65002778}, {"n": 26, "name": "Floating Village inn", "path": "encyclopedia/district.japantown/floating-village", "picture": "art.atlas-village", "text": "Floating Village", "action": "Read the district guide", "u": 0.65074894, "v": 0.30732378}, {"n": 82, "name": "The Stacks", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-26", "text": "The Stacks and eastern approaches", "action": "Read the district guide", "u": 0.74387955, "v": 0.41148689}, {"n": 79, "name": "Baltic", "path": "atlas/building.ironclad", "picture": "art.operations-mill", "text": "The mill, tower and river", "action": "Detailed waterfront", "u": 0.59555439, "v": 0.65215156}, {"n": 53, "name": "Station crossroads", "path": "atlas/station-walk", "picture": "art.study-36", "text": "The six crossings from the west", "action": "Open Station Walk", "u": 0.62313515, "v": 0.41742022}, {"n": 68, "name": "Wretham pond", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-72", "text": "Wretham pond", "action": "Read the district guide", "u": 0.55516864, "v": 0.30567756}, {"n": 75, "name": "Helix", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-64", "text": "Helix and the gardens", "action": "Read the district guide", "u": 0.48902758, "v": 0.212832}, {"n": 35, "name": "Byker Bridge", "path": "encyclopedia/landmark.japantown-crossings/ouseburn", "picture": "art.study-25", "text": "Byker and the split valley levels", "action": "Read the article", "u": 0.70563364, "v": 0.39135489}, {"n": 28, "name": "Lantern Market", "path": "encyclopedia/district.japantown/lantern-market", "picture": "art.study-20", "text": "Lantern Market and the residential court", "action": "Read the district guide", "u": 0.58688152, "v": 0.46999733}, {"n": 61, "name": "Manors platform", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-51", "text": "Station bridge", "action": "Read the district guide", "u": 0.49228288, "v": 0.49187889}, {"n": 62, "name": "Jubilee homes", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-53", "text": "Jubilee garden", "action": "Read the district guide", "u": 0.54359091, "v": 0.51964444}, {"n": 63, "name": "Velvet approach", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-55", "text": "Velvet Quarter entrance", "action": "Read the district guide", "u": 0.54721333, "v": 0.48905089}, {"n": 64, "name": "All Saints", "path": "encyclopedia/district.falls/croft", "picture": "art.study-83", "text": "The viaduct and eastern infill", "action": "Read the district guide", "u": 0.45445606, "v": 0.61547733}, {"n": 65, "name": "Croft Stairs", "path": "encyclopedia/district.falls/croft", "picture": "art.study-85", "text": "Croft pedestrian approach", "action": "Read the district guide", "u": 0.46641167, "v": 0.57273133}, {"n": 66, "name": "Ash", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-69", "text": "Ash and Alder", "action": "Read the district guide", "u": 0.55136803, "v": 0.26886844}, {"n": 67, "name": "Alder", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-69", "text": "Ash and Alder", "action": "Read the district guide", "u": 0.55348182, "v": 0.26036933}, {"n": 69, "name": "Wretham west", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-73", "text": "Water Court from above", "action": "Read the district guide", "u": 0.54773591, "v": 0.30763911}, {"n": 70, "name": "Coppice passage", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-71", "text": "Coppice passage", "action": "Read the district guide", "u": 0.55447561, "v": 0.29022467}, {"n": 71, "name": "University clinic", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-60", "text": "City campus crescent", "action": "Read the district guide", "u": 0.49079803, "v": 0.39146733}, {"n": 72, "name": "Flight hall", "path": "encyclopedia/district.halcyon/fern-lake", "picture": "art.study-68", "text": "Flight hall apron", "action": "Read the district guide", "u": 0.53769894, "v": 0.13205556}, {"n": 74, "name": "Teaching hospital", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-61", "text": "Sheltered hospital entrance", "action": "Read the district guide", "u": 0.50089727, "v": 0.27324689}, {"n": 76, "name": "Canopy", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-76", "text": "Helix and Canopy", "action": "Read the district guide", "u": 0.48134, "v": 0.186474}, {"n": 77, "name": "Harrison lab", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-63", "text": "Harrison Place botanical laboratory", "action": "Read the district guide", "u": 0.51221409, "v": 0.17933133}, {"n": 78, "name": "New Bridge roundabout", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-75", "text": "New Bridge Street and the A167", "action": "Read the district guide", "u": 0.46437076, "v": 0.40978778}, {"n": 80, "name": "Millennium Bridge", "path": "atlas/landmark.millennium", "picture": "art.two-crossings", "text": "Two crossings", "action": "Detailed waterfront", "u": 0.56605091, "v": 0.63804667}, {"n": 81, "name": "Watergate", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.68994439, "v": 0.36857089}, {"n": 83, "name": "Metro frontage", "path": "encyclopedia/building.japantown-station/metro", "picture": "art.study-27", "text": "Station and Metro cutting", "action": "Read the article", "u": 0.64688955, "v": 0.39599689}, {"n": 84, "name": "T Tower", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.60040636, "v": 0.50255756}, {"n": 85, "name": "Rounded tower", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.6427753, "v": 0.536132}, {"n": 86, "name": "Manors car park", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-57", "text": "Swan House and the layered approaches", "action": "Read the district guide", "u": 0.45208515, "v": 0.53500556}, {"n": 87, "name": "Swan House", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-57", "text": "Swan House and the layered approaches", "action": "Read the district guide", "u": 0.42424212, "v": 0.55241889}, {"n": 88, "name": "The Sage", "path": "atlas/building.hall", "picture": "art.study-04", "text": "High view of the three districts", "action": "Detailed waterfront", "u": 0.54433818, "v": 0.73229311}, {"n": 89, "name": "Tyne Bridge", "path": "atlas/landmark.tyne", "picture": "art.tyne-arch", "text": "Stone and steel", "action": "Detailed waterfront", "u": 0.47589242, "v": 0.69827933}]}, {"key": "north", "group": "world", "view": "Northern approach", "title": "Beyond the campus", "body": "Look for the chain of open water beyond the commercial blocks. The roads at the edge of this study are incomplete.", "status": "Provisional city planning", "metres": 2190, "photo": "art.study-13", "pictures": ["art.study-73", "art.study-07"], "points": [{"n": 73, "name": "Fern Lake", "path": "encyclopedia/district.halcyon/fern-lake", "picture": "art.study-65", "text": "Fern Lake and gardens", "action": "Read the district guide", "u": 0.39717945, "v": 0.19583704}, {"n": 32, "name": "Grand Bazaar", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-44", "text": "The Grand Bazaar at Manors", "action": "Read the district guide", "u": 0.30680502, "v": 0.52703889}, {"n": 31, "name": "Japantown Station", "path": "atlas/station-walk", "picture": "art.japan-01", "text": "Bridge hall", "action": "Open Station Walk", "u": 0.49474178, "v": 0.47520767}, {"n": 4, "name": "The Falls", "path": "atlas/building.twin-towers", "picture": "art.twin-towers", "text": "The Falls Towers", "action": "Detailed waterfront", "u": 0.30750251, "v": 0.75056217}, {"n": 26, "name": "Floating Village inn", "path": "encyclopedia/district.japantown/floating-village", "picture": "art.atlas-village", "text": "Floating Village", "action": "Read the district guide", "u": 0.57144817, "v": 0.34258122}, {"n": 82, "name": "The Stacks", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-26", "text": "The Stacks and eastern approaches", "action": "Read the district guide", "u": 0.71178196, "v": 0.46658492}, {"n": 79, "name": "Baltic", "path": "atlas/building.ironclad", "picture": "art.operations-mill", "text": "The mill, tower and river", "action": "Detailed waterfront", "u": 0.48827831, "v": 0.75309048}, {"n": 53, "name": "Station crossroads", "path": "atlas/station-walk", "picture": "art.study-36", "text": "The six crossings from the west", "action": "Open Station Walk", "u": 0.52983836, "v": 0.47364841}, {"n": 68, "name": "Wretham pond", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-72", "text": "Wretham pond", "action": "Read the district guide", "u": 0.42742306, "v": 0.34062143}, {"n": 75, "name": "Helix", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-64", "text": "Helix and the gardens", "action": "Read the district guide", "u": 0.32775845, "v": 0.23009101}, {"n": 35, "name": "Byker Bridge", "path": "encyclopedia/landmark.japantown-crossings/ouseburn", "picture": "art.study-25", "text": "Byker and the split valley levels", "action": "Read the article", "u": 0.65415114, "v": 0.44261825}, {"n": 28, "name": "Lantern Market", "path": "encyclopedia/district.japantown/lantern-market", "picture": "art.study-20", "text": "Lantern Market and the residential court", "action": "Read the district guide", "u": 0.47520959, "v": 0.53624021}, {"n": 61, "name": "Manors platform", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-51", "text": "Station bridge", "action": "Read the district guide", "u": 0.3326637, "v": 0.56228968}, {"n": 62, "name": "Jubilee homes", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-53", "text": "Jubilee garden", "action": "Read the district guide", "u": 0.40997717, "v": 0.59534392}, {"n": 63, "name": "Velvet approach", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-55", "text": "Velvet Quarter entrance", "action": "Read the district guide", "u": 0.41543562, "v": 0.55892302}, {"n": 64, "name": "All Saints", "path": "encyclopedia/district.falls/croft", "picture": "art.study-83", "text": "The viaduct and eastern infill", "action": "Read the district guide", "u": 0.27566438, "v": 0.70943069}, {"n": 65, "name": "Croft Stairs", "path": "encyclopedia/district.falls/croft", "picture": "art.study-85", "text": "Croft pedestrian approach", "action": "Read the district guide", "u": 0.29367968, "v": 0.65854259}, {"n": 66, "name": "Ash", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-69", "text": "Ash and Alder", "action": "Read the district guide", "u": 0.42169612, "v": 0.29680106}, {"n": 67, "name": "Alder", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-69", "text": "Ash and Alder", "action": "Read the district guide", "u": 0.42488128, "v": 0.28668307}, {"n": 69, "name": "Wretham west", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-73", "text": "Water Court from above", "action": "Read the district guide", "u": 0.41622306, "v": 0.34295661}, {"n": 70, "name": "Coppice passage", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-71", "text": "Coppice passage", "action": "Read the district guide", "u": 0.42637877, "v": 0.32222513}, {"n": 71, "name": "University clinic", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-60", "text": "City campus crescent", "action": "Read the district guide", "u": 0.33042626, "v": 0.44275212}, {"n": 72, "name": "Flight hall", "path": "encyclopedia/district.halcyon/fern-lake", "picture": "art.study-68", "text": "Flight hall apron", "action": "Read the district guide", "u": 0.40109886, "v": 0.13392857}, {"n": 74, "name": "Teaching hospital", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-61", "text": "Sheltered hospital entrance", "action": "Read the district guide", "u": 0.34564429, "v": 0.30201349}, {"n": 76, "name": "Canopy", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-76", "text": "Helix and Canopy", "action": "Read the district guide", "u": 0.31617443, "v": 0.19871243}, {"n": 77, "name": "Harrison lab", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-63", "text": "Harrison Place botanical laboratory", "action": "Read the district guide", "u": 0.36269703, "v": 0.19020926}, {"n": 78, "name": "New Bridge roundabout", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-75", "text": "New Bridge Street and the A167", "action": "Read the district guide", "u": 0.29060434, "v": 0.46456217}, {"n": 80, "name": "Millennium Bridge", "path": "atlas/landmark.millennium", "picture": "art.two-crossings", "text": "Two crossings", "action": "Detailed waterfront", "u": 0.443821, "v": 0.73629894}, {"n": 81, "name": "Watergate", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.63050982, "v": 0.41549444}, {"n": 83, "name": "Metro frontage", "path": "encyclopedia/building.japantown-station/metro", "picture": "art.study-27", "text": "Station and Metro cutting", "action": "Read the article", "u": 0.56563265, "v": 0.44814444}, {"n": 84, "name": "T Tower", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.4955895, "v": 0.57500238}, {"n": 85, "name": "Rounded tower", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.55943311, "v": 0.61497196}, {"n": 86, "name": "Manors car park", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-57", "text": "Swan House and the layered approaches", "action": "Read the district guide", "u": 0.27209178, "v": 0.61363095}, {"n": 87, "name": "Swan House", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-57", "text": "Swan House and the layered approaches", "action": "Read the district guide", "u": 0.23013653, "v": 0.63436111}, {"n": 88, "name": "The Sage", "path": "atlas/building.hall", "picture": "art.study-04", "text": "High view of the three districts", "action": "Detailed waterfront", "u": 0.4111032, "v": 0.84849709}, {"n": 89, "name": "Tyne Bridge", "path": "atlas/landmark.tyne", "picture": "art.tyne-arch", "text": "Stone and steel", "action": "Detailed waterfront", "u": 0.30796575, "v": 0.8080045}]}, {"key": "earlier-frame", "group": "world", "view": "Earlier framing", "title": "The city in the earlier frame", "body": "This December study uses the same camera as the earlier city plan. Compare the two in the journal.", "status": "Provisional city planning", "metres": 2160, "photo": "art.study-14", "pictures": ["art.atlas-city-centre", "art.study-04"], "points": [{"n": 73, "name": "Fern Lake", "path": "encyclopedia/district.halcyon/fern-lake", "picture": "art.study-65", "text": "Fern Lake and gardens", "action": "Read the district guide", "u": 0.37445509, "v": 0.09699506}, {"n": 32, "name": "Grand Bazaar", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-44", "text": "The Grand Bazaar at Manors", "action": "Read the district guide", "u": 0.28282546, "v": 0.48339722}, {"n": 31, "name": "Japantown Station", "path": "atlas/station-walk", "picture": "art.japan-01", "text": "Bridge hall", "action": "Open Station Walk", "u": 0.47337245, "v": 0.42292747}, {"n": 4, "name": "The Falls", "path": "atlas/building.twin-towers", "picture": "art.twin-towers", "text": "The Falls Towers", "action": "Detailed waterfront", "u": 0.28353264, "v": 0.74417438}, {"n": 26, "name": "Floating Village inn", "path": "encyclopedia/district.japantown/floating-village", "picture": "art.atlas-village", "text": "Floating Village", "action": "Read the district guide", "u": 0.55114421, "v": 0.2681966}, {"n": 82, "name": "The Stacks", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-26", "text": "The Stacks and eastern approaches", "action": "Read the district guide", "u": 0.69342708, "v": 0.41286759}, {"n": 79, "name": "Baltic", "path": "atlas/building.ironclad", "picture": "art.operations-mill", "text": "The mill, tower and river", "action": "Detailed waterfront", "u": 0.46681921, "v": 0.74712407}, {"n": 53, "name": "Station crossroads", "path": "atlas/station-walk", "picture": "art.study-36", "text": "The six crossings from the west", "action": "Open Station Walk", "u": 0.50895648, "v": 0.42110833}, {"n": 68, "name": "Wretham pond", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-72", "text": "Wretham pond", "action": "Read the district guide", "u": 0.40511875, "v": 0.26591019}, {"n": 75, "name": "Helix", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-64", "text": "Helix and the gardens", "action": "Read the district guide", "u": 0.30406991, "v": 0.13695802}, {"n": 35, "name": "Byker Bridge", "path": "encyclopedia/landmark.japantown-crossings/ouseburn", "picture": "art.study-25", "text": "Byker and the split valley levels", "action": "Read the article", "u": 0.63499583, "v": 0.38490648}, {"n": 28, "name": "Lantern Market", "path": "encyclopedia/district.japantown/lantern-market", "picture": "art.study-20", "text": "Lantern Market and the residential court", "action": "Read the district guide", "u": 0.45356898, "v": 0.4941321}, {"n": 61, "name": "Manors platform", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-51", "text": "Station bridge", "action": "Read the district guide", "u": 0.30904329, "v": 0.52452315}, {"n": 62, "name": "Jubilee homes", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-53", "text": "Jubilee garden", "action": "Read the district guide", "u": 0.38743056, "v": 0.56308642}, {"n": 63, "name": "Velvet approach", "path": "encyclopedia/district.little-earth/jubilee", "picture": "art.study-55", "text": "Velvet Quarter entrance", "action": "Read the district guide", "u": 0.39296481, "v": 0.52059537}, {"n": 64, "name": "All Saints", "path": "encyclopedia/district.falls/croft", "picture": "art.study-83", "text": "The viaduct and eastern infill", "action": "Read the district guide", "u": 0.25125231, "v": 0.69618765}, {"n": 65, "name": "Croft Stairs", "path": "encyclopedia/district.falls/croft", "picture": "art.study-85", "text": "Croft pedestrian approach", "action": "Read the district guide", "u": 0.26951782, "v": 0.63681821}, {"n": 66, "name": "Ash", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-69", "text": "Ash and Alder", "action": "Read the district guide", "u": 0.39931227, "v": 0.21478642}, {"n": 67, "name": "Alder", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-69", "text": "Ash and Alder", "action": "Read the district guide", "u": 0.40254167, "v": 0.2029821}, {"n": 69, "name": "Wretham west", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-73", "text": "Water Court from above", "action": "Read the district guide", "u": 0.39376319, "v": 0.26863457}, {"n": 70, "name": "Coppice passage", "path": "encyclopedia/district.halcyon/wretham", "picture": "art.study-71", "text": "Coppice passage", "action": "Read the district guide", "u": 0.40405995, "v": 0.24444784}, {"n": 71, "name": "University clinic", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-60", "text": "City campus crescent", "action": "Read the district guide", "u": 0.30677477, "v": 0.38506265}, {"n": 72, "name": "Flight hall", "path": "encyclopedia/district.halcyon/fern-lake", "picture": "art.study-68", "text": "Flight hall apron", "action": "Read the district guide", "u": 0.37842894, "v": 0.02476852}, {"n": 74, "name": "Teaching hospital", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-61", "text": "Sheltered hospital entrance", "action": "Read the district guide", "u": 0.32220417, "v": 0.22086759}, {"n": 76, "name": "Canopy", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-76", "text": "Helix and Canopy", "action": "Read the district guide", "u": 0.292325, "v": 0.10034969}, {"n": 77, "name": "Harrison lab", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-63", "text": "Harrison Place botanical laboratory", "action": "Read the district guide", "u": 0.33949375, "v": 0.09042932}, {"n": 78, "name": "New Bridge roundabout", "path": "encyclopedia/district.halcyon/campus", "picture": "art.study-75", "text": "New Bridge Street and the A167", "action": "Read the district guide", "u": 0.26639977, "v": 0.41050772}, {"n": 80, "name": "Millennium Bridge", "path": "atlas/landmark.millennium", "picture": "art.two-crossings", "text": "Two crossings", "action": "Detailed waterfront", "u": 0.42174444, "v": 0.72753395}, {"n": 81, "name": "Watergate", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.61102616, "v": 0.35326204}, {"n": 83, "name": "Metro frontage", "path": "encyclopedia/building.japantown-station/metro", "picture": "art.study-27", "text": "Station and Metro cutting", "action": "Read the article", "u": 0.54524792, "v": 0.3913537}, {"n": 84, "name": "T Tower", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.47423194, "v": 0.53935463}, {"n": 85, "name": "Rounded tower", "path": "encyclopedia/district.japantown/station-quarter", "picture": "art.study-19", "text": "Waterfront towers and arcade", "action": "Read the district guide", "u": 0.53896227, "v": 0.5859858}, {"n": 86, "name": "Manors car park", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-57", "text": "Swan House and the layered approaches", "action": "Read the district guide", "u": 0.24763009, "v": 0.5844213}, {"n": 87, "name": "Swan House", "path": "encyclopedia/district.little-earth/grand-bazaar", "picture": "art.study-57", "text": "Swan House and the layered approaches", "action": "Read the district guide", "u": 0.20509213, "v": 0.60860648}, {"n": 88, "name": "The Sage", "path": "atlas/building.hall", "picture": "art.study-04", "text": "High view of the three districts", "action": "Detailed waterfront", "u": 0.38857222, "v": 0.85843179}, {"n": 89, "name": "Tyne Bridge", "path": "atlas/landmark.tyne", "picture": "art.tyne-arch", "text": "Stone and steel", "action": "Detailed waterfront", "u": 0.28400231, "v": 0.81119043}]}];
const atlasLevels=[
 ['City','overview',['overview','region','terrain','north','earlier-frame']],
 ['The Falls','building.twin-towers',[]],
 ['Japantown','japantown',['japantown','rail','station','station-walk','streets']],
 ['Little Earth','little-earth',['little-earth','neighbours']],['Halcyon','halcyon',['halcyon']]
];
function atlasNav(key){
 return `<div class="level-links" role="navigation" aria-label="Atlas districts">${atlasLevels.map(([name,path,keys])=>`<a href="#atlas/${path}" ${(keys.length?keys.includes(key):key==='falls')?'aria-current="page"':''}>${name}</a>`).join('')}</div>`;
}
const creditLine=()=>`<details class="geo-credit"><summary>Geographical credits · Open Government Licence v3.0</summary>${$('.mapping')?.querySelector('p')?.outerHTML||''}</details>`;
const walkStory='journal/journal.station-walk',lightStory='journal/journal.city-light';
const districtRoutes={'district.japantown':'japantown','district.halcyon':'halcyon','district.little-earth':'little-earth','district.falls':'building.twin-towers'};
const mappingLink='<a href="#mapping" class="mapping-jump">Mapping credits</a>';
let planPosition;
function planningPage(plan){
 const m=heroArt(plan.photo),pics=plan.pictures.map(heroArt),street=plan.key==='station-walk';
 galleryList=distinct([m,...pics,...plan.points.map(p=>heroArt(p.picture))]);
 const district={north:'district.halcyon',earth:'district.little-earth',japan:'district.japantown'}[plan.group];
 const links=plans.filter(p=>p.group===plan.group).map(p=>`<a href="#atlas/${p.key}" ${p===plan?'aria-current="page"':''}>${p.view}</a>`).join('');
 return `<article class="shell page chart plan-page">
 ${sectionHead('World atlas',street?'<a class="return-city" href="#atlas/overview">← Back to city</a>':link('atlas/city.emberfall','All 14 districts'))}
 ${atlasNav(plan.key)}
 <div class="plan-tabs">${links}${plan.group==='world'?'<a href="#atlas/station-walk">Station Walk ↗</a>':link('atlas/overview','City overview')}</div>
 <div class="map-grid"><div class="plan-panel">
 <div class="map-mat"><div class="map-window plan-window" tabindex="0" role="region" aria-label="Planning map. Use arrows to pan, plus and minus to zoom and Home to fit.">
 <div class="plan-layer"><img width="${window.EmberfallUI.dimensions[m.slug][0]}" height="${window.EmberfallUI.dimensions[m.slug][1]}" src="${file(m,true)}" alt="${esc(m.alt)}" fetchpriority="high"></div></div></div>
 <div class="map-notes"><button id="labels" aria-pressed="true">Labels on</button>
 <span class="note">N ↑ · ${plan.metres.toLocaleString('en-GB')} m across</span>
 <div class="scale"><button id="less" aria-label="Zoom out">−</button><output id="scale">100%</output><button id="detail" aria-label="Zoom in">+</button><button id="fit">Fit</button></div>
 <button class="round" data-show="${m.id}" aria-label="Expand clean overhead">${icon('expand')}</button></div>
 <div id="plan-current"></div>
 <p class="note">${plan.status} · December 2026. Grid north is up. Markers locate features in the model. Entrances, routes and boundaries may change. Zoom for detail. ${mappingLink}</p></div>
 <aside class="plan-reader">${eyebrow(plan.status)}<h1>${esc(plan.title)}</h1><p>${esc(plan.body)}</p>
 <a class="cta" href="#${street?walkStory:plan.group==='world'||plan.group==='japan'?'atlas/station-walk':articlePath(district)}">${street?'Follow the street':plan.group==='world'||plan.group==='japan'?'Explore Station Walk':'Read the district guide'} ↗</a>
 <label for="plan-choice">Find a place</label><select id="plan-choice">${plan.points.map(p=>`<option value="${p.n}">${esc(p.name)}</option>`).join('')}</select>
 <div id="plan-detail" aria-live="polite"></div></aside></div>
 <details class="all-places" id="all-places"><summary>All places in this view · ${plan.points.length}</summary><div class="plan-key">${plan.points.map(p=>`<button data-place="${p.n}">${esc(p.name)}</button>`).join('')}</div></details>
 <div class="reader-links">${district?link(articlePath(district),placeName(district)):link(lightStory,'The city in a different light')}${link(walkStory,'From the station to the crossroads')}${link('atlas/building.twin-towers','Detailed waterfront')}${link('encyclopedia/building.japantown-station','Station guide')}${link('encyclopedia/landmark.japantown-crossings','Crossings A–D')}</div>
 <div class="section-head"><h2>From another angle</h2></div><div class="plan-views">${pics.map(p=>`<figure><button data-show="${p.id}">${picture(p,true)}</button><figcaption>${esc(p.title)} · ${esc(p.source)} · ${mappingLink}</figcaption></figure>`).join('')}</div>
 <div class="reader-links">${link('atlas/walk','Developer Edition · Walking tests')}${link('atlas/streets','Lantern Market · Architecture')}${link('encyclopedia/district.little-earth/grand-bazaar','Grand Bazaar at Manors')}</div>
 ${creditLine()}</article>`;
}
function bindPlan(plan,saved){
 const layer=$('.plan-layer'),box=layer.parentElement,choice=$('#plan-choice'),image=layer.querySelector('img'),photo=heroArt(plan.photo);
 const street=plan.key==='station-walk',ratio=+image.getAttribute('width')/+image.getAttribute('height');
 let active=saved?.n||plan.points[0].n,labels=saved?.labels??true;
 const markers=plan.points.map(p=>{
  const b=document.createElement('button'),tag=document.createElement('span');
  b.type='button';b.className='pin';b.setAttribute('aria-label',p.name);b.title=p.name;b.dataset.planPin=p.n;
  tag.textContent=p.name;b.append(tag);b.style.left=p.u*100+'%';b.style.top=p.v*100+'%';
  b.onclick=()=>select(p.n,false);layer.append(b);return {b,p,tag};
 });
 const controls=mapControls(layer,arrange);
 function arrange(){
  const w=layer.clientWidth,h=layer.clientHeight,used=[],scale=controls.value();
  const limit=scale<1.25?(street?2:w<480?4:7):scale<2?13:Infinity;
  const priority=m=>m.p.n===active?-1:0;
  for(const {b,p,tag} of [...markers].sort((a,b)=>priority(a)-priority(b))){
   b.setAttribute('aria-pressed',String(p.n===active));
   b.hidden=!labels||used.length>=limit;
   if(b.hidden)continue;
   const x=p.u*w,y=p.v*h,tw=tag.offsetWidth,th=tag.offsetHeight;
   const up=[-tw/2,-th-14],down=[-tw/2,14],east=[10,-th/2],west=[-tw-10,-th/2];
   const offsets=street&&p.n===31?[up,west,down]:street&&p.n===53?[down,east,up]:x>w/2?[east,down,up,west]:[west,up,down,east];
   let placed=false;
   for(let [dx,dy] of offsets){
    dx=Math.min(w-x-tw-2,Math.max(2-x,dx));
    if(y+dy<1||y+dy+th>h-1||(dy===-th/2&&dx<10&&dx+tw>-10))continue;
    const l=Math.min(x-9,x+dx),r=Math.max(x+9,x+dx+tw),t=Math.min(y-9,y+dy),bottom=Math.max(y+9,y+dy+th);
    if(used.some(q=>l<q.r+3&&r>q.l-3&&t<q.bottom+3&&bottom>q.t-3))continue;
    tag.style.left='calc(50% + '+dx+'px)';tag.style.top='calc(50% + '+dy+'px)';
    used.push({l,r,t,bottom});placed=true;break;
   }
   b.hidden=!placed;
  }
  $('#labels').textContent=labels?'Labels on':'Labels off';$('#labels').setAttribute('aria-pressed',String(labels));
  if((w*devicePixelRatio>900||scale>1)&&!image.dataset.full){image.dataset.full='1';image.src=file(photo)}
 }
 function select(n,centre){
  const p=plan.points.find(t=>t.n===n)||plan.points[0];active=p.n;choice.value=String(active);
  const shot=heroArt(p.picture);
  $('#plan-current').innerHTML=`<strong>${esc(p.name)}</strong> ${link(p.path,p.action)}`;
  $('#plan-detail').innerHTML=`<h2>${esc(p.name)}</h2><button data-show="${shot.id}">${picture(shot,true)}</button><p>${esc(p.text)}</p>${link(p.path,p.action)}`;
  for(const b of document.querySelectorAll('[data-place]'))b.setAttribute('aria-pressed',String(+b.dataset.place===active));
  arrange();
  if(centre)box.scrollTo(p.u*layer.clientWidth-box.clientWidth/2,p.v*layer.clientHeight-box.clientHeight/2);
 }
 $('#labels').onclick=()=>{labels=!labels;arrange()};
 choice.onchange=()=>select(+choice.value,true);
 for(const b of document.querySelectorAll('[data-place]'))b.onclick=()=>{select(+b.dataset.place,true);$('.map-grid').scrollIntoView({block:'start'})};
 $('#detail').onclick=()=>controls.zoom(controls.value()*1.45);
 $('#less').onclick=()=>controls.zoom(controls.value()/1.45);
 $('#fit').onclick=()=>{controls.zoom(1);box.scrollTo(0,0)};
 planPosition=()=>({n:active,labels,x:box.scrollLeft,y:box.scrollTop,scale:controls.value(),u:(box.scrollLeft+box.clientWidth/2)/layer.clientWidth,v:(box.scrollTop+box.clientHeight/2)/layer.clientHeight});
 function fit(state){
  const w=Math.min(box.parentElement.clientWidth,Math.max(230,innerHeight*.68)*ratio);
  box.style.width=w+'px';box.style.height=w/ratio+'px';
  controls.zoom(state?.scale||1);
  if(state)box.scrollTo(state.u*layer.clientWidth-box.clientWidth/2,state.v*layer.clientHeight-box.clientHeight/2);
 }
 fit(saved);select(active,false);
 mapObserver=new ResizeObserver(()=>fit(planPosition()));mapObserver.observe(box.parentElement);
 const onResize=()=>fit(planPosition());
 window.addEventListener('resize',onResize);
 const observer=mapObserver,stop=observer.disconnect.bind(observer);
 observer.disconnect=()=>{window.removeEventListener('resize',onResize);stop()};
}


const atlasStudies=[
 {key:'streets',title:'Beneath the galleries',label:'Lantern Market · Exterior study',photo:'art.market-street',
  text:'The sweep of the housing is easiest to follow from above. Down here, a tea counter and a line of lanterns mark the way through the market. This is a separate architectural study.',
  links:[['encyclopedia/district.japantown/lantern-market','Explore the market'],['atlas/japantown','See the blockout']]},
 {key:'walk',title:'On the bridge approach',label:'Developer Edition · In development',photo:'art.twin-towers-ingame',
  text:'The development build shows the towers from the road. Walking tests cover parts of the waterfront. Planned areas and architectural studies do not establish where a player can go.',
  links:[['atlas/building.twin-towers','Find marker 04'],['encyclopedia/mechanic.exploration','Exploring the city']]}
];
function studyAtlas(study){
 galleryList=atlasStudies.map(t=>heroArt(t.photo));
 const m=heroArt(study.photo);
 return `<article class="page shell chart">
 ${sectionHead('World atlas',link('atlas/building.twin-towers','Waterfront map'))}
 ${atlasNav(study.key)}<nav class="study-nav" aria-label="Atlas studies">${atlasStudies.map(t=>`<a href="#atlas/${t.key}" ${t===study?'aria-current="page"':''}>${esc(t.label)}</a>`).join('')}</nav>
 <div class="study-layout"><div>${plate(m)}</div><aside>${eyebrow(study.label)}<h1>${esc(study.title)}</h1><p>${esc(study.text)}</p>
 ${study.links.map(([path,name])=>link(path,name)).join('')}</aside></div>
 <div class="planning-note"><h2>Neighbourhoods in planning</h2><p>In Little Earth, the Grand Bazaar brings shopping streets together around a covered hall. The later city study shows the streets between the station, the river and Halcyon’s gardens.</p>
 <div class="reader-links">${link('encyclopedia/district.little-earth/grand-bazaar','Little Earth · Grand Bazaar')}${link('atlas/city.emberfall','Browse the city plan')}</div></div></article>`;
}


function atlas(id='overview'){
  const plan=plans.find(t=>t.key===id);
  if(plan)return planningPage(plan);
  const study=atlasStudies.find(t=>t.key===id);
  if(study)return studyAtlas(study);
  if(id!=='waterfront'&&!get(places,id))return missing();
  if(id!=='waterfront'&&!findSite(id))return directory(id);
  return `<div class="shell page chart">
    ${sectionHead('World atlas',link('encyclopedia','Encyclopedia'))}
    ${atlasNav("falls")}<div class="trail"><a href="#atlas/overview">Atlas overview</a>${icon('chevron')}<a href="#atlas/japantown">District blockout</a>${icon('chevron')}<a href="#atlas/walk">Developer Edition</a>${icon('chevron')}<a href="#atlas/city.emberfall">City plan</a>${icon('chevron')}<a href="#atlas/building.twin-towers">Waterfront model</a></div>
    <div class="quick-places"><span>District</span><a href="#atlas/district.falls">The Falls</a><a href="#atlas/japantown">Japantown</a><a href="#atlas/little-earth">Little Earth · plan</a><span>Find</span>${['building.twin-towers','building.hall','building.ironclad','building.river-gate','building.advertising'].map(i=>`<a href="#atlas/${i}">${esc(placeName(i).replace('Headquarters','HQ'))}</a>`).join('')}</div>
    <div class="map-grid"><div class="map-panel">
    <div class="tabs" aria-label="Views of the model">${maps.map((v,i)=>`<button data-frame="${i}">${esc(heroArt(v.media).title)}</button>`).join('')}</div>
    <div class="map-window" tabindex="0" role="region" aria-label="Waterfront map. Use arrows to pan, plus and minus to zoom, Home to fit."><div class="map-layer"></div></div>
    <div class="map-notes"><p class="note">Blender view · 14 December 2026. Waterfront model · Choose a district above or use the numbered list for overlapping markers. Geographic north is unverified.</p>
    <div class="scale"><button id="less" aria-label="Zoom out">−</button><output id="scale">100%</output><button id="detail" aria-label="Zoom in">+</button><button id="fit">Fit map</button></div><button class="round" id="zoom" aria-label="Expand map">${icon('expand')}</button></div></div>
    <section class="map-key"><label for="pin-choice">Find a landmark</label><select id="pin-choice"></select>
    <div id="pin-story" aria-live="polite"></div></section></div>
    <div class="map-directory">${sectionHead('Places in this view',link('atlas/city.emberfall','All 14 districts'))}
    <p class="note">Choose a place below to bring its marker to the front. Each landmark has one marker in this view.</p>
    <label class="field">${icon('search')}<input type="search" id="lookup" placeholder="Find a name, district or subject…" aria-label="Find a place in this view"></label>
    <div id="map-answers" class="reader-links"></div><div id="place-list"></div><p id="none-here" hidden>No matches here. Try another view or browse the <a href="#encyclopedia">encyclopedia</a>.</p></div></div>`;
}
function mapControls(layer,declutter){
 const box=layer.parentElement;let scale=1;
 function zoom(value,x=box.clientWidth/2,y=box.clientHeight/2){
   const u=(box.scrollLeft+x)/layer.offsetWidth,v=(box.scrollTop+y)/layer.offsetHeight;
   scale=Math.max(1,Math.min(6,value));
   layer.style.width=scale*100+'%';
   $('#scale').value=Math.round(scale*100)+'%';
   box.scrollLeft=u*layer.offsetWidth-x;
   box.scrollTop=v*layer.offsetHeight-y;
   declutter();
 }
 let drag=null,pinch=null;
 box.onpointerdown=e=>{
   if(e.pointerType==='touch'||e.target.closest('button')||e.button!==0)return;
   box.setPointerCapture(e.pointerId);drag=[e.clientX+box.scrollLeft,e.clientY+box.scrollTop];
 };
 box.onpointermove=e=>{if(drag){box.scrollLeft=drag[0]-e.clientX;box.scrollTop=drag[1]-e.clientY}};
 box.onlostpointercapture=()=>drag=null;
 box.ondragstart=()=>false;
 const distance=([a,b])=>Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
 box.addEventListener('touchstart',e=>{if(e.touches.length===2){e.preventDefault();pinch=scale/distance(e.touches)}},{passive:false});
 box.addEventListener('touchmove',e=>{
   if(e.touches.length!==2||!pinch)return;
   e.preventDefault();
   const [a,b]=e.touches,r=box.getBoundingClientRect();
   zoom(pinch*distance(e.touches),(a.clientX+b.clientX)/2-r.left,(a.clientY+b.clientY)/2-r.top);
 },{passive:false});
 box.ontouchend=()=>pinch=null;
 box.onkeydown=e=>{
   const keys={ArrowUp:[0,-60],ArrowDown:[0,60],ArrowLeft:[-60,0],ArrowRight:[60,0]};
   if(Object.hasOwn(keys,e.key))box.scrollBy(...keys[e.key]);
   else if(['+','='].includes(e.key))zoom(scale*1.4);
   else if(e.key==='-')zoom(scale/1.4);
   else if(e.key==='Home')zoom(1);
   else return;
   e.preventDefault();
 };
 return {zoom,value:()=>scale};
}
function bindAtlas(id){
 const layer=$('.map-layer'),select=$('#pin-choice'),currentFrame=()=>maps[active];
 let focus=id,active=0,frame,index=-1;
 const box=layer.parentElement;
 mapPosition=()=>({scale:controls.value(),x:box.scrollLeft,y:box.scrollTop,focus,frame:active,q:$('#lookup').value});
 const controls=mapControls(layer,declutter),zoom=controls.zoom;
 function declutter(){
   const win=layer.parentElement,used=[];
   const priorities=[focus,'landmark.viaduct','building.tea','building.hall','building.ironclad','building.advertising','building.twin-towers','building.mori','building.river-gate','building.court','building.koi'];
   const priority=(e,i)=>i===index?-2:priorities.includes(e)?priorities.indexOf(e):100;
   const ranked=[...layer.querySelectorAll('button')].sort((a,b)=>priority(frame.points[+a.dataset.pin].entry,+a.dataset.pin)-priority(frame.points[+b.dataset.pin].entry,+b.dataset.pin));
   for(const button of ranked){
     const i=+button.dataset.pin,pt=frame.points[i],x=layer.offsetWidth*pt.x/100,y=layer.offsetHeight*pt.y/100;
     const clashes=used.some(([a,b])=>Math.hypot(x-a,y-b)<(matchMedia("(pointer: coarse)").matches?44:29));
     button.hidden=clashes;
     if(!clashes)used.push([x,y]);
   }
 }
 function centre(){
   const win=box,marker=frame.points[index];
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
   ${eyebrow(districtName(focus))}<h1>${esc(e.title)}</h1><p>${readText(e.summary,e.id)}</p><small class="pin-state">Waterfront model · ${esc(f.status)}${groups.get(focus)?.pinLabel?' · '+esc(groups.get(focus).pinLabel):''}${galleryList.some(t=>t.kind==='screenshot')?' · In-game view available':''}</small>
   ${link('encyclopedia/'+focus,'Read the entry')}${thumbnails(focus,3)}
   ${f.districts.map(d=>link('atlas/'+d,'Explore '+placeName(d))).join('')}`;
   declutter();centre();
   if(location.hash!=='#atlas/'+focus){
      try { history.replaceState(history.state,'','#atlas/'+focus); }
      catch (error) { if(location.protocol!=='file:')throw error; }
    }
 }
 function draw(n){
   active=n;frame=currentFrame();
   const m=heroArt(frame.media);
   for(const b of document.querySelectorAll('[data-frame]'))b.setAttribute('aria-pressed',String(+b.dataset.frame===n));
   $('#zoom').dataset.show=m.id;layer.innerHTML=picture(m,false,true);
   select.replaceChildren();$('#place-list').replaceChildren();$('#map-answers').replaceChildren();
   frame.points.forEach((pt,i)=>{
     const e=get(places,pt.entry),label=number(pinNumbers[e.id])+' · '+e.title;
     select.add(new Option(label,i));
     const button=document.createElement('button');
     button.className='pin';button.textContent=number(pinNumbers[e.id]);
     button.title=label;button.setAttribute('aria-label',label);button.dataset.pin=String(i);
     button.style.left=pt.x+'%';button.style.top=pt.y+'%';
     button.onclick=()=>pick(i);
     layer.append(button);
     const card=document.createElement('button');
     card.className='anchor';card.dataset.pin=String(i);card.dataset.name=tidy(keywords(e));
     card.innerHTML=`${picture(shots(e.id)[e.id==='building.ironclad'?1:0],true)}<span><small>${number(pinNumbers[e.id])} · ${esc(districtName(e.id))}</small>${esc(e.title)}</span>`;
     card.onclick=()=>{pick(i);$('.map-grid').scrollIntoView({block:'start'});select.focus({preventScroll:true})};
     $('#place-list').append(card);
   });
   let first=frame.points.findIndex(p=>p.entry===focus);
   if(first===-1){
     const query=$('#lookup').value;
     const match=query&&findReading(query,new Set(frame.points.map(p=>p.entry)))[0];
     first=frame.points.findIndex(p=>p.entry===(match?.owner||'building.river-gate'));
   }
   pick(Math.max(first,0));
   $('#lookup').dispatchEvent(new Event("input"));
 }
 select.onchange=()=>pick(+select.value);
 $('#detail').onclick=()=>zoom(controls.value()*1.4);
 $('#less').onclick=()=>zoom(controls.value()/1.4);
 $('#fit').onclick=()=>{zoom(1);box.scrollTo(0,0)};
 box.restore=saved=>{
   focus=saved.focus;draw(+saved.frame);zoom(saved.scale);box.scrollTo(saved.x,saved.y);
 };
 $('#lookup').oninput=e=>{
    const q=searchKey(e.target.value);
    const matches=q?findReading(e.target.value,new Set(frame.points.map(p=>p.entry)))
     .filter(t=>t.path.startsWith('encyclopedia/')):[];
    const owners=new Set(matches.map(t=>t.owner));
    const cards=[...document.querySelectorAll('#place-list button')];
    const rank=b=>matches.findIndex(t=>t.owner===frame.points[+b.dataset.pin].entry);
    cards.sort((a,b)=>(rank(a)<0?999:rank(a))-(rank(b)<0?999:rank(b))||a.dataset.pin-b.dataset.pin);
    $('#place-list').replaceChildren(...cards);
    $('#map-answers').innerHTML=matches.filter(t=>t.path.split('/').length===3)
     .map(t=>link(t.path,number(pinNumbers[t.owner])+' · '+t.title+' · '+t.context)).join('');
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
const runtimeNote=()=>`<details class="dev-note"><summary>Developer Edition · Work in progress</summary><p>These screenshots document an early build. Higher visual quality is a goal for the game.</p></details>`;
const coupeArt=key=>heroArt('art.coupe-'+key);
const latestCoupe=comparisons.findIndex(pair=>pair.left==='art.coupe-front'&&pair.right==='art.coupe-eight-front');
const angles=['eight-front','eight-elevation','eight-cabin'];
const currentPair=c=>c.right.startsWith('art.coupe-eight-');
const historicPair=c=>c.left.startsWith('art.coupe-')&&!currentPair(c);
function pairOptions(filter,selected){
 return comparisons.map((c,i)=>filter(c)?`<option value="${i}" ${i===selected?'selected':''}>${esc(c.title.replace('Heritage Coupe · ','').replace('R07 driver’s view to R08 driver’s view','R07 to R08 · Driver’s view'))}</option>`:'').join('');
}
function vehiclePairs(){
 return `<div class="compare-title" id="section-compare" tabindex="-1"><label for="pair">Compare with R08</label>
 <select id="pair">${pairOptions(currentPair,latestCoupe)}</select></div>
 <div id="chosen-pair">${comparison(comparisons[latestCoupe],latestCoupe)}</div>`;
}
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
    <div class="vehicle-lead"><div>${eyebrow('Vehicle study  /  R08')}
    <h1>Heritage Coupe</h1><p>A low roof, wide arches and a pale celadon finish. Emberfall’s first detailed vehicle study takes its cues from the craft of a hand-built collector’s car.</p>
    <div class="vehicle-facts"><span>Right-hand drive</span><span>R08 · 15 December 2026</span></div></div>
    <div><div id="coach-angle">${plate(coupeArt('eight-front'))}</div>
    <div class="tabs">${angles.map((a,n)=>`<button data-angle="${a}" aria-pressed="${n===0}">${["Front","Head-on","Driver’s view"][n]}</button>`).join('')}</div></div></div>
    <div class="reader-links">${link('encyclopedia/'+coupeId+'/compare','Compare with R08')}${link('encyclopedia/'+coupeId+'/history','Development history')}${link('gallery/'+coupeId,'Vehicle gallery')}</div>
    <div class="prose"><h2>Following the curve</h2>
    <p>Look past the round headlamps to the three openings in the lower bumper. From there the wings flare out over deep-dished wheels. At the back, a narrow strip of red light runs below the low spoiler.</p>
    <p>R06 moved the front wheels outwards, reshaped the arches and smoothed the wings. The spoiler grew wider. R07 replaced the louvres on top of the bonnet with a recessed intake beneath a rolled lip. See how <a href="#encyclopedia/technology.transport" class="read-link">travel in Emberfall</a> is taking shape.</p></div>
    ${vehiclePairs()}
    <div class="vehicle-lead earlier" id="section-cabin" tabindex="-1"><div>${plate(coupeArt('cockpit'))}</div><section>${eyebrow('From the archive  /  R02')}<h2>Inside the earlier cabin</h2>
    <p>Five analogue-style instruments sit behind the wheel. Rose-tan upholstery, woven panels and physical switches give the right-hand-drive cabin a mechanical feel.</p>
    <p>Compare this earlier interior with the R08 driver’s view below.</p></section></div>
    <div id="section-history" tabindex="-1">${sectionHead('From components to coachwork')}</div>
    <p class="note">Earlier comparisons keep the original artwork and studio views together. The rear and side studies in the archive show R05.</p>
    <div class="history-pairs">${comparisons.map((c,i)=>historicPair(c)?`<details><summary>${esc(c.title)} · ${esc(c.leftLabel)} / ${esc(c.rightLabel)}</summary>${comparison(c,i)}</details>`:'').join('')}</div>
    <div class="cards">${timeline.map(([key,title,copy])=>`<button data-show="${coupeArt(key).id}" class="card"><div class="crop">${picture(coupeArt(key),true)}</div><div class="meta">${credit(coupeArt(key))}</div><h3>${title}</h3><p>${copy}</p></button>`).join('')}</div>
    <div class="vehicle-lead earlier"><div>${plate(coupeArt('eight-cabin'))}</div><section><h2>The view from the wheel · R08</h2>
    <p>In R06 the wheel tilted further back and the padded centre moved into the dish, away from the driver. R08 raised the whole assembly by 40 mm. The tilt and dish stayed the same.</p></section></div>
    <div class="prose">
    ${link('journal/journal.coupe','Shaping the Heritage Coupe')}${link('gallery/'+coupeId,'See all vehicle studies')}${link('encyclopedia/technology.transport','Getting around Emberfall')}</div>
 </article>`;
}
function bindCoachwork(){
 if(!$('#coach-angle'))return;
 galleryList=shots(coupeId);
 document.querySelectorAll('[data-angle]').forEach(button=>button.onclick=()=>{
   document.querySelectorAll('[data-angle]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
   $('#coach-angle').innerHTML=plate(coupeArt(button.dataset.angle));
 });
}

const updated=new Set(['district.little-earth','vehicle.heritage-coupe',"city.emberfall","building.commercial","building.frame","building.steps","landmark.tyne","landmark.high-level","landmark.swing","landmark.millennium","space.landing","building.tea","building.market","landmark.gate","building.court","building.koi","space.quayside","building.hall","building.arcade","history.concord","district.japantown","corporation.vireon","building.sakura","building.mori","space.mori-lounge","space.mori-gallery","landmark.mori-screens","building.river-gate","street.bridge-quarter","space.turning","building.ironclad","building.baltic","building.advertising","space.junction","landmark.viaduct","landmark.island","poi.hover-train","poi.heritage-train","business.coffee","space.orchard","landmark.lantern","space.terraces","landmark.riverwalk","building.riverside","space.reception","district.chinatown","district.vireon","district.halcyon","district.northern-heights","district.parkside","district.sidings","district.lowside","district.industrial","district.core-line","corporation.ironclad","culture.police","corporation.halcyon","corporation.core-line","technology.printing","economy.income","economy.charters","economy.standing","technology.murmuration","character.companions","narrative.premise","mechanic.exploration"]);
const facts=id=>currentFacts.get(id)||details[id];
const shots=id=>facts(id).images.map(heroArt);
const placeName=id=>get(entries,id).title;
const districts=entries.filter(e=>e.kind==='district').sort((a,b)=>a.title.localeCompare(b.title,'en-GB'));
const districtName=id=>facts(id).districts.map(placeName).join(' · ');
const placeIds=['corporation.kensei','building.twin-towers','history.concord','corporation.core-line','building.ironclad','district.japantown','corporation.vireon','corporation.ironclad','corporation.halcyon','corporation.meridian','vehicle.heritage-coupe','economy.income','building.hall'];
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
 'corporation.kensei':['family','workplaces','opinion'],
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
 'economy.income':'UBI|basic income|universal income|income|allowance|benefits|money|jobs|job|find work|wages|no job|out of work|lost my job|unemployed|unemployment|no work|cant find work|cannot find work|cant find a job|cost of living|budget|rent|work|housing costs',
 'economy.charters':'charter|charter holder|rich|wealth|social class|commercial privileges|class|privilege|granted privileges|get rich|getting rich|inequality|exclusive business|bespoke cars',
 'economy.standing':'reputation|social credit|access to services|permissions|access rules|purchase restrictions|standing rules|reputation score',
 'narrative.premise':'story|plot|human stakes|main story|who is the story about|who is this story about|premise|player story|side stories|campaign|loyalty|loss',
 'character.companions':'people|characters|companions|NPCs|NPC|friendship|relationships|cast|friends|solo companions|loyalties|characters and companions',
 'mechanic.exploration':'co op|cooperative|cooperation|shared play|play together|join a story mission|story mission|campaign co op|story co op|story missions|multiplayer|friends online|play with friends|shared exploration|free roam|free roaming|shared free roam|solo|single player|quiet activities|sport|boating|racing|jogging|VR',
 'vehicle.heritage-coupe':'R08|R07|R06|coupe|collector car|car study|sports coupe|R05|celadon|classic car|Heritage Coupé',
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
const districtFeatures={
 'district.halcyon':[["campus", "From the crescent to the laboratories", "At New Bridge Street the A167 passes beneath a planted roundabout. Follow the curve of the old university towards the sheltered hospital entrance. At Harrison Place a laboratory window brings the planting right up to the pavement. The stepped gardens of Helix and Canopy rise beyond it. These buildings belong to a study of the district. Their operators remain unconfirmed.", ["study-60", "study-75", "study-61", "study-62", "study-63", "study-64", "study-76"]],["fern-lake", "Fern Lake and the Air Garden", "At Fern Lake the glasshouse stands between two ways through the gardens. The direct walk measures about 58 metres in the model. The longer path winds for 196 metres. Beyond the winter garden, the flight hall opens onto an apron planned for medical dispatch. Flight operations and queues remain untested.", ["study-65", "study-66", "study-67", "study-68"]],["wretham", "Ash, Alder and Wretham Water Court", "The four and eight storeys of Ash and Alder frame a narrow passage towards Helix. Beyond Coppice, the brick openings set the spacing of new windows. A shared potting room looks onto Wretham pond. Look through the glass for the tending arm beside the plants.", ["study-69", "study-70", "study-71", "study-72", "study-74", "study-73"]]],
 'district.falls':[["croft", "Croft Stairs and the arch yards", "At All Saints the churchyard sits above the road. Croft Stairs thread down the bank beside the viaduct. The earlier study left a bare edge below the arches. The later view shows how a series of smaller yards can occupy that space.", ["study-83", "study-85", "study-84", "study-86", "study-87"]]],
  "building.japantown-station": [
    [
      "forecourt",
      "Under the station clock",
      "A covered walk leads from the south forecourt to a hall 54 metres long and 34 metres wide. It bridges the cutting. A six-metre-wide public passage lets neighbours cross the tracks without passing through the ticket gates.",
      [
        "japan-02",
        "japan-03"
      ]
    ],
    [
      "platforms",
      "Two platforms beneath the hall",
      "Japantown would be a local stop. Passengers travelling beyond the city would change at Central. Stairs lead down to two platforms, each planned at 125 metres. The lowest clearance measured above the railway was 7.54 metres. A trial train still left a 290 mm gap at the platform edge. Train dimensions, platform edges, lifts and passenger circulation remain open design questions.",
      [
        "japan-05",
        "japan-04"
      ]
    ],
    [
      "station-walk",
      "From the roof garden to Station Walk",
      "The garden adds another public level above the cutting. From the forecourt, Station Walk leads to the six marked crossings and an elevated shopping gallery. The overhead plan shows how little space separates the approaches from the shops.",
      [
        "japan-08",
        "japan-07",
        "japan-06"
      ]
    ],
    [
      "metro",
      "Where the Metro stops short",
      "Behind the commercial plots, the western end of the Metro deck stops beside the main line. A passenger interchange has yet to be designed. The continuation could run above ground or enter a tunnel. Engineers still need to review the offset supports and an eastern span of about 45 metres.",
      [
        "japan-09"
      ]
    ]
  ],
  "landmark.japantown-crossings": [
    [
      "ouseburn",
      "Three lines over the Ouseburn",
      "Byker Bridge carries the A193 across the valley. The mainline viaduct takes a straighter course east, high above the homes below. Between them, the Metro viaduct bends towards Japantown. Looking up from the valley floor shows why the piers matter. Each support has to leave space for lower streets as the ground rises towards the banks.",
      [
        "japan-17",
        "japan-19"
      ]
    ],
    [
      "new-bridge-street",
      "A · New Bridge Street",
      "West of the station, the road crosses the tracks at a shallow angle. That keeps the railway under the road longer than a square crossing would. Lowering the tracks makes room beneath the deck. Look through the opening from rail level and the station hall frames the far end of the cutting.",
      [
        "japan-10",
        "japan-11"
      ]
    ],
    [
      "lower-ouseburn",
      "B · City Road to Walker Road",
      "The road sweeps over the lower Ouseburn on piers. Their changing heights carry the road across uneven ground and back into the built-up western bank. The foundations and the eventual connection to Core-Line are still under study.",
      [
        "japan-12",
        "japan-13"
      ]
    ],
    [
      "village",
      "C and D · Two ways to the Floating Village",
      "The last two letters mark approaches to the quarry rim. At C, a restricted service spur leaves the Portland Road and Shieldfield Lane junction and ends in a turning circle before the drop. Public arrivals use D. Newington Road follows the rim into a clockwise loop with a passenger bay and a path to the terrace. The settlement is still a long way below. A step-free descent remains unresolved.",
      [
        "japan-16",
        "japan-14",
        "japan-15"
      ]
    ]
  ],
  "technology.transport": [
    [
      "local-rail",
      "A local train from Central",
      "The proposed local service would stop at Japantown east of Central. Longer journeys would involve changing at Central. At Japantown you could cross the railway on foot without a ticket. The nearby Metro deck is unfinished and no interchange is confirmed. The train studies below explore possible vehicles. The district blockout demonstrates the route geometry only.",
      [
        "japan-05",
        "japan-17"
      ]
    ]
  ]
,
 'district.japantown':[
 [
  "station-quarter", "From the station to the valley", "The bridge hall takes pedestrians across the tracks and out beneath the station canopy. Six crossings meet on the retail street. A public stair leads up to a second line of shops. The road junction is separate from The Crossing. Follow the railway east and the valley opens beyond the buildings.", ["study-18", "japan-01", "japan-04", "study-31", "study-37", "study-38"]],["quay-lane", "The Ouseburn and Quay Lane", "The viaducts cross the valley at different heights. In the Byker study the road runs for about 434 metres. Closer to the waterfront the change is small enough to miss from above. Compare the two views of the repaired footway at Quay Lane. Vehicle access to the garages remains on Lower Lane.", ["study-23", "study-25", "study-28", "study-29", "study-16"]],
 ['northern-estates','From the river to the Northern Estates','Japanese comes first in station announcements, followed by English. Both languages appear on shopfronts. Long-established British communities live alongside a predominantly Japanese population. The Northern Estates offer privacy, while neighbours in the central megabuildings share communal floors. Stacked homes look down the Ouseburn hillside.',["atlas-terraces", "study-26", "atlas-central", "plan-ouseburn", "landing-plan"]],
 ['floating-village','Floating Village','Small hovering boats carry traders and deliveries between moorings in the Floating Village markets. Some boats show years of patching. From the water, the tall buildings behind the basin are useful landmarks.',["atlas-village", "plan-v03", "plan-district1"]],
 ['lantern-market','Lantern Market','The waterfront arcade faces the Tyne. Inland, the galleries close around Lantern Market. The city built the dark housing blocks. The people who live above the galleries made the market. A ramen cook, a tea and coffee seller and a trader grilling yakitori over charcoal have each made a small stretch of frontage their own. Follow the light from the counters to a court with a tree and a handful of tables.',['study-19','study-20','market-street','market-approach','market-traders','market-court','atlas-market-court','atlas-market-lane','plan-lanternwest']],
 ['velvet-quarter','Velvet Quarter','Long after the research offices close, repair shops, inns and bathhouses draw people across Japantown. In the Velvet Quarter, late food counters and bars share the evening trade with clubs and adult venues. The nightlife strip reaches just into the eastern edge of Little Earth.',['atlas-velvet']]],
 'district.little-earth':[
["grand-bazaar", "Grand Bazaar", "Look beside the curve of the road at Manors. The market roof fills the ground between the railway and the A167(M) approaches. The roundabout is a separate structure. The selected 91 × 65 metre proposal gave the market its site. In a later study the trading bays rise through four levels. Follow the stairs between stalls and look back into the open hall from the upper gallery.", ["study-44", "study-45", "study-46", "study-47", "atlas-little-earth", "study-57"]],["jubilee", "Across the tracks to Jubilee", "From the station bridge you can see how closely the homes follow the railway. At Jubilee the front doors and workshops face shared gardens. On the Japantown side a vaulted entrance turns the street towards the Velvet Quarter.", ["study-51", "study-52", "study-53", "study-54", "study-55", "study-56"]],
 ['rooftops','Above the railway','Outside stairs and walkways reach rooftop homes above busy roads and the railway. North East families live alongside neighbours with roots across Asia, Africa, Latin America, the Middle East and southern and eastern Europe. Several traditions can share a single building. Money is tight upstairs even when the shop below does a brisk trade.',["study-48", "study-49", "study-50"]]]
};
// A reading destination can have many contextual tags, but only one shelf.
// Atlas sites and media records keep their independent identifiers.
const shelves=[
 ['World & Districts','The region, the city plan and its neighbourhoods','art.plan-district1',
  ['world.main','city.emberfall','district.falls','district.japantown','district.little-earth','district.halcyon']],
 ['Architecture & Landmarks','Towers, waterfront walks, bridges and gardens','art.twin-towers',
  ['building.twin-towers','building.japantown-station','landmark.japantown-crossings','building.ironclad','building.hall','space.landing','space.quayside','building.commercial','building.mori','building.river-gate','building.court','building.koi','building.advertising','landmark.high-level','landmark.millennium','landmark.swing','landmark.tyne','landmark.viaduct']],
 ['Vehicles & Transport','The Heritage Coupe and travel by road and rail','art.coupe-eight-front',
  [coupeId,'technology.transport']],
 ['Corporations & Brands','Employers, products and everyday services','art.advertising-junction',
  ['corporation.core-line','corporation.vireon','corporation.kensei','corporation.ironclad','corporation.halcyon','corporation.meridian']],
 ['Society & Culture','Housing, printing, local voices and public life','art.market-traders',
  ['economy.income','technology.printing','culture.tyneside','culture.police','technology.murmuration']],
 ['People & History','Reconstruction, the Concord and personal stories','art.first-river',
  ['history.reconstruction','history.concord','character.companions','narrative.premise']],
 ['Gameplay','Exploration and systems in development','art.twin-towers-ingame',
  ['mechanic.exploration','economy.standing']]
];
const sectionsByParent={
 'city.emberfall':districts.map(d=>d.id).filter(id=>!shelves[0][3].includes(id)),
 'district.falls':['building.frame','building.steps'],
 'space.landing':['building.tea','building.market','building.sakura','landmark.gate'],
 'space.quayside':['landmark.lantern','landmark.riverwalk','building.riverside'],
 'building.commercial':['building.arcade'],
 'history.reconstruction':['technology.rebuilding'],
 'economy.income':['economy.charters']
};
const shelfOf=new Map(shelves.flatMap((s,i)=>s[3].map(id=>[id,i])));
const parentOf=new Map(Object.entries(sectionsByParent).flatMap(([parent,ids])=>ids.map(id=>[id,parent])));
const sectionKey=id=>id.split('.')[1];
const parentRoute=id=>profilePath(parentOf.get(id),sectionKey(id));


if(entries.some(e=>shelfOf.has(e.id)===parentOf.has(e.id))||shelfOf.size+parentOf.size!==entries.length)
 throw Error('Review the primary catalogue assignments');
function contentsFor(id){
 return (sectionsByParent[id]||[]).map(part=>link(parentRoute(part),placeName(part))).join('');
}
function nestedSections(id){
 const parts=sectionsByParent[id];
 if(!parts)return '';
 const city=id==='city.emberfall';
 return `<div class="nested ${city?'neighbourhoods':''}">${parts.map(part=>{
   const e=get(entries,part),f=facts(part),note=notesById.get(part),images=shots(part);
   const refs=distinct([...e.relations.map(r=>r.target),...entries.filter(x=>x.relations.some(r=>r.target===part)).map(x=>x.id),...(note?.refs||[])]).filter(x=>x!==id&&x!==part);
   const more=(findSite(part)?link('atlas/'+part,'Show on the Atlas'):'')+(images.length?link('gallery/'+part,'View images · '+images.length):'')+(note?chapterLink(note.chapter):'');
   return `<section tabindex="-1" id="section-${sectionKey(part)}" class="subarticle">
    <div>${eyebrow(placeName(id)+" · "+f.status)}<h2>${esc(e.title)}</h2><p>${readText(e.summary,part)}</p>
    ${note?`<h3>${esc(note.title)}</h3><p>${readText(note.text,part)}</p>`:''}
    <div class="reader-links">${more}${refs.map(x=>link(parentOf.has(x)?parentRoute(x):profilePath(x),localLabel(x))).join('')}</div></div>
    ${images.length?plate(images[0]):''}</section>`;
 }).join('')}</div>`;
}
function trainStudies(){
 const trains=groups.get('landmark.high-level').sections;
 return `<div class="prose"><h2>Public transport</h2><p>At High Level Bridge the two rail lines share one crossing. Look up for the guideway, then down into the arches for steel rails.</p>
 ${trains.map(t=>`<section tabindex="-1" id="section-${t.key}"><h3>${esc(placeNameForRecord(t.record))}</h3><p>${esc(t.body)}</p>${link(profilePath('landmark.high-level',t.key),'See the bridge study')}</section>`).join('')}
 <h2>On the road</h2><p>The Heritage Coupe is a study in the shape and controls of a right-hand-drive car. Home delivery for everyday vehicles and showroom visits for bespoke cars are design ideas.</p>
 ${crosslinks([coupeId,'corporation.vireon/transit','corporation.vireon/velocity','corporation.vireon/ascent'])}</div>`;
}
function placeNameForRecord(id){return get(records,id).title}
function categoryGrid(){
 return shelves.map(([title,summary,photo,items],i)=>`<button type="button" class="shelf" data-shelf="${i}">
 ${picture(heroArt(photo),true)}<span class="shelf-text"><span class="meta">${number(items.length)} articles</span><strong>${esc(title)} ${icon('diagonal')}</strong><span>${esc(summary)}</span></span>
 </button>`).join('');
}
function categoryChoices(){
 return shelves.map(([title,,,items],i)=>`<label><input type="checkbox" name="subject" value="${i}" ${libraryState.selected.has(i)?'checked':''}><span>${esc(title)}</span><small>${items.length}</small></label>`).join('');
}
function browseRows(list){
 const seen=new Set();
 return list.map(e=>{
   const m=shots(e.id)[0],photo=m&&!seen.has(m.id)&&!facts(e.id).context;
   if(photo)seen.add(m.id);
   return `<a class="browse-row" href="#${articlePath(e.id)}">${photo?picture(m,true):''}
    <div><small>${esc(shelves[shelfOf.get(e.id)][0])}</small><h3>${esc(e.title)}</h3>
    <p>${esc(e.summary)}</p></div>${icon('diagonal')}</a>`;
 }).join('');
}


function addReading(path,title,context,summary,owner='',aliases=[],more='',image=''){
 const key=path.replace(/^encyclopedia\//,'');
 const routeAliases={
 'district.halcyon/wretham':['Wretham','water court','Coppice','Ash and Alder'],
 'district.halcyon/fern-lake':['garden','gardens','Air Garden','Fern Lake'],
 'district.halcyon/campus':['Helix','clinical court','Harrison'],
 'district.japantown/station-quarter':['station street','crossroads','upper shops','station walk'],
 'district.little-earth/jubilee':['Jubilee','Velvet entrance'],
 'district.little-earth/grand-bazaar':['Manors','Manors market','covered hall','bazaar'],
 'district.japantown/floating-village':['floating village markets','floating markets','mooring traders'],
 'corporation.vireon/transit':['hover-rail','hover rail'],
 'corporation.meridian/play':['VR entertainment'],
 'corporation.kensei':['defence robotics','specialist vehicles'],
 'building.ironclad/operations-compound':['compound','Ironclad compound','operations yard','workshops'],
 'building.ironclad/baltic-mill':['Baltic Mill','Baltic flour mill'],
 'corporation.core-line/okea':['budget furniture','budget furniture blueprints','flat pack','print and assemble','furniture plans'],
 'corporation.vireon/pulse':['energy drink'],
 'corporation.halcyon/care':['health insurance','clinic']
 };
 const names=distinct([...(routeAliases[key]||[]),...aliases,...(everyday[key]?.split('|')||[])].filter(Boolean));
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
 for(const [key,title,body,pics] of districtFeatures[id]||[])child(key,title,body,[],'District study',pics.length?'art.'+pics[0]:'');
 if(id==='technology.transport')for(const t of groups.get('landmark.high-level').sections)child(t.key,placeNameForRecord(t.record),t.body,['rail mockup','train mockups'],'Train studies');
 if(note)child('reading',note.title,note.text,[],'In context');
 if(id==='technology.printing')child('vale-rowe',premium.title,premium.text,[],'Charter Holders');
 if(p){
   p.stories.forEach((s,i)=>child(storyKeys[id][i],s.title,s.text));
   p.brands.forEach(b=>child(b.key,b.name,b.body,[b.product,e.title+' '+b.name,e.title+' '+b.product],b.product));
   for(const [key,text] of Object.entries(p.components))child(key,componentNames[key],text);
   child('in-play','Design ideas',p.proposal,[],'Design proposal');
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
   child('cabin','Inside the earlier cabin','The historical R02 interior. Compare the R08 driving position.',[],'R02','art.coupe-cockpit');
   child('history','From components to coachwork','An illustrated sequence of studies from the first controls to the R08 driving position.');
   child('compare','Compare the studies','Concept, geometry and Blender studies of the Heritage Coupe.');
 }
}
guide.forEach((s,i)=>addReading('world-story/'+(i+1),s.title,'World & Story · Chapter '+(i+1),s.body.join(' '),s.entry,[],'','art.'+s.photo));
for(const p of plans)addReading('atlas/'+p.key,p.title,'Atlas · '+p.view,p.body,'',[],p.points.map(x=>x.name).join(' '));
for(const study of atlasStudies)addReading("atlas/"+study.key,study.title,"Atlas · "+study.label,study.text);
for(const [path,title] of Object.entries(pages))addReading(path,title,'Page',profiles[path]?.body.join(' ')||'');
for(const j of journal)addReading('journal/'+j.id,j.title,'Journal · '+date(j.date),j.body.join(' '),j.id==='journal.station-walk'?'building.japantown-station':'',j.id==='journal.station-walk'?['station street','upper shops','crossroads','Station Walk']:[]);
for(const m of media){
 const id=destination(m.entry);
 addReading('gallery/'+id+'/'+m.id,m.title,'Gallery · '+placeName(id)+' · '+badge(m),m.alt);
}
// Both the original route and its parent section resolve to the same subject.
for(const [id,parent] of parentOf){
 const item=readingTargets.get(profilePath(id));
 item.context=placeName(parent)+' · '+item.context;
 readingTargets.set(parentRoute(id),item);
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
   if(t.path===walkStory&&['stationstreet','crossroads','uppershops','stationwalk'].includes(q))return 145;
   if(t.path.split('/').length===3 && keys.includes(q))return 128;
   if(t.owner==='technology.transport'&&['electrictrain','hovertrain'].includes(q)&&t.name.replace(/^the/,'')===q.replace(/^the/,''))return 135;
   if(['cops','police'].includes(q)&&t.path==='encyclopedia/culture.police')return 140;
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
function groupResults(items,card){
 const groups=new Map();
 for(const t of items){
   const kind=t.path.startsWith('encyclopedia/')?'Encyclopedia':pages[t.path.split('/')[0]]||'Pages';
   if(!groups.has(kind))groups.set(kind,[]);
   groups.get(kind).push(card(t));
 }
 return [...groups].map(([label,rows])=>`<h3 class="result-head">${esc(label)}</h3>`+rows.join('')).join('');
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
 'technology.murmuration':'Murmur system|Murmur|cameras and drones|surveillance network',
 'economy.standing':'Standing|reputation',
 'economy.income':'universal basic income|basic income|UBI|income|month’s spending|affordability|paid work|paid jobs|work is hard to find|make ends meet|household budget|monthly allowance|pay for a place to sleep',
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
      <div><p>${readText(b.body,id+'/'+b.key)}</p>${crosslinks([id,...facts(id).districts,...b.refs])}
        <a class="brand-link" href="#${profilePath(id,b.key)}">Link to ${esc(b.name)} ${icon('diagonal')}</a></div></details>`).join('')}</div></section>`:'';
 const notes=Object.entries(p.components);
 const related=entries.filter(t=>e.relations.some(r=>r.target===t.id)||t.relations.some(r=>r.target===id))
    .filter(t=>!p.stories.some(s=>s.refs.includes(t.id))&&!profilesById.has(t.id));
 return `<article class="shell page area-page institution" data-profile="${esc(id)}">
    ${trail(e)}
    <div class="identity-lead"><div>${eyebrow(p.type)}<h1>${esc(e.title)}</h1>
      <p>${readText(e.summary,id)}</p><div class="presence">${readText(p.workplace,id)}</div>
      ${id==='corporation.core-line'?link('encyclopedia/corporation.core-line/okea','Explore OKEA furniture'):ironclad?link('encyclopedia/building.ironclad','Visit Ironclad Headquarters')+link('encyclopedia/building.ironclad/operations-compound','Operations Compound'):concord?link('encyclopedia/building.hall','Visit Concord Headquarters'):chapterLink(p.chapter)}</div>
      <figure><button data-show="${m.id}" aria-label="Expand ${esc(m.title)}">${picture(m,false,true)}<i>${icon('expand')}</i></button><figcaption>${esc(p.caption)} · ${badge(m)} · ${date(m.date)}</figcaption></figure></div>
    ${institutionalLinks(id)}
    <div class="profile-reader"><div>${sections[0]}${brands}${sections.slice(1).join('')}</div>
      <aside class="profile-margin">
      <div class="profile-notes" id="section-in-play" tabindex="-1">${eyebrow('In development')}<h2>Design ideas</h2><p>${readText(p.proposal,id)}</p>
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
 if(p.colour)page.style.setProperty('--livery',p.colour);
 if(p.accent)page.style.setProperty('--trim',p.accent);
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
      ${crosslinks([s.entry,...institutions.chapters[i]])}
      ${i===4?link('encyclopedia/building.ironclad/operations-compound','Operations Compound'):i===7?link('encyclopedia/district.little-earth/grand-bazaar','Grand Bazaar')+link('encyclopedia/district.japantown/lantern-market','Lantern Market'):''}</section>`;
   }).join('')}
   <div class="world-next"><a class="cta" href="#atlas/building.twin-towers">Explore the waterfront ${icon('map')}</a>${link('encyclopedia','Browse the encyclopedia')}${link('journal','Development journal')}${link('gallery','Gallery')}</div></article></div>`;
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
const libraryState={query:'',selected:new Set(),district:'',sort:'featured'};
function library(){
 const filters=categoryChoices();
 return `<section class="shell page library"><div class="lib-title"><h1>Encyclopedia</h1>${link('world-story','New here? Read World & Story')}</div>
   <div class="find-grid"><label class="field">${icon('search')}<input type="search" id="filter" value="${esc(libraryState.query)}" placeholder="Search people, places and ideas…" aria-label="Search entries"></label>
   <select id="district" aria-label="District"><option value="">All districts</option>${districts.map(d=>`<option value="${d.id}">${esc(d.title)}</option>`).join('')}</select>
   <select id="sort" aria-label="Sort entries"><option value="featured">Featured first</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option><option value="recent">Recently updated</option></select></div>
   <div class="ref-layout" id="directory-layout"><aside class="facets"><details id="facet-list" ${innerWidth>800?'open':''}><summary>Categories</summary>
   <p class="note">Choose one or more categories</p>${filters}
</details>
   <button id="reset" class="more">All categories ${icon('close')}</button></aside>
   <div><div class="result-line"><small id="total" aria-live="polite"></small><button id="recent">Recently updated ${icon('next')}</button></div>
   <div id="results" class="ref-grid"></div></div></div></section>`;
}
function filterEntries(){
 const state=libraryState;
 state.query=$('#filter').value;
 const q=searchKey(state.query);
 state.district=$('#district').value;

 state.sort=$('#sort').value;
 state.selected=new Set([...document.querySelectorAll('input[name="subject"]:checked')].map(c=>+c.value));
 const ranked=e=>shelves[shelfOf.get(e.id)][3].indexOf(e.id);
 const overview=!q&&!state.district&&!state.selected.size&&state.sort==='featured';
 const layout=$('#directory-layout');
 if(layout?.classList)layout.classList.toggle('overview',overview);
 if(overview){
   $('#results').innerHTML=categoryGrid();
   $('#total').textContent=shelves.length+' categories · '+shelfOf.size+' articles';
   $('#reset').hidden=true;
   return;
 }
 const list=entries.filter(e=>{
  const f=facts(e.id);
  return shelfOf.has(e.id)&&(!state.district||f.districts.includes(state.district)||e.id===state.district||(sectionsByParent[e.id]||[]).some(x=>facts(x).districts.includes(state.district)))&&
      (!state.selected.size||state.selected.has(shelfOf.get(e.id)));
 });
 const revised=e=>profilesById.has(e.id)||notesById.has(e.id)?3:groups.has(e.id)?2:Number(updated.has(e.id));
 const order=state.sort;
 list.sort((a,b)=>order==='az'?nameOrder(a,b):order==='za'?nameOrder(b,a):order==='recent'?
    revised(b)-revised(a)||facts(b.id).date.localeCompare(facts(a.id).date)||nameOrder(a,b):
    ranked(a)-ranked(b)||nameOrder(a,b));
 if(q){
   const allowed=new Set(list.map(e=>e.id));
   for(const [part,parent] of parentOf)if(allowed.has(parent)&&(!state.district||facts(part).districts.includes(state.district)))allowed.add(part);
   const found=findReading(state.query,allowed);
   if(order==='az')found.sort(nameOrder);
   if(order==='za')found.sort((a,b)=>nameOrder(b,a));
   if(order==='recent')found.sort((a,b)=>facts(b.owner).date.localeCompare(facts(a.owner).date));
   $('#results').innerHTML=groupResults(found,readingCard)||empty;
   $('#total').textContent=found.length+(found.length===1?' match':' matches');
   $('#reset').hidden=false;
   return;
 }
 $('#results').innerHTML=browseRows(list)||empty;
 $('#total').textContent=list.length+(list.length===1?' entry':' entries')+(order==='recent'?' · New and revised entries first':'');
 $('#reset').hidden=!(q||state.district||state.kind||state.selected.size||order!=='featured');
}
function bindLibrary(){
 $('#results').onclick=e=>{
   const tile=e.target.closest('[data-shelf]');
   if(!tile)return;
   for(const box of document.querySelectorAll('input[name="subject"]'))box.checked=box.value===tile.dataset.shelf;
   filterEntries();
   $('.library').scrollIntoView({block:'start'});
   $('#results a')?.focus({preventScroll:true});
 };
 for(const name of ['district','sort']){
  $('#'+name).value=libraryState[name];
  $('#'+name).onchange=filterEntries;
 }
 $('#filter').oninput=filterEntries;
 document.querySelectorAll('input[name="subject"]').forEach(box=>box.onchange=filterEntries);
 $('#recent').onclick=()=>{$('#sort').value='recent';filterEntries()};
 $('#reset').onclick=()=>{
  document.querySelectorAll('input[name="subject"]').forEach(c=>c.checked=false);
  $('#filter').value='';$('#district').value='';$('#sort').value='featured';filterEntries();$('.library').scrollIntoView();
 };
 filterEntries();
}
function feature(key,title,body,images,extra=''){
 const m=images[0];
 return `<section id="section-${key}" class="landmark-part feature${m?' illustrated':''}" tabindex="-1"><div>
 ${eyebrow(key==='operations-compound'?'Ironclad Headquarters':'District study')}<h2>${esc(title)}</h2><p>${esc(body)}</p>${extra}</div>
 ${m?`<div><figure><button data-show="${m.id}" aria-label="Expand ${esc(m.title)}">${picture(m)}<i>${icon('expand')}</i></button>
 <figcaption>${esc(m.title)} · ${credit(m)} · ${humanDate(m)} ${isStudy(m)?mappingLink:''}</figcaption></figure>
 <div class="strip">${images.slice(1).map(x=>`<button data-show="${x.id}" aria-label="Expand ${esc(x.title)}">${picture(x,true)}<span>${esc(x.title)}</span></button>`).join('')}</div></div>`:''}</section>`;
}
function districtPage(e,atlasMode){
 const id=e.id,m=shots(id)[0],features=districtFeatures[id]||[];
 galleryList=shots(id);
 const list=entries.filter(p=>p.id!==id&&!parentOf.has(p.id)&&facts(p.id).districts.includes(id));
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
   <div class="reader-links">${features.map(([key,title])=>link(profilePath(id,key),title)).join('')}${contentsFor(id)}</div>
   ${districtRoutes[id]?link('atlas/'+districtRoutes[id],'District map')+link('gallery/'+id,'Full gallery')+link(id==='district.japantown'?walkStory:lightStory,id==='district.japantown'?'From the station to the crossroads':'The city in a different light'):''}
   ${target?link('atlas/'+target,'Find landmarks on the waterfront'):link('atlas/city.emberfall','Explore the city plan')}
   </article>${m?plate(m):''}</div>
   ${topic(id)}
   ${nestedSections(id)}
   ${features.map(([key,title,body,pics])=>feature(key,title,body,pics.map(p=>heroArt('art.'+p)),key==='wretham'?link(lightStory,'Compare the earlier courtyard'):key==='station-quarter'?link(walkStory,'Walk the street in twelve views')+crosslinks(['building.japantown-station','landmark.japantown-crossings','technology.transport']):key==='floating-village'?link('encyclopedia/landmark.japantown-crossings/village','The two village approaches'):key==='northern-estates'?crosslinks(['corporation.kensei','economy.income']):key==='grand-bazaar'?link('atlas/little-earth','Locate the Grand Bazaar')+link('encyclopedia/district.japantown/velvet-quarter','On the eastern edge'):key==='velvet-quarter'?crosslinks(['district.little-earth']):'')).join('')}
   ${id==='district.falls'?`<div class="prose"><h2>Across the two banks</h2><p>From the roof garden of The Falls Towers, the skybridge marks the route over the road. Follow the terraces down towards the river and look across to Baltic Mill. The workshops behind it are easiest to see from above.</p>${link('encyclopedia/building.twin-towers','The Falls Towers')}${link('encyclopedia/building.hall','Concord Headquarters')}${link('encyclopedia/building.ironclad/operations-compound','Across to the compound')}</div>`:''}
   ${list.length?`<div class="group-menu">${groups.map(([t,a],i)=>a.length?`<button data-group="${i}">${esc(t)} · ${a.length}</button>`:'').join('')}</div>`:''}
   ${groups.map(([title,items],i)=>items.length?`<section class="area-group" id="group-${i}" tabindex="-1">${sectionHead(title)}${cardGrid(items.sort(nameOrder))}</section>`:'').join('')}
   ${!list.length?'<p class="note">This district appears in the city plan. Its individual buildings and routes are still being developed.</p>':''}
   <p class="note">Names and uses are working descriptions. The atlas shows model positions, without defining boundaries or access.</p>
   <div class="world-next">${link('atlas/city.emberfall','All city districts')}${link('world-story','World & Story')}</div></section>`;
}
function overview(e,atlasMode){
 const city=e.id==='city.emberfall';
 return `<article class="shell page area-page">${trail(e,atlasMode)}<div class="intro">${eyebrow(city?'City plan':'Geography')}<h1>${esc(e.title)}</h1><p>${readText(e.summary,e.id)}</p></div>
  <div class="world-next">${link('world-story','Read World & Story')}${link('atlas/building.twin-towers','Explore the built waterfront')+link('atlas/region','Newcastle and Gateshead')}</div>
  ${topic(e.id)}
  ${city?`<p class="note">Fourteen districts are named in the city plan. The Falls and Japantown have the most detailed architectural studies. District studies show proposals alongside the built waterfront.</p>
  ${cardGrid(districts.filter(d=>!parentOf.has(d.id)),atlasMode?'atlas':'encyclopedia')}
  <div class="reader-links">${contentsFor(e.id)}</div>${nestedSections(e.id)}`:
  `<div class="place-lead">${plate(heroArt('art.study-12'))}<div><h2>Beyond the Tyne</h2><p>Rail towns, a Tynemouth-inspired coast, moorland, a possible second city inspired by Durham and the hazardous land towards London are ideas for the wider world.</p><p>The overhead shows the current planning terrain on both sides of the Tyne. Ideas farther afield remain open.</p>${link('atlas/city.emberfall','Explore all 14 city districts')}</div></div>`}</article>`;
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
    return `<div class="mill-views">${photos.filter(m=>!m.slug.startsWith("operations-")).map((m,i)=>`<button data-show="${m.id}" aria-label="Expand ${esc(m.title)}">${picture(m,false,!i)}<span>${['Tower','Mill','Entrance'][i]} ${icon('expand')}</span></button>`).join('')}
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
    if(key==='operations-compound')return feature(key,title,body,shots(id).filter(x=>x.slug.startsWith('operations-')),link('encyclopedia/corporation.ironclad','About Ironclad'));
    return `<section class="landmark-part${m?' illustrated':''}" id="section-${key}" tabindex="-1">
      <div><h2>${esc(title)}</h2><p>${readText(body,id+'/'+key)}</p></div>
      ${m?`<figure><button data-show="${m.id}" aria-label="Expand ${esc(m.title)}">${picture(m)}<i>${icon('expand')}</i></button>
        <figcaption>${esc(m.title)} · ${badge(m)} · ${humanDate(m)} ${isStudy(m)?mappingLink:''}</figcaption></figure>`:''}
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

function routeStudy(id){
 const parts=districtFeatures[id];
 if(!parts)return '';
 const paths={'forecourt':['atlas/station','Explore the station plan'],'platforms':['encyclopedia/technology.transport/local-rail','Getting Around'],'station-walk':['encyclopedia/district.japantown/station-quarter','The station quarter'],'metro':['atlas/rail','Trace the rail corridor'],'ouseburn':['journal/journal.ouseburn','From the valley floor'],'new-bridge-street':['atlas/station','See the western cutting'],'lower-ouseburn':['atlas/japantown','Explore the district'],'village':['encyclopedia/district.japantown/floating-village','Floating Village'],'local-rail':['encyclopedia/building.japantown-station','Explore Japantown Station']};
 return parts.map(([key,title,body,pics])=>feature(key,title,body,pics.map(x=>heroArt('art.'+x)),link(...paths[key])+(key==='local-rail'?link('encyclopedia/landmark.japantown-crossings','Ouseburn viaducts'):''))).join('')+creditLine();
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
 for(const part of sectionsByParent[id]||[])connections.delete(part);
 const related=journal.filter(j=>destination(j.entry)===id);
 const game=photos.some(p=>p.kind==='screenshot');
 return `<article class="shell page area-page${g?' landmark':''}">${trail(e)}
  <div class="place-lead ${m?'':'textual'}"><div>${eyebrow(districtName(id)||subjects(id)[0])}<h1>${esc(e.title)}</h1>
  <p>${readText(e.summary,id)}</p><div class="facts-line">${esc(f.status)}${game&&!f.context?' · In-game view available':''}</div>
  ${id==='building.ironclad'?'<a class="cta jump" href="#encyclopedia/building.ironclad/operations-compound">Operations Compound ↓</a>':''}
  ${districtFeatures[id]?'<div class="reader-links">'+districtFeatures[id].map(([k,label])=>link(profilePath(id,k),label)).join('')+'</div>'+link(id==='building.japantown-station'?'atlas/station':'atlas/rail','Explore the railway on the Atlas'):''}
  ${findSite(id)?link('atlas/'+id,'Show on the atlas'):''}
  ${photos.length>1?link('gallery/'+id,g?'View gallery · '+photos.length+' images':photos.length+' related images'):''}</div>
  ${g?landmarkLead(id,photos):m?`<div>${plate(m)}${f.context?'<p class="note">Context view · This image illustrates the wider setting.</p>':''}${thumbnails(id,5)}</div>`:''}</div>
  ${topic(id)}
  ${g?landmarkContents(id,g):''}
  ${sectionsByParent[id]?`<div class="reader-links">${contentsFor(id)}</div>`:''}
  ${routeStudy(id)}${['technology.transport','building.japantown-station','landmark.japantown-crossings'].includes(id)?'<div class="reader-links">'+link(walkStory,'From the station to the crossroads')+link('atlas/station-walk','Street map')+'</div>':''}${id==='technology.transport'?trainStudies():''}
  ${id==='landmark.high-level'?link('encyclopedia/technology.transport','Getting Around · Public transport'):''}
  ${game?runtimeNote():''}
  ${g?landmarkSections(id,g):''}${nestedSections(id)}
  ${connections.size?`${sectionHead('Connections')}<div class="reader-links">${[...connections.keys()].map(key=>link(parentOf.has(key)?parentRoute(key):articlePath(key),placeName(key))).join('')}</div>`:''}
  ${related.length?`${sectionHead('Journal')}${related.map(j=>row('journal/'+j.id,j.title,date(j.date))).join('')}`:''}
  <div class="world-next">${link('encyclopedia','All entries')}${link('world-story','Read World & Story')}</div></article>`;
}

const empty='<p class="note">No matches. Try another word or a broader selection.</p>';
function plate(m){
  return `<figure><button data-show="${m.id}">${picture(m)}</button><figcaption>${m.entry===coupeId||m.slug.startsWith('japan-')?esc(m.title)+' · ':''}${credit(m)} · ${m.kind==='concept'?'Reference recorded ':''}${date(m.date)} ${isStudy(m)?mappingLink:''}</figcaption></figure>`;
}
function comparison(c,i,inGallery=false){
  const left=heroArt(c.left),right=heroArt(c.right);
  const matched=right.kind==='screenshot',revisit=right.slug.endsWith('-return');
  const latest=currentPair(c);
  const coach=left.slug.startsWith('coupe-proof-')||latest&&['coupe-front','coupe-six-front','coupe-seven-eye'].includes(left.slug);
  const notes={
   'coupe-concept':'Original Emberfall concept artwork beside the R08 Blender render. Follow the roofline and front wings. The framing differs.',
   'coupe-early':'The first exterior and R08 from the front corner. Compare the width across the wheels and the lower grille. Camera position and lighting differ.',
   'coupe-six-front':'R06 to R08 · The louvres give way to the recessed opening below the windscreen in R07.',
   'coupe-seven-eye':'R07 to R08 · The steering wheel rises 40 mm. Watch the instrument cluster behind the rim.',
   'coupe-front':'R05 to R08 · Compare the front wings, wheel position and intake below the windscreen.'
  };
  const note=latest?notes[left.slug]:coach?'Blender renders · The same studio camera, lighting and exposure show how the coachwork changed between R04 and R05.':
    left.kind==='concept'?'The original concept artwork and the R05 Blender model. Compare the wings, the depth of the wheels and the three openings below the lamps.':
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
    <select id="pair"><optgroup label="City studies">${pairOptions(c=>!c.left.startsWith('art.coupe-'),early?10:0)}</optgroup><optgroup label="Heritage Coupe · Current">${pairOptions(currentPair,-1)}</optgroup><optgroup label="Heritage Coupe · Archive">${pairOptions(historicPair,-1)}</optgroup></select></div>
    <div id="chosen-pair">${comparison(comparisons[early?10:0],early?10:0,true)}</div>`}
    ${id===coupeId?vehiclePairs()+link('encyclopedia/'+coupeId+'/history','Historical comparisons'):''}
    ${galleryList.some(m=>m.kind==='screenshot')?runtimeNote():''}<div class="compare-title"><h2>Image archive</h2><select id="medium" aria-label="Filter images">
    <option value="">All images</option><option value="render">Blender renders</option><option value="screenshot">Developer Edition screenshots</option><option value="modelling">Planning studies</option><option value="concept">Concept art</option><option value="wireframe">Wireframes</option><option value="vehicle">Vehicle studies</option><option value="archive">Historical views</option><option value="map">Atlas views</option></select></div>
    <div class="gallery">${tiles()}</div></div>`;
}
function tiles(){
  return galleryList.map(m=>`<div class="gallery-unit"><button data-show="${m.id}"><div class="crop">${picture(m,true)}<i>${icon('expand')}</i></div>
    <strong>${esc(m.title)}</strong><small>${credit(m)} · ${m.kind==='concept'?'Reference recorded ':''}${date(m.date)}</small></button>${isStudy(m)?mappingLink:''}</div>`).join('')||empty;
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
      galleryList=kind==='vehicle'?shots(coupeId):all.filter(m=>!kind||m.kind===kind||kind==='map'&&(maps.some(v=>v.media===m.id)||plans.some(p=>p.photo===m.id))||kind==='vehicle'&&m.entry===coupeId||kind==='archive'&&(m.source.startsWith('Historical')||m.source==='From the archive'||m.source==='Early study'));
      $('.gallery').innerHTML=tiles();
    };
  }
}

function openDialog(content,mode){
  clearTimeout(slideTimer);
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
    <small>${credit(m)} · ${m.kind==='concept'?'Reference recorded ':''}${date(m.date)}${m.kind==='screenshot'?' · Inspection camera':''} ${isStudy(m)?mappingLink:''}</small></div><div class="controller">${pair('media')}</div></div>
    ${link(plans.some(p=>p.photo===m.id)?'atlas/'+plans.find(p=>p.photo===m.id).key:m.slug.startsWith('operations-')?'encyclopedia/building.ironclad/operations-compound':m.slug.startsWith('market-')?'encyclopedia/district.japantown/lantern-market':articlePath(m.entry),'Related entry')}${m.kind==='screenshot'?runtimeNote():''}`,'lightbox');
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
    $('#hits').innerHTML=groupResults(matches,t=>row(t.path,t.title,t.context))||empty;
  };
  input.value=saved?.value||'';
  input.oninput=update;
  input.focus({preventScroll:true});
  update();
}
// Hash paths remain shareable. A result's return position belongs only to the
// previous history entry, never to the shared URL, catalogue or local storage.
let pendingViews;
const currentPlan=()=>location.hash.split('/')[1]||'overview';
function rememberReading(el){
 const h=window.history;
 if(!h?.replaceState)return;
 const query=$('#query');
 const state={hash:location.hash,y:scrollY,focus:[...document.links].indexOf(el),
   plan:$('.plan-layer')?planPosition():null,
   map:$('#lookup')?mapPosition():null,
   opened:[...document.querySelectorAll('details[open][id]')].map(d=>d.id),
   library:$('#filter')?{...libraryState,selected:[...libraryState.selected]}:null,
   finder:query?{value:query.value,top:dialog.scrollTop,list:$('#hits').scrollTop}:null};
 const views={...(h.state?.views||{})};
 if(state.plan)views[currentPlan()]=state.plan;
 h.replaceState({reading:state,views},'');
 pendingViews=views;
}
function restoreReading(saved){
 if(saved.map&&$('#lookup')){
   $('.map-window').restore(saved.map);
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
  if(pendingViews&&window.history?.replaceState&&!window.history.state?.reading)window.history.replaceState({views:pendingViews},'');
  pendingViews=null;
  const previous=window.history?.state?.reading;
  const saved=previous&&previous.hash===location.hash?previous:null;
  if(saved?.library)Object.assign(libraryState,saved.library,{selected:new Set(saved.library.selected)});
  clearTimeout(slideTimer);
  mapObserver?.disconnect();
  storyWatcher?.abort();
  if(location.hash==='#main'){location.replace('#home');return}
  if(dialog.open)dialog.close();
  toggleMenu(false);
  galleryList=[];
  const path=(location.hash.slice(1)||'home').split('/');
  let [section,id,extra]=path;
  if(section==='encyclopedia'&&parentOf.has(id)&&(!extra||extra==='reading')){
    extra=sectionKey(id);id=parentOf.get(id);
    path.splice(1,2,id,extra);
  }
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
  const routes={mapping:()=>'<section class="shell page"><h1>Mapping credits and licences</h1>'+creditLine()+'</section>',home,'world-story':storyPage,atlas,encyclopedia,roadmap,journal:journalPage,gallery};
  let view=missing();
  if((extra===undefined||subsection||brand||photo) && (!id || ['atlas','encyclopedia','journal','gallery'].includes(section) || (section==='world-story'&&/^(?:[1-9]|10)$/.test(id)))){
    if(Object.hasOwn(routes,section))view=routes[section](id);
    else if(Object.hasOwn(profiles,section))view=profile(section);
  }
  main.innerHTML=view;
  
  if(section==='home')scheduleSlide();
  const title=main.querySelector('h1')?.textContent;
  document.title=title&&section!=='home' ? `${title} · Emberfall` : 'Emberfall - A future drawn from the North-East';
  if($('#filter'))bindLibrary();
  for(const b of document.querySelectorAll('[data-group]'))b.onclick=()=>{const el=$('#group-'+b.dataset.group);el.scrollIntoView();el.focus({preventScroll:true})};
  if($('.map-layer'))bindAtlas(saved?.map?.focus||id);
  if($('.plan-layer'))bindPlan(plans.find(t=>t.key===(id||'overview')),saved?.plan||window.history?.state?.views?.[id||'overview']);
  bindArchive();bindCoachwork();bindStories();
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
  if(saved)restoreReading(saved);else if(section==='mapping'){$('.mapping').open=true;$('.mapping').scrollIntoView()}
}
main.addEventListener('input',e=>{
  if(e.target.matches('[data-compare]'))e.target.parentElement.style.setProperty('--split',e.target.value+'%');
});
motion?.addEventListener('change',e=>setPaused(e.matches));
document.addEventListener('visibilitychange',scheduleSlide);
$('#search').innerHTML=icon('search');
$('#search').onclick=()=>{toggleMenu(false);siteSearch()};
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
let swipe;
dialog.ontouchstart=e=>{swipe=e.touches.length===1?e.touches[0]:null};
dialog.ontouchend=e=>{
 if(!swipe)return;
 const p=e.changedTouches[0],dx=p.clientX-swipe.clientX;
 if(Math.abs(dx)>Math.max(45,Math.abs(p.clientY-swipe.clientY)*1.4))advanceMedia(dx<0?1:-1);
 swipe=null;
};
dialog.onclose=()=>{if(!dialog.open){dialog.replaceChildren();scheduleSlide()}};
dialog.onclick=e=>{if(e.target===dialog){
  const b=dialog.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();
}};
document.addEventListener('click',event=>{
  const el=event.target.closest('button,a');
  if(!el)return;
  if(el.matches('.mapping-jump')){
    event.preventDefault();if(dialog.open)dialog.close();
    const panel=$('.mapping');panel.open=true;panel.querySelector('summary').focus();panel.scrollIntoView();return;
  }
  if(el.matches('a')){
    if(el.matches('.skip')){event.preventDefault();main.focus();return}
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||el.target==='_blank')return;
    if(el.hash && el.hash!==location.hash)rememberReading(el);
    if(dialog.open)dialog.close();
    toggleMenu(false);
    if(el.hash===location.hash)render();
    return;
  }
  if(el.dataset.show){
    const area=el.closest('.feature');
    if(el.closest('.subarticle'))galleryList=shots(heroArt(el.dataset.show).entry);
    else if(area)galleryList=[...area.querySelectorAll('[data-show]')].map(b=>heroArt(b.dataset.show));
    else if(el.closest('.landmark,.area-page')&&get(entries,location.hash.split('/')[1]))galleryList=shots(location.hash.split('/')[1]);
    el.focus({preventScroll:true});showMedia(el.dataset.show);
  }
  if(el.dataset.pick!==undefined)changeSlide(Number(el.dataset.pick));
  switch(el.dataset.action){
    case 'close':dialog.close();break;
    case 'pause':setPaused(!paused);break;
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
window.addEventListener('pagehide',()=>{if($('.plan-layer'))rememberReading(null)});
window.addEventListener('hashchange',render);
render();

