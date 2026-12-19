import { useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import { motion } from "framer-motion";
import "leaflet/dist/leaflet.css";
import SectionTitle from "../ui/SectionTitle";

const historicalPlaces = [
  {
    name: "Barrackpore",
    year: "1857",
    position: [22.7665, 88.3706],
    event: "Early Spark of the 1857 Revolt",

    description:
      "Barrackpore became an important early centre of resistance among Indian soldiers in the Bengal Army.",

    history:
      "On 29 March 1857, Mangal Pandey, a soldier of the 34th Bengal Native Infantry, attacked British officers at Barrackpore. His actions came shortly before the wider uprising that began at Meerut in May 1857.",

    significance:
      "Mangal Pandey became an enduring symbol of resistance against British military authority and is remembered as one of the early figures associated with the Revolt of 1857.",

    people: ["Mangal Pandey"],
  },

  {
    name: "Meerut",
    year: "1857",
    position: [28.9845, 77.7064],
    event: "Revolt of 1857",

    description:
      "Meerut was the starting point of the major uprising that spread across northern India in 1857.",

    history:
      "On 10 May 1857, Indian soldiers at Meerut rebelled against British officers following the controversy surrounding the cartridges issued to soldiers. The rebels marched towards Delhi, turning the military revolt into a much wider uprising.",

    significance:
      "The events at Meerut marked the beginning of the largest armed uprising against British rule in nineteenth-century India.",

    people: ["Indian Sepoys", "Bahadur Shah Zafar"],
  },

  {
    name: "Delhi",
    year: "1857",
    position: [28.6139, 77.209],
    event: "Centre of the 1857 Revolt",

    description:
      "Delhi became the symbolic centre of the Revolt of 1857.",

    history:
      "Rebel soldiers from Meerut entered Delhi in May 1857 and declared the ageing Mughal emperor Bahadur Shah Zafar their symbolic leader. The British eventually recaptured the city after a prolonged siege.",

    significance:
      "Delhi represented political legitimacy for many rebels because of the continuing symbolic authority of the Mughal emperor.",

    people: ["Bahadur Shah Zafar", "Bakht Khan"],
  },

  {
    name: "Jhansi",
    year: "1857",
    position: [25.4484, 78.5685],
    event: "Resistance of Jhansi",

    description:
      "Jhansi became one of the most famous centres of resistance during the Revolt of 1857.",

    history:
      "Rani Lakshmibai defended Jhansi against British forces during the uprising. She later fought alongside other rebel forces and died in battle near Gwalior in 1858.",

    significance:
      "Rani Lakshmibai became one of the most enduring symbols of courage, resistance and sacrifice in Indian history.",

    people: ["Rani Lakshmibai", "Tatya Tope"],
  },

  {
    name: "Kanpur",
    year: "1857",
    position: [26.4499, 80.3319],
    event: "Siege of Cawnpore",

    description:
      "Kanpur became a major battlefield during the Revolt of 1857.",

    history:
      "The uprising in Kanpur was associated with Nana Sahib, who emerged as an important rebel leader. Fighting between rebel forces and the British became one of the major episodes of the 1857 conflict.",

    significance:
      "Kanpur demonstrated how the uprising developed into a major military confrontation across northern India.",

    people: ["Nana Sahib", "Tatya Tope"],
  },

  {
    name: "Lucknow",
    year: "1857",
    position: [26.8467, 80.9462],
    event: "Siege of Lucknow",

    description:
      "Lucknow was one of the most important centres of the 1857 uprising.",

    history:
      "Begum Hazrat Mahal played a leading role in the resistance in Awadh after the British annexation of the region. Rebel forces fought British troops during the prolonged siege of the Residency.",

    significance:
      "The resistance in Lucknow reflected widespread opposition to British annexation and policies in Awadh.",

    people: ["Begum Hazrat Mahal", "Birjis Qadr"],
  },

  {
    name: "Kolkata",
    year: "1905",
    position: [22.5726, 88.3639],
    event: "Swadeshi Movement",

    description:
      "Kolkata became a major centre of political mobilisation following the Partition of Bengal.",

    history:
      "The partition of Bengal in 1905 triggered widespread protests. The Swadeshi movement encouraged people to boycott foreign goods and support Indian-made products.",

    significance:
      "The movement expanded political participation and helped popularise economic resistance to colonial rule.",

    people: [
      "Surendranath Banerjee",
      "Rabindranath Tagore",
      "Aurobindo Ghosh",
    ],
  },

  {
    name: "Alipore",
    year: "1908",
    position: [22.5305, 88.3428],
    event: "Alipore Bomb Case",

    description:
      "Alipore became associated with one of the most important revolutionary trials of the early twentieth century.",

    history:
      "Following a bombing attempt at Muzaffarpur in 1908, several revolutionary nationalists were arrested and tried in the Alipore Bomb Case. Aurobindo Ghosh was among those accused and was later acquitted.",

    significance:
      "The case brought revolutionary nationalism in Bengal to national attention.",

    people: ["Aurobindo Ghosh", "Barindra Kumar Ghosh"],
  },

  {
    name: "Pune",
    year: "1897",
    position: [18.5204, 73.8567],
    event: "Chapekar Brothers",

    description:
      "Pune became an important centre of early revolutionary nationalism.",

    history:
      "In 1897, brothers Damodar and Balkrishna Chapekar assassinated British plague officials Walter Rand and Lieutenant Ayerst. The action was motivated by anger over colonial plague-control measures and their implementation.",

    significance:
      "The Chapekar brothers became early examples of revolutionary resistance against colonial authority.",

    people: ["Damodar Chapekar", "Balkrishna Chapekar"],
  },

  {
    name: "Champaran",
    year: "1917",
    position: [26.6458, 84.9188],
    event: "Champaran Satyagraha",

    description:
      "Champaran was the site of Gandhi's first major satyagraha in India.",

    history:
      "Indigo cultivators in Champaran faced oppressive arrangements under European planters. Gandhi investigated their grievances and organised a non-violent campaign that pressured the colonial administration to address their complaints.",

    significance:
      "Champaran established satyagraha as a powerful method of political action in India's freedom movement.",

    people: ["Mahatma Gandhi", "Rajendra Prasad"],
  },

  {
    name: "Ahmedabad",
    year: "1918",
    position: [23.0225, 72.5714],
    event: "Ahmedabad Mill Strike",

    description:
      "Ahmedabad became an important site of Gandhi's early labour activism.",

    history:
      "Gandhi supported textile workers during a dispute over wages in 1918. He used fasting and non-violent negotiation as part of the campaign.",

    significance:
      "The Ahmedabad struggle demonstrated how satyagraha could be used to address social and economic issues as well as political ones.",

    people: ["Mahatma Gandhi", "Anasuya Sarabhai"],
  },

  {
    name: "Kheda",
    year: "1918",
    position: [22.7507, 72.6842],
    event: "Kheda Satyagraha",

    description:
      "Farmers in Kheda organised a major campaign against land revenue demands.",

    history:
      "Crop failures created severe hardship for farmers in Kheda. Gandhi and local leaders supported cultivators who sought suspension of revenue collection when they were unable to pay.",

    significance:
      "The movement strengthened the role of organised non-violent resistance in rural India.",

    people: ["Mahatma Gandhi", "Sardar Vallabhbhai Patel"],
  },

  {
    name: "Amritsar",
    year: "1919",
    position: [31.6340, 74.8723],
    event: "Jallianwala Bagh",

    description:
      "Amritsar witnessed one of the most tragic episodes of British colonial rule.",

    history:
      "On 13 April 1919, thousands of people gathered at Jallianwala Bagh. Brigadier-General Reginald Dyer ordered troops to fire on the gathering, causing a large number of deaths and injuries.",

    significance:
      "The massacre shocked India and the wider world and became a major turning point in Indian opposition to British rule.",

    people: ["Mahatma Gandhi", "Reginald Dyer"],
  },

  {
    name: "Sabarmati",
    year: "1930",
    position: [23.0607, 72.5806],
    event: "Beginning of the Salt March",

    description:
      "Sabarmati Ashram was the starting point of Gandhi's historic Salt March.",

    history:
      "On 12 March 1930, Mahatma Gandhi and 78 volunteers left Sabarmati Ashram and began a 24-day march towards Dandi. The campaign challenged the British monopoly and taxation of salt.",

    significance:
      "The Salt March became one of the most powerful acts of civil disobedience during India's freedom struggle and inspired mass participation.",

    people: ["Mahatma Gandhi"],
  },

  {
    name: "Dandi",
    year: "1930",
    position: [20.9050, 72.8194],
    event: "Salt March",

    description:
      "Dandi was the destination of Gandhi's famous Salt March.",

    history:
      "On 6 April 1930, Gandhi reached Dandi and symbolically broke the British salt law by making salt from seawater. The act marked the beginning of a wider campaign of civil disobedience.",

    significance:
      "The simple act of making salt transformed an everyday necessity into a powerful symbol of resistance to colonial rule.",

    people: ["Mahatma Gandhi", "Sarojini Naidu"],
  },

  {
    name: "Mumbai",
    year: "1942",
    position: [19.0760, 72.8777],
    event: "Quit India Movement",

    description:
      "Mumbai became the launch point of the Quit India Movement in August 1942.",

    history:
      "The All India Congress Committee adopted the Quit India resolution at Bombay's Gowalia Tank Maidan on 8 August 1942. Gandhi called for an end to British rule, and the movement spread across the country after the leadership was arrested.",

    significance:
      "The Quit India Movement became one of the largest mass movements against British rule during the final phase of the freedom struggle.",

    people: [
      "Mahatma Gandhi",
      "Jawaharlal Nehru",
      "Aruna Asaf Ali",
      "Sardar Vallabhbhai Patel",
    ],
  },

  {
    name: "Delhi",
    year: "1942",
    position: [28.6139, 77.2090],
    event: "Quit India Resistance",

    description:
      "Delhi remained a major centre of political activity and resistance during the final years of British rule.",

    history:
      "After the Quit India leadership was arrested in August 1942, underground networks continued spreading messages and organising resistance. Delhi also became central to political negotiations during the final years before independence.",

    significance:
      "The city remained an important political centre during India's transition from colonial rule to independence.",

    people: ["Mahatma Gandhi", "Jawaharlal Nehru", "Aruna Asaf Ali"],
  },

  {
    name: "Lahore",
    year: "1929",
    position: [31.5204, 74.3587],
    event: "Purna Swaraj Declaration",

    description:
      "Lahore hosted the historic Indian National Congress session of December 1929.",

    history:
      "Under Jawaharlal Nehru's presidency, the Congress declared complete independence, or Purna Swaraj, as its goal. 26 January 1930 was subsequently observed as Independence Day before 15 August became the date of independence in 1947.",

    significance:
      "The Lahore session marked a decisive shift from seeking dominion status towards demanding complete independence.",

    people: ["Jawaharlal Nehru", "Mahatma Gandhi"],
  },

  {
    name: "Lahore",
    year: "1931",
    position: [31.5204, 74.3587],
    event: "Bhagat Singh's Execution",

    description:
      "Lahore became closely associated with the revolutionary activities and trial of Bhagat Singh.",

    history:
      "Bhagat Singh, Shivaram Rajguru and Sukhdev Thapar were executed in Lahore on 23 March 1931 after being convicted in the Lahore Conspiracy Case.",

    significance:
      "Their sacrifice made them enduring symbols of revolutionary nationalism and youth participation in India's freedom struggle.",

    people: ["Bhagat Singh", "Rajguru", "Sukhdev"],
  },

  {
    name: "Kakori",
    year: "1925",
    position: [27.1397, 80.7667],
    event: "Kakori Train Action",

    description:
      "Kakori became famous for a revolutionary action carried out by members of the Hindustan Republican Association.",

    history:
      "On 9 August 1925, revolutionaries stopped a train near Kakori and seized government funds being transported by rail. The action led to arrests and the famous Kakori Conspiracy Case.",

    significance:
      "The event highlighted the revolutionary movement's attempt to challenge British authority and obtain resources for the struggle.",

    people: [
      "Ram Prasad Bismil",
      "Ashfaqulla Khan",
      "Rajendra Lahiri",
      "Roshan Singh",
    ],
  },

  {
    name: "Chittagong",
    year: "1930",
    position: [22.3569, 91.7832],
    event: "Chittagong Armoury Raid",

    description:
      "Chittagong became the centre of a major revolutionary operation in 1930.",

    history:
      "Surya Sen and his associates attacked British armouries and communication facilities in Chittagong on 18 April 1930. The revolutionaries attempted to isolate the city and establish an independent revolutionary administration.",

    significance:
      "The Chittagong uprising became one of the most significant armed revolutionary actions of the later freedom movement.",

    people: ["Surya Sen", "Pritilata Waddedar", "Kalpana Dutta"],
  },

  {
    name: "Cellular Jail",
    year: "1911",
    position: [11.6670, 92.7500],
    event: "Kala Pani",

    description:
      "The Cellular Jail in Port Blair became one of the most feared colonial prisons.",

    history:
      "Political prisoners were transported to the Andaman Islands and subjected to harsh imprisonment and forced labour. The prison held many revolutionaries and activists during the freedom struggle.",

    significance:
      "The Cellular Jail became a powerful symbol of the sacrifices made by political prisoners and is remembered as a site of resistance and endurance.",

    people: ["Vinayak Damodar Savarkar", "Batukeshwar Dutt"],
  },

  {
    name: "Gwalior",
    year: "1858",
    position: [26.2183, 78.1828],
    event: "Final Battles of the 1857 Revolt",

    description:
      "Gwalior became one of the final major battlefields of the Revolt of 1857.",

    history:
      "Rani Lakshmibai and Tatya Tope joined rebel forces in the struggle for control of Gwalior in 1858. Lakshmibai died fighting near Kotah-ki-Serai during the British campaign to retake the city.",

    significance:
      "The battle became an important part of Rani Lakshmibai's legacy and the final phase of the 1857 uprising.",

    people: ["Rani Lakshmibai", "Tatya Tope"],
  },

  {
    name: "Bardoli",
    year: "1928",
    position: [21.1257, 73.1122],
    event: "Bardoli Satyagraha",

    description:
      "Bardoli witnessed a successful farmers' movement against increased land revenue.",

    history:
      "Farmers in Bardoli resisted a substantial increase in land revenue imposed by the colonial administration. Sardar Vallabhbhai Patel led the movement, maintaining disciplined non-violent resistance.",

    significance:
      "The success of the campaign strengthened Patel's national reputation and demonstrated the effectiveness of organised non-violent resistance.",

    people: ["Sardar Vallabhbhai Patel"],
  },

  {
    name: "Nagpur",
    year: "1920",
    position: [21.1458, 79.0882],
    event: "Non-Cooperation Movement",

    description:
      "Nagpur hosted an important Congress session that helped reorganise the national movement.",

    history:
      "The Indian National Congress met at Nagpur in December 1920 and adopted organisational changes that expanded the party's reach. The Non-Cooperation programme was also strengthened under Gandhi's leadership.",

    significance:
      "The session helped transform the Congress into a broader mass political organisation.",

    people: ["Mahatma Gandhi", "C. R. Das", "Jawaharlal Nehru"],
  },

  {
    name: "Madurai",
    year: "1921",
    position: [9.9252, 78.1198],
    event: "Gandhi and Khadi",

    description:
      "Madurai became associated with Gandhi's adoption of simpler clothing and the promotion of khadi.",

    history:
      "During his visit to Madurai in 1921, Gandhi adopted the simple loincloth that became one of his most recognisable symbols. He promoted khadi and self-reliance as part of the national movement.",

    significance:
      "Khadi became a symbol of self-reliance, economic resistance and participation in the freedom movement.",

    people: ["Mahatma Gandhi"],
  },

  {
    name: "Vellore",
    year: "1806",
    position: [12.9165, 79.1325],
    event: "Vellore Mutiny",

    description:
      "Vellore witnessed one of the earliest major uprisings by Indian soldiers against the East India Company.",

    history:
      "On 10 July 1806, Indian soldiers at the Vellore Fort rebelled against British military regulations and attacked their officers. The rebellion was suppressed within a day.",

    significance:
      "The Vellore Mutiny is often remembered as an important early military challenge to East India Company rule, decades before 1857.",

    people: ["Indian Sepoys"],
  },

  {
    name: "Wardha",
    year: "1930s",
    position: [20.7453, 78.6022],
    event: "Gandhian Constructive Programme",

    description:
      "Wardha became an important centre for Gandhi's constructive programmes and educational experiments.",

    history:
      "Gandhi spent significant time at Sevagram near Wardha, where he promoted village industries, khadi, education and social reform. Sevagram became an important base for his work during the later freedom struggle.",

    significance:
      "Wardha represents the social and constructive side of the independence movement beyond direct political protest.",

    people: ["Mahatma Gandhi", "Kasturba Gandhi"],
  },

  {
    name: "Imphal",
    year: "1944",
    position: [24.8170, 93.9368],
    event: "INA and Imphal Campaign",

    description:
      "Imphal became a major battlefield during the Indian National Army's campaign alongside Japanese forces.",

    history:
      "The Indian National Army under Subhas Chandra Bose participated in the Japanese offensive towards India in 1944. The campaign reached the Imphal region but was ultimately defeated.",

    significance:
      "The campaign demonstrated the military dimension of the struggle for independence and the determination of INA soldiers to fight for India's freedom.",

    people: ["Subhas Chandra Bose", "Shah Nawaz Khan"],
  },

  {
    name: "Kohima",
    year: "1944",
    position: [25.6751, 94.1086],
    event: "Battle of Kohima",

    description:
      "Kohima witnessed one of the decisive battles of the Burma campaign during World War II.",

    history:
      "Japanese forces and units associated with the Indian National Army advanced towards northeastern India in 1944. The Allied defence at Kohima and the subsequent counteroffensive stopped the advance.",

    significance:
      "The battle was part of the military campaign connected to the INA's attempt to enter India and challenge British rule.",

    people: ["Subhas Chandra Bose", "INA Soldiers"],
  },

  {
    name: "Delhi",
    year: "1945",
    position: [28.6139, 77.2090],
    event: "INA Trials",

    description:
      "The Red Fort in Delhi became the setting for the famous Indian National Army trials.",

    history:
      "After World War II, INA officers Shah Nawaz Khan, Prem Kumar Sahgal and Gurbaksh Singh Dhillon were tried by court-martial at the Red Fort. The trials generated widespread public support for the INA officers.",

    significance:
      "The trials created enormous public sympathy for the INA and contributed to the growing pressure against British rule.",

    people: [
      "Subhas Chandra Bose",
      "Shah Nawaz Khan",
      "Prem Kumar Sahgal",
      "Gurbaksh Singh Dhillon",
    ],
  },

  {
    name: "Calcutta",
    year: "1946",
    position: [22.5726, 88.3639],
    event: "Royal Indian Navy Mutiny Support",

    description:
      "Calcutta became one of the cities where public support for the 1946 naval uprising was expressed.",

    history:
      "The Royal Indian Navy revolt began in Bombay in February 1946 and spread to other naval establishments. In Calcutta, workers and students expressed solidarity with the naval ratings.",

    significance:
      "The uprising reflected growing unrest within sections of the armed forces and wider society during the final phase of British rule.",

    people: ["Indian Naval Ratings", "Students and Workers"],
  },

  {
    name: "Bombay",
    year: "1946",
    position: [19.0760, 72.8777],
    event: "Royal Indian Navy Mutiny",

    description:
      "Bombay was the centre of the Royal Indian Navy uprising of February 1946.",

    history:
      "Indian naval ratings at HMIS Talwar and other establishments protested against poor conditions, racial discrimination and colonial authority. The revolt spread to ships and naval establishments before being called off.",

    significance:
      "The uprising demonstrated the weakening of British control over sections of the armed forces during the final stage of the independence movement.",

    people: ["Indian Naval Ratings", "B. C. Dutt"],
  },

  {
    name: "Prayagraj",
    year: "1920s",
    position: [25.4358, 81.8463],
    event: "Nehru Family and National Movement",

    description:
      "Prayagraj became an important centre of nationalist politics through the Nehru family and the Indian National Congress.",

    history:
      "Anand Bhavan in Allahabad became closely associated with Jawaharlal Nehru, Motilal Nehru and the national movement. Major political discussions and Congress activities took place around the Nehru household.",

    significance:
      "The city played an important role in the development of India's nationalist leadership and political organisation.",

    people: ["Jawaharlal Nehru", "Motilal Nehru", "Vijaya Lakshmi Pandit"],
  },

  {
    name: "Chauri Chaura",
    year: "1922",
    position: [26.6603, 83.5263],
    event: "Chauri Chaura Incident",

    description:
      "Chauri Chaura became the turning point that led Gandhi to suspend the Non-Cooperation Movement.",

    history:
      "On 5 February 1922, a protest in Chauri Chaura turned violent and a police station was set on fire, resulting in the deaths of policemen. Gandhi, deeply opposed to the violence, withdrew the nationwide Non-Cooperation Movement.",

    significance:
      "The incident demonstrated Gandhi's commitment to non-violence and profoundly influenced the strategy of the national movement.",

    people: ["Mahatma Gandhi", "Indian Protesters"],
  },

  {
    name: "Calcutta",
    year: "1905",
    position: [22.5726, 88.3639],
    event: "Anti-Partition Movement",

    description:
      "Calcutta became the heart of resistance to the Partition of Bengal in 1905.",

    history:
      "The partition announced by Lord Curzon generated widespread protests, public meetings, boycotts and promotion of indigenous goods. Rabindranath Tagore promoted unity through cultural activities including the tying of rakhi.",

    significance:
      "The anti-partition movement helped transform nationalism into a broader social and cultural movement.",

    people: ["Rabindranath Tagore", "Surendranath Banerjee"],
  },
];

export default function MapPage() {
  const [selectedPlace, setSelectedPlace] = useState(null);

  return (
    <section className="mx-auto max-w-7xl px-5 py-20">

      <SectionTitle
        eyebrow="Historical Map"
        title="Explore freedom through place."
        text="Trace important events, movements and acts of resistance across the Indian subcontinent."
      />

      {/* MAP */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl">

        <MapContainer
          center={[22.5, 79]}
          zoom={5}
          minZoom={4}
          maxZoom={9}
          scrollWheelZoom={true}
          className="freedom-map"
        >

          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {historicalPlaces.map((place) => (
                  <CircleMarker
        key={`${place.name}-${place.year}-${place.event}`}
        center={place.position}
        radius={
          selectedPlace?.name === place.name &&
          selectedPlace?.year === place.year
            ? 13
            : 8
        }
        pathOptions={{
          color:
            selectedPlace?.name === place.name &&
            selectedPlace?.year === place.year
              ? "#ffffff"
              : "#e78a2f",

          fillColor:
            selectedPlace?.name === place.name &&
            selectedPlace?.year === place.year
              ? "#ffb45c"
              : "#e78a2f",

          fillOpacity:
            selectedPlace?.name === place.name &&
            selectedPlace?.year === place.year
              ? 1
              : 0.75,

          weight:
            selectedPlace?.name === place.name &&
            selectedPlace?.year === place.year
              ? 4
              : 2,
        }}
        eventHandlers={{
          click: () => setSelectedPlace(place),
        }}
      >

              <Popup>
                <div className="map-popup">
                  <div className="popup-year">{place.year}</div>

                  <h3>{place.name}</h3>

                  <strong>{place.event}</strong>

                  <p>{place.description}</p>

                  <div className="popup-people">
                    {place.people.map((person) => (
                      <span key={person}>{person}</span>
                    ))}
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          ))}

        </MapContainer>

        {/* MAP TITLE */}
        <div className="pointer-events-none absolute left-5 top-5 z-[1000]">
          <div className="rounded-xl border border-white/10 bg-black/80 px-4 py-3 backdrop-blur-xl">
            <div className="text-[10px] uppercase tracking-[0.25em] text-orange-400">
              FreedomVerse
            </div>

            <div className="mt-1 font-serif text-lg text-white">
              India · 1857—1947
            </div>
          </div>
        </div>

        {/* LEGEND */}
        <div className="absolute bottom-5 left-5 z-[1000]">
          <div className="rounded-xl border border-white/10 bg-black/80 px-4 py-3 backdrop-blur-xl">

            <div className="mb-2 text-[10px] uppercase tracking-[0.2em] text-white/40">
              Historical locations
            </div>

            <div className="flex items-center gap-2 text-xs text-white/70">
              <span className="h-3 w-3 rounded-full bg-orange-400 shadow-[0_0_12px_rgba(231,138,47,.8)]" />
              Major event
            </div>

          </div>
        </div>

      </div>

      {/* SELECTED PLACE */}
      {selectedPlace && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 rounded-2xl border border-orange-400/20 bg-orange-400/[0.04] p-6"
        >
          <div className="text-xs uppercase tracking-[0.25em] text-orange-400">
            Selected location
          </div>

          <h3 className="mt-2 font-serif text-3xl">
            {selectedPlace.name}
          </h3>

          <p className="mt-1 text-sm text-white/40">
            {selectedPlace.year} · {selectedPlace.event}
          </p>

          <p className="mt-4 max-w-3xl leading-7 text-white/60">
            {selectedPlace.description}
          </p>
        </motion.div>
      )}

      {/* LOCATION CARDS */}
      <div className="mt-12">

        <div className="mb-6 flex items-end justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-orange-400">
              Explore locations
            </div>

            <h2 className="mt-2 font-serif text-3xl">
              Important places
            </h2>
          </div>

          <div className="hidden text-sm text-white/30 md:block">
            {historicalPlaces.length} locations
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {historicalPlaces.map((place) => (
            <motion.button
              key={place.name}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedPlace(place)}
              className="text-left rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-orange-400/30 hover:bg-white/[0.05]"
            >

              <div className="flex items-center justify-between">

                <span className="text-xs tracking-[0.2em] text-orange-400">
                  {place.year}
                </span>

                <span className="h-2 w-2 rounded-full bg-orange-400" />

              </div>

              <h3 className="mt-4 font-serif text-3xl">
                {place.name}
              </h3>

              <p className="mt-2 text-sm font-medium text-white/60">
                {place.event}
              </p>

              <p className="mt-3 line-clamp-3 text-sm leading-6 text-white/40">
                {place.description}
              </p>

            </motion.button>
          ))}

        </div>

      </div>

    </section>
  );
}