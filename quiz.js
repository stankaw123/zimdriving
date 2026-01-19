const questions = [
  {
    question: "Which car goes first?",
    image: "images/2_cars_diagram.png",
    answers: [
      { text: "Car A", correct: true },
      { text: "Car B", correct: false },
      { text: "Any of the two", correct: false },
      { text: "None of the above", correct: false }
    ]
},   
{
  question: "Which car goes first?",
  image: "images/2_cars_stop_left_turn.png",
  answers: [
    { text: "Car A", correct: true },
    { text: "Car C", correct: false },
    { text: "Any of the 2", correct: false }
  ]
},
{
  question: "What does this road sign mean?",
  image: "images/no_trucks.png",
  answers: [
    { text: "Trucks are allowed during daylight only", correct: false },
    { text: "No entry for trucks or goods vehicles", correct: true },
    { text: "Only buses may use this road", correct: false },
    { text: "Trucks may park here", correct: false }
  ]
},
{
  question: "What does regulatory Stop/Yield sign indicate to a driver approaching a junction?",
  image: "images/stop_yield_sign.png",
  answers: [
    { text: "Drivers must always yield to traffic from the left", correct: false },
    { text: "Drivers turning left must stop completely, while others yield", correct: false },
    { text: "Drivers proceeding straight or right must stop; those turning left must yield to traffic from the right if it's close enough to be dangerous", correct: true },
    { text: "Drivers may proceed without stopping in any direction if the road is clear", correct: false }
  ]
 },
  {
    question: "What does this road sign indicate?",
    image: "images/axle_load_limit_2t.png", 
    answers: [
      { text: "Maximum total vehicle weight of 2 tons", correct: false },
      { text: "Axle load must not exceed 2 tons", correct: true },
      { text: "Minimum axle weight allowed is 2 tons", correct: false },
      { text: "Only vehicles with 2 axles are allowed", correct: false }
    ]

},
{
  question: "This sign warns of:",
  image: "images/IMG_3718.png",
  answers: [
    { text: "length restriction of 15m", correct: true },
    { text: "width restriction of 15m", correct: false },
    { text: "height restriction of 15m", correct: false }
  ]
},
{
  question: "What does this road sign indicate?",
  image: "images/no_hitchhiking.png",
  answers: [
    { text: "Thumbs-up is encouraged", correct: false },
    { text: "Hitchhiking is not allowed", correct: true },
    { text: "Pedestrians may stand here", correct: false },
    { text: "Friendly hand signals are required", correct: false }
  ]



 },
  {
    question: "The sign indicates I am:",
    image: "images/No_U_turn.png",
    answers: [
      { text: "Prohibited from turning right", correct: false },
      { text: "Permitted to make a ‘U’ turn", correct: false },
      { text: "Prohibited from making a ‘U’ turn", correct: true }
    ]
  },
  {
    question: "At this sign:",
     image: "images/no_stopping.png",
    answers: [
      { text: "Previous speed is cancelled", correct:false },
      { text: "Speeding is restricted", correct: false },
      { text: "Stopping is prohibited", correct: true }
    ]
 },
  {
    question: "Seeing this sign I should:",
    image: "images/skeeding_car.png",
    answers: [
      { text: "Increase my speed if there is no congestion", correct: false },
      { text: "Reduce speed", correct: true },
      { text: "Park my car because the ground is wet", correct: false }
    ]

  },
  {
    question: "The sign indicates I am:",
    image: "images/no_right_turn.png",
    answers: [
      { text: "Prohibited from turning right", correct: true },
      { text: "Permitted to make a ‘U’ turn", correct: false },
      { text: "Prohibited from making a ‘U’ turn", correct: false }
    ]
  },
  {
    question: "At this sign I should:",
     image: "images/stop_sign.png",
    answers: [
      { text: "Stop, and only proceed when the road is clear on both sides", correct: true },
      { text: "Stop, and only proceed when the road is clear on the right", correct: false },
      { text: "Stop, and only proceed when the road is clear on the left", correct: false }
    ]
  },
  {
    question: "This sign indicates that I:",
    image: "images/no_parking.png",
    answers: [
      { text: "Expect ‘Layby’ ahead", correct: false },
      { text: "May not park my vehicle", correct: true },
      { text: "May park my vehicle", correct: false }
    ]
  },
  {
    question: "How is a stop sign used during a scholar patrol?",
    answers: [
      { text: "It is painted on the road permanently", correct: false },
      { text: "It is suspended horizontally from a bridge", correct: false },
      { text: "It is portable, shown by a patrol member, and visible from both directions", correct: true },
      { text: "It is used together with a railway crossing warning", correct: false }
    ]
  },
  {
    question: "What must a driver do when the scholar patrol stop sign is suspended over the roadway?",
    answers: [
      { text: "Drive slowly past the sign", correct: false },
      { text: "Stop behind the yield line or in front of the sign and remain until the sign is removed", correct: true },
      { text: "Ignore the sign unless a traffic officer is present", correct: false },
      { text: "Only stop if children are visible", correct: false }
    ]
 },
  {
    question: "At this roundabout, Car A is already circulating and Car B is approaching the GIVE WAY line. Who has priority?",
    image: "images/roundabout_A_B.png",
    answers: [
      { text: "Car B has priority because it is entering from a major road", correct: false },
      { text: "Neither; both proceed together to keep traffic flowing", correct: false },
      { text: "Car A — vehicles already in the roundabout have right of way", correct: true },
      { text: "Priority alternates; this turn belongs to Car B", correct: false }
    ]
  },
  {
    question: "What must Car B do before entering the roundabout?",
    image: "images/roundabout_A_B.png",
    answers: [
      { text: "Stop in the circulating lane and wait for a gap", correct: false },
      { text: "Accelerate to force a gap so as not to delay traffic behind", correct: false },
      { text: "Give way to traffic from the right and enter only when the path is clear", correct: true },
      { text: "Sound the horn to warn vehicles already in the roundabout", correct: false }
    ]
  },
  {
    question: "Car B intends to go straight ahead (second exit). What is the correct signalling?",
    image: "images/roundabout_A_B.png",
    answers: [
      { text: "Signal right on approach and keep signalling right through the roundabout", correct: false },
      { text: "No signal on approach; then signal left just after passing the exit before yours", correct: true },
      { text: "Signal left on approach and continue signalling left through the roundabout", correct: false },
      { text: "Signal hazard lights on approach to indicate uncertainty", correct: false }
    ]
  
  },
  {
    question: "When can you drive onto the road?",
    answers: [
      { text: "When it is clear of traffic or you can do so safely without causing danger.", correct: true },
      { text: "Whenever you are in a hurry.", correct: false },
      { text: "Only when signaled by another driver.", correct: false },
      { text: "When there is light traffic, regardless of safety.", correct: false }
    ]
},
  {
    question: "At this T-junction, who should proceed first?",
    image: "images/tjunction_stop_turning.png",
    answers: [
      { text: "Car A (blue) turning right into the side road", correct: false },
      { text: "Car B (white) from the stop-controlled side road", correct: false },
      { text: "Car C on the major road going straight (has priority)", correct: true },
      { text: "Cars A and B together to clear the junction quickly", correct: false }
    ]
  },
  {
    question: "What is Car B’s correct action at the STOP line?",
    image: "images/tjunction_stop_turning.png",
    answers: [
      { text: "Roll slowly into the major road to force a gap", correct: false },
      { text: "Come to a full stop and yield to traffic on the major road in both directions", correct: true },
      { text: "Proceed if Car A is indicating right, regardless of oncoming traffic", correct: false },
      { text: "Sound the horn to claim right of way", correct: false }
    ]
  },
  {
    question: "Car A wants to turn right across the major road while Car C is approaching straight. What is correct?",
    image: "images/tjunction_stop_turning.png",
    answers: [
      { text: "Car A may turn immediately because it is already in the junction", correct: false },
      { text: "Car A and Car C can move together if both indicate correctly", correct: false },
      { text: "Car A has priority over Car C because turning vehicles are faster", correct: false },
      { text: "Car A must wait and yield to the oncoming straight-through Car C", correct: true }
    ]

  },
  {
    question: "On which side of the road should you drive?",
    answers: [
      { text: "The right side at all times.", correct: false },
      { text: "The left side, unless directed otherwise by police or road markings.", correct: true },
      { text: "Either side, depending on traffic flow.", correct: false },
      { text: "The center of the road for better visibility.", correct: false }
    ]
  },
  {
    question: "What should you avoid doing when driving?",
    answers: [
      { text: "Cutting corners or crossing continuous lines.", correct: true },
      { text: "Using turn signals at intersections.", correct: false },
      { text: "Driving on the left side of the road.", correct: false },
      { text: "Maintaining a safe following distance.", correct: false }
    ]
  },
  {
    question: "How should you position your vehicle when meeting oncoming traffic on narrow mat roads?",
    answers: [
      { text: "Keep your right-hand wheels on the right-hand gravelled shoulder.", correct: false },
      { text: "Keep your left-hand wheels on the left-hand gravelled shoulder.", correct: true },
      { text: "Drive in the center of the road.", correct: false },
      { text: "Stop completely until the oncoming vehicle passes.", correct: false }
    ]
  },
  {
    question: "What is the recommended method to maintain a safe following distance?",
    answers: [
      { text: "Stay one car length behind the vehicle in front.", correct: false },
      { text: "Use the 2-second rule.", correct: true },
      { text: "Follow as closely as possible to avoid gaps.", correct: false },
      { text: "Maintain a fixed distance of 10 meters.", correct: false }
    ]
  },
  {
    question: "What is the correct procedure for changing lanes?",
    answers: [
      { text: "Signal first, then check mirrors and blind spots.", correct: false },
      { text: "Change lanes quickly without signaling.", correct: false },
      { text: "Follow the Mirror - Blind Spot - Signal - Manoeuvre drill.", correct: true },
      { text: "Check mirrors only and then change lanes.", correct: false }
    ]
  },
  {
    question: "On a road with two or more lanes in the same direction, when should you move to the right lane?",
    answers: [
      { text: "When driving at a slower speed.", correct: false },
      { text: "Only when overtaking or intending to turn right.", correct: true },
      { text: "When following another vehicle closely.", correct: false },
      { text: "At all times to maintain flow.", correct: false }
    ]
  },
  {
    question: "What should you do when approaching blind rises?",
    answers: [
      { text: "Speed up to clear the rise quickly.", correct: false },
      { text: "Keep well left on blind rises.", correct: true },
      { text: "Drive in the center of the road.", correct: false },
      { text: "Sound your horn repeatedly.", correct: false }
    ]
  
  },
  {
    question: "What does the 'Know, Slow, Show and Go' technique refer to?",
    answers: [
      { text: "A method for parking at intersections.", correct: false },
      { text: "A defensive driving technique for intersections.", correct: true },
      { text: "A rule for overtaking on highways.", correct: false },
      { text: "A guideline for signaling in traffic circles.", correct: false }
    ]
 

  },
  {
    question: "What should you do if dazzled by the headlights of an oncoming vehicle at night?",
    answers: [
      { text: "Flash your headlights repeatedly to retaliate.", correct: false },
      { text: "Increase your speed to pass quickly.", correct: false },
      { text: "Cast your eyes slightly to the left and slow down or stop if necessary.", correct: true },
      { text: "Close your eyes until the vehicle passes.", correct: false }
    ]
},
  {
    question: "What does this road sign mean?",
    image: "images/no_overtaking.png",
    answers: [
      { text: "No stopping or parking allowed", correct: false },
      { text: "No entry for private vehicles", correct: false },
      { text: "Overtaking is prohibited", correct: true },
      { text: "Two-lane road ahead", correct: false }
    ]
  },
  {
    question: "What does this road sign indicate?",
    image: "images/no_bicycles.png",
    answers: [
      { text: "Cyclists must use the left lane", correct: false },
      { text: "Bicycles are allowed only during daylight", correct: false },
      { text: "No entry for bicycles", correct: true },
      { text: "Mandatory bicycle route", correct: false }
    ]

   },
   {
    question: "What does this road sign indicate?",
    image: "images/no_pedestrians.png", 
    answers: [
      { text: "Pedestrian zone ahead", correct: false },
      { text: "No walking during night hours", correct: false },
      { text: "Pedestrians prohibited", correct: true },
      { text: "Pedestrian crossing ahead", correct: false }
    ]
  },
  {
    question: "What does this road sign indicate?",
    image: "images/height_limit.png",
    answers: [
      { text: "Maximum length of 4.42 meters", correct: false },
      { text: "Minimum clearance of 4.42 meters", correct: false },
      { text: "Vehicles higher than 4.42 meters prohibited", correct: true },
      { text: "Weight limit of 4.42 tons", correct: false }
    ]

  },
  {
    question: "How can you remind another driver to dip their headlights at night?",
    answers: [
      { text: "Sound your horn loudly.", correct: false },
      { text: "Quickly flick your lights up and down once.", correct: true },
      { text: "Turn off your headlights briefly.", correct: false },
      { text: "Flash your hazard lights.", correct: false }
    ]

  },
  {
    question: "When may an ALV occupy more than one lane?",
    answers: [
      { text: "Only at night", correct: false },
      { text: "Only in towns", correct: false },
      { text: "Due to its dimensions or load", correct: true },
      { text: "When not under escort", correct: false }
    ]
 
  },
  {
    question: "What is true about trailers in terms of road rules?",
    answers: [
      { text: "They are not considered vehicles", correct: false },
      { text: "They follow different rules", correct: false },
      { text: "They follow the same rules as other vehicles", correct: true },
      { text: "They are exempt from safety laws", correct: false }
    ]

  },
  {
    question: "What is required if passengers are carried in an open goods vehicle?",
    answers: [
      { text: "They may stand if they hold on tightly", correct: false },
      { text: "They must be under strict control and remain seated", correct: true },
      { text: "Only children may ride", correct: false },
      { text: "They must sit on the edge", correct: false }
    ]
  },
  {
    question: "What is required at a 4-way or 3-way stop?",
    answers: [
      { text: "Proceed if no one is hooting", correct: false },
      { text: "Move after checking right only", correct: false },
      { text: "Wait for vehicles that stopped before you to go first", correct: true },
      { text: "Flash your headlights to go first", correct: false }
    ]
},
 {
  question: "What does this warning sign indicate to road users?",
  image: "images/barrier_ahead.png",
  answers: [
    { text: "No entry is allowed for all vehicles.", correct: false },
    { text: "There is a cattle grid ahead.", correct: false },
    { text: "The roadway ahead may be closed by a gate." , correct: true }
  ]

  },
  {
    question: "On which side of the road do we drive cars in Zimbabwe?",
    answers: [
      { text: "On the right side of the road", correct: false },
      { text: "On the left side of the road", correct: true },
      { text: "On a clear lane provided they're two lanes", correct: false },
      { text: "On an appropriate lane", correct: false },
      { text: "After a Kombi", correct: false }
    ]
 },
 {
  question: "Car B is turning left into the main road while Car A is approaching in the near lane. What is the correct action?",
  image: "images/t_intersection_left_turn_merge.png",
  answers: [
    { text: "Car B may turn left and immediately cross to the far lane ahead of A", correct: false },
    { text: "Car B must yield to Car A, enter the nearest (left) lane, and merge only when safe", correct: true },
    { text: "Car A must stop and give way because Car B is on its right", correct: false },
    { text: "Both vehicles may enter at the same time if Car B indicates", correct: false }
     ]
 },
  {
    question: "What light is necessary for a motorcycle at night?",
    answers: [
      { text: "A blue tail light.", correct: false },
      { text: "A red tail light.", correct: true },
      { text: "A yellow front light.", correct: false },
      { text: "A green tail light.", correct: false }
    ]
  },
  {
    question: "What front light is required for a motorcycle at night?",
    answers: [
      { text: "A white light.", correct: true },
      { text: "A red light.", correct: false },
      { text: "A blue light.", correct: false },
      { text: "A yellow light.", correct: false }
    ]
  },
  {
    question: "What is required to legally drive a vehicle in Zimbabwe?",
    answers: [
      { text: "A valid Zimbabwean or recognized Driver's Licence.", correct: true },
      { text: "A temporary permit from any country.", correct: false },
      { text: "A motorcycle license only.", correct: false },
      { text: "No license is needed for short trips.", correct: false }
    ]
  },
  {
    question: "What is the minimum age to obtain a Zimbabwean Driver's Licence?",
    answers: [
      { text: "14 years.", correct: false },
      { text: "16 years.", correct: true },
      { text: "18 years.", correct: false },
      { text: "21 years.", correct: false }
    ]
  },
  {
    question: "What additional requirements must Public Service Vehicle (PSV) drivers meet?",
    answers: [
      { text: "They need a special helmet.", correct: false },
      { text: "They must meet specific additional requirements.", correct: true },
      { text: "They need a motorcycle license only.", correct: false },
      { text: "They must have a learner’s permit.", correct: false }
    ]
  },
  {
    question: "What must you acquire if you do not have a full Driver's Licence but want to drive?",
    answers: [
      { text: "A temporary insurance policy.", correct: false },
      { text: "A Learner's Driver's Licence.", correct: true },
      { text: "A Public Service Vehicle permit.", correct: false },
      { text: "A vehicle registration certificate.", correct: false }
    ]
  },
  {
    question: "Under what condition can a learner driver operate certain vehicles without supervision?",
    answers: [
      { text: "If the vehicle has only one seat for the driver.", correct: true },
      { text: "If the vehicle is under 350cc.", correct: false },
      { text: "If the vehicle is insured.", correct: false },
      { text: "If the vehicle is used during daylight.", correct: false }
    ]
  },
  {
    question: "What must a vehicle display if driven by someone with a Learner's Driver's Licence?",
    answers: [
      { text: "A visible L-Plate of prescribed dimensions and colors.", correct: true },
      { text: "A red warning flag.", correct: false },
      { text: "A green sticker on the windshield.", correct: false },
      { text: "A blue license plate.", correct: false }
    ]
  },
  {
    question: "What is required for a vehicle to be legally driven on the road?",
    answers: [
      { text: "It must be painted in a specific color.", correct: false },
      { text: "It must be registered, licensed, and insured against death and injury to third parties.", correct: true },
      { text: "It must have a loud horn.", correct: false },
      { text: "It must have a valid parking permit.", correct: false }
    ]
  },
  {
    question: "What must you ensure about your vehicle before driving?",
    answers: [
      { text: "It must have a full fuel tank.", correct: false },
      { text: "It must be roadworthy.", correct: true },
      { text: "It must have new tires.", correct: false },
      { text: "It must be washed and clean.", correct: false }
    ]
},
{
  question: "At this Y-junction, both cars (A and B) intend to turn left. Which car should go LAST?",
  image: "images/y_junction_left_turns.png",
  answers: [
    { text: "Car A (on the main road)", correct: false },
    { text: "They can turn together if both signal", correct: false },
    { text: "Car B (approaching from the GIVE WAY side road)", correct: true },
    { text: "Either car — first to indicate goes last", correct: false }
  ]

  },
  {
    question: "When is it unsafe to drive a vehicle?",
    answers: [
      { text: "When you are physically or mentally unfit.", correct: true },
      { text: "When the vehicle is low on fuel.", correct: false },
      { text: "When driving in light rain.", correct: false },
      { text: "When the vehicle is new.", correct: false }
    ]
  },
  {
    question: "What should you avoid when driving?",
    answers: [
      { text: "Driving under the influence of alcohol or drugs that impair judgment.", correct: true },
      { text: "Driving during the day.", correct: false },
      { text: "Using turn signals.", correct: false },
      { text: "Checking mirrors regularly.", correct: false }
    ]
  },
  {
    question: "What should you check for before setting your vehicle in motion?",
    answers: [
      { text: "The weather conditions.", correct: false },
      { text: "Obstructions, particularly children and small animals/pets, around and under the vehicle.", correct: true },
      { text: "The radio settings.", correct: false },
      { text: "The tire pressure.", correct: false }
    ]
  },
  {
    question: "Who is allowed to drive a vehicle without a full Driver's Licence?",
    answers: [
      { text: "Anyone under 16 years old.", correct: false },
      { text: "A learner driver under supervision or on specific vehicles.", correct: true },
      { text: "Only Public Service Vehicle drivers.", correct: false },
      { text: "Anyone with a foreign license.", correct: false }
    ]
  },
  {
    question: "How far must you stop from the track at a level crossing if required?",
    answers: [
      { text: "At least 1 metre away from the track.", correct: false },
      { text: "Exactly 5 metres away from the track.", correct: false },
      { text: "At least 3 metres away from the track.", correct: true },
      { text: "Directly behind the train.", correct: false }
    ]
  },
  {
    question: "When is it safe to drive onto a level crossing?",
    answers: [
      { text: "When a train is visible in the distance.", correct: false },
      { text: "Only after the lights turn green.", correct: false },
      { text: "Only when the road is clear.", correct: true },
      { text: "When another car has driven through.", correct: false }
    ]
  },
  {
    question: "What should you never attempt at a level crossing?",
    answers: [
      { text: "Wait for the train to pass.", correct: false },
      { text: "Race a train to the crossing.", correct: true },
      { text: "Stop 3 metres from the track.", correct: false },
      { text: "Look both ways.", correct: false }
    ]
  },
  {
    question: "What must you do at a level crossing with multiple tracks if a train has stopped?",
    answers: [
      { text: "Proceed quickly after the train stops.", correct: false },
      { text: "Look and listen for other hidden trains.", correct: true },
      { text: "Follow the train closely.", correct: false },
      { text: "Ignore the second track.", correct: false }
    ]
  },
  {
    question: "What is important to remember where there are double tracks?",
    answers: [
      { text: "There is only ever one train.", correct: false },
      { text: "Trains cannot use both tracks.", correct: false },
      { text: "Watch out for more than one train.", correct: true },
      { text: "It is safe once one train passes.", correct: false }
    ]
  },
  {
    question: "Which class includes regulatory, warning, and guidance signs?",
    answers: [
      { text: "Class III", correct: false },
      { text: "Class II", correct: false },
      { text: "Class I", correct: true },
      { text: "Class IV", correct: false }
    ]
  },
  {
    question: "What type of markings are included in Class II?",
    answers: [
      { text: "Reflective markings only.", correct: false },
      { text: "Regulatory, warning, and guidance markings.", correct: true },
      { text: "Only pedestrian markings.", correct: false },
      { text: "Traffic signals.", correct: false }
    ]
  },
  {
    question: "What is the primary purpose of regulatory signs?",
    answers: [
      { text: "To suggest possible routes.", correct: false },
      { text: "To warn of temporary hazards.", correct: false },
      { text: "To provide mandatory instructions.", correct: true },
      { text: "To offer scenic directions.", correct: false }
    ]
  },
  {
    question: "Which class includes traffic signals?",
    answers: [
      { text: "Class I", correct: false },
      { text: "Class II", correct: false },
      { text: "Class III", correct: true },
      { text: "Class IV", correct: false }
    ]
  },
  {
    question: "What do warning signals in Class III indicate?",
    answers: [
      { text: "Speed zones only.", correct: false },
      { text: "Impending danger or hazards.", correct: true },
      { text: "Directions to town centres.", correct: false },
      { text: "Overtaking rules.", correct: false }
    ]

  },
  {
    question: "What is a key requirement for ensuring a motorcycle is safe to ride at night?",
    answers: [
      { text: "It must have a loud horn.", correct: false },
      { text: "It must have both a red tail light and a white front light.", correct: true },
      { text: "It must have a green reflex reflector.", correct: false },
      { text: "It must have a speedometer light.", correct: false }
    ]


  },
  {
    question: "When is it appropriate to use your vehicle’s horn?",
    answers: [
      { text: "To greet other drivers.", correct: false },
      { text: "To express frustration in traffic.", correct: false },
      { text: "For safety purposes only.", correct: true },
      { text: "To signal your arrival at a destination.", correct: false }
    ]
  },
  {
    question: "Is it permissible to push a vehicle using another vehicle?",
    answers: [
      { text: "Yes, if the vehicles are under 1 ton.", correct: false },
      { text: "No, it is not allowed.", correct: true },
      { text: "Yes, if done at low speeds.", correct: false },
      { text: "No, unless approved by a police officer.", correct: false }
    ]
  },
  {
    question: "When must you have your headlights on while driving?",
    answers: [
      { text: "Between 5:30pm and 6:30am.", correct: true },
      { text: "Only when visibility is poor.", correct: false },
      { text: "Between 6:00pm and 6:00am.", correct: false },
      { text: "Only when driving on highways.", correct: false }
    ]
 },
  {
    question: "At an uncontrolled intersection, which vehicles must you give precedence to?",
    answers: [
      { text: "Vehicles approaching from your left.", correct: false },
      { text: "Vehicles approaching from your right.", correct: true },
      { text: "Vehicles traveling at a higher speed.", correct: false },
      { text: "Vehicles with larger sizes.", correct: false }
    ]
  },
  {
    question: "What must you do when approaching a junction controlled by traffic light signals?",
    answers: [
      { text: "Stop only on the red light.", correct: false },
      { text: "Follow the traffic light signals unless a police officer directs otherwise.", correct: true },
      { text: "Ignore the signals if no vehicles are present.", correct: false },
      { text: "Stop on green and go on red.", correct: false }
    ]
  },
  {
    question: "When can you proceed at a junction controlled by traffic lights?",
    answers: [
      { text: "On the red light.", correct: false },
      { text: "On the amber light.", correct: false },
      { text: "On the green light.", correct: true },
      { text: "On both red and green lights.", correct: false }
    ]
  },
  {
    question: "Is it permissible to turn right in front of oncoming traffic?",
    answers: [
      { text: "Yes, if you signal early.", correct: false },
      { text: "No, you must not turn right in front of oncoming traffic.", correct: true },
      { text: "Yes, if the oncoming traffic is slow.", correct: false },
      { text: "No, unless the road is a single lane.", correct: false }
    ]
  },
  {
    question: "What is the rule regarding overtaking at a junction?",
    answers: [
      { text: "You may overtake if the road is clear.", correct: false },
      { text: "You must not overtake at a junction.", correct: true },
      { text: "You can overtake on the left side only.", correct: false },
      { text: "You can overtake if signaled by a police officer.", correct: false }
    ]
  },
  {
    question: "What must you always do regarding road rules and regulations?",
    answers: [
      { text: "Obey them only when police are present.", correct: false },
      { text: "Always obey all road rules and regulations.", correct: true },
      { text: "Follow them only on highways.", correct: false },
      { text: "Ignore them if traffic is light.", correct: false }
    ]
  },
  {
    question: "What is required regarding seatbelt usage?",
    answers: [
      { text: "Wear a seatbelt only when driving at high speeds.", correct: false },
      { text: "Ensure only the driver wears a seatbelt.", correct: false },
      { text: "Always wear your seatbelt and ensure passengers wear theirs where available.", correct: true },
      { text: "Wear a seatbelt only on long journeys.", correct: false }
    ]
  },
  {
    question: "What must be done to ensure the pillion or carrier on a motorcycle is secure?",
    answers: [
      { text: "It should be loosely attached for flexibility.", correct: false },
      { text: "It should be firmly fixed in position.", correct: true },
      { text: "It can be removed during short trips.", correct: false },
      { text: "It should only be fixed for long journeys.", correct: false }
    ]
  },
  {
    question: "How should the saddle of a motorcycle be adjusted?",
    answers: [
      { text: "It should be left at the factory setting.", correct: false },
      { text: "It should be properly adjusted to suit the rider.", correct: true },
      { text: "It should be raised to the maximum height.", correct: false },
      { text: "It should be lowered for all riders.", correct: false }
    ]
  },
  {
    question: "What is required for the handlebars of a motorcycle?",
    answers: [
      { text: "They should be adjustable but not secured.", correct: false },
      { text: "They should be properly adjusted and secure.", correct: true },
      { text: "They can be loose for better control.", correct: false },
      { text: "They should be replaced regularly.", correct: false }
    ]
  },
  {
    question: "Which of the following must a motorcycle have?",
    answers: [
      { text: "Indicators, a stop light, and a blue reflex reflector.", correct: false },
      { text: "Indicators, a stop light, and a red reflex reflector.", correct: true },
      { text: "A green tail light and indicators.", correct: false },
      { text: "A stop light and a white reflex reflector.", correct: false }
    ]
  },
  {
    question: "What is required for a motorcycle with an engine capacity of 350 cubic centimetres or more?",
    answers: [
      { text: "It must have a speed limiter.", correct: false },
      { text: "It must be fitted with crash bars.", correct: true },
      { text: "It must have a dual exhaust system.", correct: false },
      { text: "It must have a larger fuel tank.", correct: false }
    ]

  },
  {
    question: "When is it appropriate to use your vehicle’s horn?",
    answers: [
      { text: "To greet other drivers.", correct: false },
      { text: "To express frustration in traffic.", correct: false },
      { text: "For safety purposes only.", correct: true },
      { text: "To signal your arrival at a destination.", correct: false }
    ]
  },
  {
    question: "Is it permissible to push a vehicle using another vehicle?",
    answers: [
      { text: "Yes, if the vehicles are under 1 ton.", correct: false },
      { text: "No, it is not allowed.", correct: true },
      { text: "Yes, if done at low speeds.", correct: false },
      { text: "No, unless approved by a police officer.", correct: false }
    ]
  },
  {
    question: "When must you have your headlights on while driving?",
    answers: [
      { text: "Between 5:30pm and 6:30am.", correct: true },
      { text: "Only when visibility is poor.", correct: false },
      { text: "Between 6:00pm and 6:00am.", correct: false },
      { text: "Only when driving on highways.", correct: false }
    ]
  },
  {
    question: "At an uncontrolled intersection, which vehicles must you give precedence to?",
    answers: [
      { text: "Vehicles approaching from your left.", correct: false },
      { text: "Vehicles approaching from your right.", correct: true },
      { text: "Vehicles traveling at a higher speed.", correct: false },
      { text: "Vehicles with larger sizes.", correct: false }
    ]
  },
  {
    question: "What must you do when approaching a junction controlled by traffic light signals?",
    answers: [
      { text: "Stop only on the red light.", correct: false },
      { text: "Follow the traffic light signals unless a police officer directs otherwise.", correct: true },
      { text: "Ignore the signals if no vehicles are present.", correct: false },
      { text: "Stop on green and go on red.", correct: false }
    ]
  },
  {
    question: "When can you proceed at a junction controlled by traffic lights?",
    answers: [
      { text: "On the red light.", correct: false },
      { text: "On the amber light.", correct: false },
      { text: "On the green light.", correct: true },
      { text: "On both red and green lights.", correct: false }
    ]
  },
  {
    question: "Is it permissible to turn right in front of oncoming traffic?",
    answers: [
      { text: "Yes, if you signal early.", correct: false },
      { text: "No, you must not turn right in front of oncoming traffic.", correct: true },
      { text: "Yes, if the oncoming traffic is slow.", correct: false },
      { text: "No, unless the road is a single lane.", correct: false }
    ]
  },
  {
    question: "What is the rule regarding overtaking at a junction?",
    answers: [
      { text: "You may overtake if the road is clear.", correct: false },
      { text: "You must not overtake at a junction.", correct: true },
      { text: "You can overtake on the left side only.", correct: false },
      { text: "You can overtake if signaled by a police officer.", correct: false }
    ]
  },
  {
    question: "What must you always do regarding road rules and regulations?",
    answers: [
      { text: "Obey them only when police are present.", correct: false },
      { text: "Always obey all road rules and regulations.", correct: true },
      { text: "Follow them only on highways.", correct: false },
      { text: "Ignore them if traffic is light.", correct: false }
    ]
  },
  {
    question: "What is required regarding seatbelt usage?",
    answers: [
      { text: "Wear a seatbelt only when driving at high speeds.", correct: false },
      { text: "Ensure only the driver wears a seatbelt.", correct: false },
      { text: "Always wear your seatbelt and ensure passengers wear theirs where available.", correct: true },
      { text: "Wear a seatbelt only on long journeys.", correct: false }
    ]
  },
  {
    question: "What must be done to ensure the pillion or carrier on a motorcycle is secure?",
    answers: [
      { text: "It should be loosely attached for flexibility.", correct: false },
      { text: "It should be firmly fixed in position.", correct: true },
      { text: "It can be removed during short trips.", correct: false },
      { text: "It should only be fixed for long journeys.", correct: false }
    ]
  },
  {
    question: "How should the saddle of a motorcycle be adjusted?",
    answers: [
      { text: "It should be left at the factory setting.", correct: false },
      { text: "It should be properly adjusted to suit the rider.", correct: true },
      { text: "It should be raised to the maximum height.", correct: false },
      { text: "It should be lowered for all riders.", correct: false }
    ]
  },
  {
    question: "What is required for the handlebars of a motorcycle?",
    answers: [
      { text: "They should be adjustable but not secured.", correct: false },
      { text: "They should be properly adjusted and secure.", correct: true },
      { text: "They can be loose for better control.", correct: false },
      { text: "They should be replaced regularly.", correct: false }
    ]
  },
  {
    question: "Which of the following must a motorcycle have?",
    answers: [
      { text: "Indicators, a stop light, and a blue reflex reflector.", correct: false },
      { text: "Indicators, a stop light, and a red reflex reflector.", correct: true },
      { text: "A green tail light and indicators.", correct: false },
      { text: "A stop light and a white reflex reflector.", correct: false }
    ]
  },
  {
    question: "What is required for a motorcycle with an engine capacity of 350 cubic centimetres or more?",
    answers: [
      { text: "It must have a speed limiter.", correct: false },
      { text: "It must be fitted with crash bars.", correct: true },
      { text: "It must have a dual exhaust system.", correct: false },
      { text: "It must have a larger fuel tank.", correct: false }
    ]
  },
  {
    question: "What light is necessary for a motorcycle at night?",
    answers: [
      { text: "A blue tail light.", correct: false },
      { text: "A red tail light.", correct: true },
      { text: "A yellow front light.", correct: false },
      { text: "A green tail light.", correct: false }
    ]

 },
  {
    question: "What must you check after a collision?",
    answers: [
      { text: "Whether your vehicle is still drivable.", correct: false },
      { text: "Whether anyone involved has been killed or injured.", correct: true },
      { text: "Whether the road is clear for other traffic.", correct: false },
      { text: "Whether your insurance documents are in order.", correct: false }
    ]
  },
  {
    question: "If someone is injured in a collision, what are you required to do?",
    answers: [
      { text: "Leave the scene to get help.", correct: false },
      { text: "Give all the help you can.", correct: true },
      { text: "Wait for emergency services without assisting.", correct: false },
      { text: "Move the injured person to a safer location.", correct: false }
    ]
  },
  {
    question: "What should you do if someone has been killed in a collision?",
    answers: [
      { text: "Take reasonable steps to guard the corpse.", correct: true },
      { text: "Immediately leave the scene to report it.", correct: false },
      { text: "Move the body to the side of the road.", correct: false },
      { text: "Cover the body with a blanket and leave.", correct: false }
    ]
  },
  {
    question: "What information must you provide to someone with reasonable grounds after a collision?",
    answers: [
      { text: "Your driver’s license number and insurance details.", correct: false },
      { text: "Your name, address, and those of the vehicle’s owner.", correct: true },
      { text: "Your vehicle’s registration number only.", correct: false },
      { text: "Your contact number and email address.", correct: false }
    ]
  },
  {
    question: "If you cannot provide your particulars at the collision scene, what must you do?",
    answers: [
      { text: "Report the accident to a Police Station or officer within 48 hours.", correct: false },
      { text: "Report the accident to a Police Station or officer as soon as practicable, within 24 hours.", correct: true },
      { text: "Inform your insurance company within 24 hours.", correct: false },
      { text: "Post about the accident on social media for public awareness.", correct: false }
    ]
 },
  {
    question: "What must you do when approaching a pedestrian crossing at a road junction?",
    answers: [
      { text: "Speed up to clear the crossing quickly.", correct: false },
      { text: "Give precedence to pedestrians crossing or intending to cross.", correct: true },
      { text: "Sound your horn to warn pedestrians.", correct: false },
      { text: "Ignore the crossing if no pedestrians are present.", correct: false }
    ]
  },
  {
    question: "What is a zebra-type crossing?",
    answers: [
      { text: "A crossing with traffic lights at a road junction.", correct: false },
      { text: "A crossing with alternate wide stripes of black and white.", correct: true },
      { text: "A crossing controlled by a police officer.", correct: false },
      { text: "A crossing with no pedestrian priority.", correct: false }
    ]
  },
  {
    question: "What should you do at a zebra-type crossing when a pedestrian is crossing or intending to cross?",
    answers: [
      { text: "Slow down but continue driving.", correct: false },
      { text: "Stop and give precedence to the pedestrian.", correct: true },
      { text: "Sound your horn to alert the pedestrian.", correct: false },
      { text: "Pass the pedestrian if they are moving slowly.", correct: false }
    ]
  },
  {
    question: "What does the text say about holding a communication device while driving?",
    answers: [
      { text: "It is allowed if used hands-free.", correct: false },
      { text: "It is permitted only in emergencies.", correct: false },
      { text: "You must not hold any communication device while driving.", correct: true },
      { text: "It is allowed if driving below 40 km/h.", correct: false }
    ]
  },
  {
    question: "What is the maximum distance allowed between two vehicles when towing?",
    answers: [
      { text: "2 metres.", correct: false },
      { text: "4 metres.", correct: true },
      { text: "6 metres.", correct: false },
      { text: "8 metres.", correct: false }
    ]

 },
  {
    question: "When should you use fog lights?",
    answers: [
      { text: "Only during daytime", correct: false },
      { text: "Only in dry weather", correct: false },
      { text: "When visibility is poor, and turn them off when it improves", correct: true },
      { text: "At all times while driving", correct: false }
    ]
  },
  {
    question: "What should you do at a 'Road Works Ahead' sign?",
    image: "images/road_works_ahead.png",
    answers: [
      { text: "Ignore it if no workers are seen", correct: false },
      { text: "Drive faster to get past it quickly", correct: false },
      { text: "Look for more signs and obey them", correct: true },
      { text: "Change lanes immediately", correct: false }
    ]
  },
  {
    question: "How should you behave near cyclists at road works?",
    answers: [
      { text: "Pass closely to avoid debris", correct: false },
      { text: "Speed past quickly", correct: false },
      { text: "Take extra care as they may skid", correct: true },
      { text: "Ignore them unless they fall", correct: false }
    ]
},
{
  question: "What does this road sign indicate?",
  image: "images/single_carriageway.png", 
  answers: [
    { text: "flyover bridge ahead", correct: false },
    { text: "single carriageway freeway begins", correct: true },
    { text: "Tunnel ahead", correct: false }
  ]

  },
  {
    question: "What should you do when lanes are restricted due to road works?",
    answers: [
      { text: "Merge in turn", correct: true },
      { text: "Speed up and overtake", correct: false },
      { text: "Stop and wait until cleared", correct: false },
      { text: "Drive through cones if necessary", correct: false }
    ]
  },
  {
    question: "What is the correct response to slow-moving traffic at road works?",
    answers: [
      { text: "Tailgate closely", correct: false },
      { text: "Keep a safe following distance", correct: true },
      { text: "Weave through gaps", correct: false },
      { text: "Honk until they move", correct: false }
    ]
 },
{
  question: "This sign indicates:",
  image: "images/headlights_mandatory.png",
  answers: [
    { text: "High-beam headlights only beyond this point", correct: false },
    { text: "Switch on headlights (use dipped beam) — lights must be used", correct: true },
    { text: "Parking lights permitted in this area", correct: false },
    { text: "Headlight testing station ahead", correct: false }
     ]
  },
  {
    question: "What should you avoid at road works?",
    answers: [
      { text: "Using mirrors", correct: false },
      { text: "Staying in your lane", correct: false },
      { text: "Driving through areas marked by cones", correct: true },
      { text: "Slowing down", correct: false }
    ]
  },
  {
    question: "Why is it important to concentrate on the road at road works?",
    answers: [
      { text: "To impress road workers", correct: false },
      { text: "To avoid crashing into obstructions or vehicles", correct: true },
      { text: "To avoid getting dirty", correct: false },
      { text: "Because signs are decorative", correct: false }
    ]
  },
  {
    question: "What should you do immediately after a vehicle breakdown?",
    answers: [
      { text: "Leave the vehicle on the road and walk away.", correct: false },
      { text: "Get the vehicle off the road, if possible, and warn other traffic.", correct: true },
      { text: "Turn off all lights and wait for help.", correct: false },
      { text: "Drive slowly to the nearest repair shop.", correct: false }
    ]
  },
  {
    question: "How can you warn other traffic during a breakdown?",
    answers: [
      { text: "By honking your horn repeatedly.", correct: false },
      { text: "By using hazard warning lights and breakdown warning triangles.", correct: true },
      { text: "By waving a cloth out of the window.", correct: false },
      { text: "By placing rocks around the vehicle.", correct: false }
    ]
  },
  {
    question: "What should you avoid when passing the scene of an incident or collision?",
    answers: [
      { text: "Speeding up to pass quickly.", correct: false },
      { text: "Being distracted or slowing down unnecessarily.", correct: true },
      { text: "Using your hazard lights.", correct: false },
      { text: "Stopping to offer help.", correct: false }
    ]
  },
  {
    question: "What is the purpose of the Code mentioned in the text?",
    answers: [
      { text: "To regulate vehicle maintenance standards.", correct: false },
      { text: "To promote safe and responsible behaviour on the road.", correct: true },
      { text: "To enforce speed limits.", correct: false },
      { text: "To outline insurance requirements.", correct: false }
    ]
  },
  {
    question: "What is the first action you are obliged to take if involved in a collision?",
    answers: [
      { text: "Call your insurance company.", correct: false },
      { text: "Stop immediately.", correct: true },
      { text: "Take photos of the scene.", correct: false },
      { text: "Move the vehicle to a safer location.", correct: false }
    ]

   },
  {
    question: "Which of the following should you NOT do to a casualty?",
    answers: [
      { text: "Reassure them", correct: false },
      { text: "Give them food", correct: true },
      { text: "Comfort them", correct: false },
      { text: "Keep them warm", correct: false }
    ]
  },
  {
    question: "What is the first step of DRABC in first aid?",
    answers: [
      { text: "Airway", correct: false },
      { text: "Response", correct: false },
      { text: "Danger", correct: true },
      { text: "Breathing", correct: false }
    ]
  },
  {
    question: "When should you use fog lights?",
    answers: [
      { text: "Only during daytime", correct: false },
      { text: "Only in dry weather", correct: false },
      { text: "When visibility is poor, and turn them off when it improves", correct: true },
      { text: "At all times while driving", correct: false }
    ]
  },
  {
    question: "What should you do at a 'Road Works Ahead' sign?",
    answers: [
      { text: "Ignore it if no workers are seen", correct: false },
      { text: "Drive faster to get past it quickly", correct: false },
      { text: "Look for more signs and obey them", correct: true },
      { text: "Change lanes immediately", correct: false }
    ]
  },
  {
    question: "How should you behave near cyclists at road works?",
    answers: [
      { text: "Pass closely to avoid debris", correct: false },
      { text: "Speed past quickly", correct: false },
      { text: "Take extra care as they may skid", correct: true },
      { text: "Ignore them unless they fall", correct: false }
    ]
  },
  {
    question: "What should you do when lanes are restricted due to road works?",
    answers: [
      { text: "Merge in turn", correct: true },
      { text: "Speed up and overtake", correct: false },
      { text: "Stop and wait until cleared", correct: false },
      { text: "Drive through cones if necessary", correct: false }
    ]
  },
  {
    question: "What is the correct response to slow-moving traffic at road works?",
    answers: [
      { text: "Tailgate closely", correct: false },
      { text: "Keep a safe following distance", correct: true },
      { text: "Weave through gaps", correct: false },
      { text: "Honk until they move", correct: false }
    ]
  },
  {
    question: "What should you avoid at road works?",
    answers: [
      { text: "Using mirrors", correct: false },
      { text: "Staying in your lane", correct: false },
      { text: "Driving through areas marked by cones", correct: true },
      { text: "Slowing down", correct: false }
    ]
  },
  {
    question: "Why is it important to concentrate on the road at road works?",
    answers: [
      { text: "To impress road workers", correct: false },
      { text: "To avoid crashing into obstructions or vehicles", correct: true },
      { text: "To avoid getting dirty", correct: false },
      { text: "Because signs are decorative", correct: false }
    ]
  },
  {
    question: "What should you do to comfort a road casualty?",
    answers: [
      { text: "Give them water", correct: false },
      { text: "Remove their helmet", correct: false },
      { text: "Warm and reassure them", correct: true },
      { text: "Move them off the road", correct: false }
    ]
  },
  {
    question: "Which of the following should you NOT do to a casualty?",
    answers: [
      { text: "Reassure them", correct: false },
      { text: "Give them food", correct: true },
      { text: "Comfort them", correct: false },
      { text: "Keep them warm", correct: false }
    ]
  },
  {
    question: "What is the first step of DRABC in first aid?",
    answers: [
      { text: "Airway", correct: false },
      { text: "Response", correct: false },
      { text: "Danger", correct: true },
      { text: "Breathing", correct: false }
    ]


 },
  {
    question: "What is your obligation if you're involved in a collision?",
    answers: [
      { text: "Take photos", correct: false },
      { text: "Stop immediately and assist the injured", correct: true },
      { text: "Ignore it if there’s no damage", correct: false },
      { text: "Wait for someone else to act first", correct: false }
    ]
  },
  {
    question: "If someone is killed in a collision, what must you do?",
    answers: [
      { text: "Drive to the nearest hospital", correct: false },
      { text: "Guard the body and alert authorities", correct: true },
      { text: "Leave the scene quietly", correct: false },
      { text: "Move the body into your car", correct: false }
    ]
  },
  {
    question: "What information must you give after a collision?",
    answers: [
      { text: "Your birthday only", correct: false },
      { text: "Vehicle registration only", correct: false },
      { text: "Name, address and vehicle owner's info", correct: true },
      { text: "Nothing unless police arrive", correct: false }
    ]
  },
  {
    question: "If you don’t give your details at the scene, what must you do?",
    answers: [
      { text: "Forget about it", correct: false },
      { text: "Report it to the police within 24 hours", correct: true },
      { text: "Call your mechanic", correct: false },
      { text: "Return to the scene the next day", correct: false }
    ]
},
 {
  question: "What does this warning sign indicate to road users?",
  image: "images/rail_crossing_ahead.png",
  answers: [
    { text: "There are trains ahead.", correct: false },
    { text: "It warns road users that a railway crossing is ahead.", correct: true },
    { text: "It warns of speeding trains ahead.", correct: false }
  ]

  },
  {
    question: "How soon must a collision be reported to police if you didn’t provide details at the scene?",
    answers: [
      { text: "Within a week", correct: false },
      { text: "Within 12 hours", correct: false },
      { text: "Immediately or within 24 hours", correct: true },
      { text: "Only if someone asks", correct: false }
    ]
  },
  {
    question: "Who must you give your name and address to after a collision?",
    answers: [
      { text: "Only the police", correct: false },
      { text: "Any person with reasonable grounds to ask", correct: true },
      { text: "Bystanders", correct: false },
      { text: "Everyone present", correct: false }
    ]
  },
  {
    question: "What is one goal of the Highway Code?",
    answers: [
      { text: "To encourage fast driving", correct: false },
      { text: "To regulate petrol prices", correct: false },
      { text: "To promote safe and responsible behaviour", correct: true },
      { text: "To ban motorcycles", correct: false }
    ]
  },
  {
    question: "What should you do to comfort a road casualty?",
    answers: [
      { text: "Give them water", correct: false },
      { text: "Remove their helmet", correct: false },
      { text: "Warm and reassure them", correct: true },
      { text: "Move them off the road", correct: false }
    ]


 },
  {
    question: "When should you give the stop signal?",
    answers: [
      { text: "After stopping", correct: false },
      { text: "Just before you park", correct: false },
      { text: "When you feel like it", correct: false },
      { text: "Well in advance of stopping", correct: true }
    ]
 },
  {
    question: "What is the first thing you should do if your vehicle breaks down?",
    answers: [
      { text: "Push it into traffic", correct: false },
      { text: "Get it off the road if possible", correct: true },
      { text: "Call your friends", correct: false },
      { text: "Abandon it without warning", correct: false }
    ]
  },
  {
    question: "What should you use to warn other traffic of a breakdown?",
    answers: [
      { text: "Loud music", correct: false },
      { text: "Your horn only", correct: false },
      { text: "Hazard lights and warning triangles", correct: true },
      { text: "Nothing, just leave the car", correct: false }
    ]
  },
  {
    question: "What should you avoid doing when passing an incident or collision?",
    answers: [
      { text: "Slow down to take a closer look", correct: false },
      { text: "Stop and ask questions", correct: false },
      { text: "Take a photo", correct: false },
      { text: "Being distracted or slowing down unnecessarily", correct: true }
    ]


 },
  {
    question: "When is it acceptable to stop or park a vehicle suddenly?",
    answers: [
      { text: "When you see a nice parking spot", correct: false },
      { text: "To pick up a passenger", correct: false },
      { text: "In an emergency only", correct: true },
      { text: "At a yield sign", correct: false }
    ]
  },
  {
    question: "Where is it unsafe to park your vehicle?",
    answers: [
      { text: "Opposite stationary vehicles", correct: true },
      { text: "At a shopping mall", correct: false },
      { text: "At a parking meter", correct: false },
      { text: "On your driveway", correct: false }
    ]
  },
  {
    question: "What is NOT a safe parking practice?",
    answers: [
      { text: "Using the handbrake", correct: false },
      { text: "Leaving the engine running while unattended", correct: true },
      { text: "Parking off-road", correct: false },
      { text: "Taking precautions to prevent movement", correct: false }
    ]
  },
  {
    question: "What must you do before exiting your vehicle?",
    answers: [
      { text: "Ensure engine is off", correct: false },
      { text: "Open the door instantly", correct: false },
      { text: "Check that it is stationary and safe to exit", correct: true },
      { text: "Wave to pedestrians", correct: false }
    ]
  },
  {
    question: "From which side should you exit the vehicle?",
    answers: [
      { text: "Right side", correct: false },
      { text: "Driver's side regardless of traffic", correct: false },
      { text: "Nearest side to traffic", correct: false },
      { text: "Nearside (left) door", correct: true }
    ]

  },
  {
    question: "Where should racing vehicles be confined to?",
    answers: [
      { text: "City roads", correct: false },
      { text: "Highways", correct: false },
      { text: "Public roads", correct: false },
      { text: "A racing circuit", correct: true }
    ]
  },
  {
    question: "What must racing vehicles do on public roads?",
    answers: [
      { text: "Drive freely without rules", correct: false },
      { text: "Obey the same rules as other vehicles", correct: true },
      { text: "Be escorted by police", correct: false },
      { text: "Always drive in the fast lane", correct: false }
    ]

  },
  {
    question: "What should you do if you start to feel sleepy on a night drive?",
    answers: [
      { text: "Open the window and keep going", correct: false },
      { text: "Turn on the radio loudly", correct: false },
      { text: "Pull off the road, stop and rest", correct: true },
      { text: "Drink water and continue", correct: false }
    ]
  },
  {
    question: "What should you do in foggy weather conditions?",
    answers: [
      { text: "Only use park lights", correct: false },
      { text: "Use fog lights and switch them off when visibility improves", correct: true },
      { text: "Drive with high beams on", correct: false },
      { text: "Stop in the middle of the road", correct: false }
    ]
  },
  {
    question: "In sun-glare conditions, what is the best action?",
    answers: [
      { text: "Speed up to clear the glare", correct: false },
      { text: "Look directly into the sun", correct: false },
      { text: "Use visors and sunglasses, and slow down if needed", correct: true },
      { text: "Close your eyes for a moment", correct: false }
    ]
  },
  {
    question: "What is a danger of carrying too many passengers?",
    answers: [
      { text: "Better fuel efficiency", correct: false },
      { text: "Increased control of the vehicle", correct: false },
      { text: "It may cramp the driver and overload the vehicle", correct: true },
      { text: "Faster acceleration", correct: false }
    ]
  },
  {
    question: "Where should passengers NOT ride on a vehicle?",
    answers: [
      { text: "On the seats", correct: false },
      { text: "On the bumper or mudguards", correct: true },
      { text: "In the back seat", correct: false },
      { text: "In the boot", correct: false }
    ]
},
  {
    question: "When is it mandatory to wear a safety belt in a vehicle?",
    answers: [
      { text: "Only on highways", correct: false },
      { text: "Only if the driver requests", correct: false },
      { text: "At all times, if fitted, unless exempted medically", correct: true },
      { text: "Only during police checks", correct: false }
    ]
  },
  {
    question: "What is the correct action regarding child restraints in a vehicle?",
    answers: [
      { text: "Use only when travelling at night", correct: false },
      { text: "Use only in the front seat", correct: false },
      { text: "Use wherever fitted", correct: true },
      { text: "Use only for children under 2 years", correct: false }
    ]
  },
  {
    question: "What should you do with litter in a vehicle?",
    answers: [
      { text: "Throw it out the window discreetly", correct: false },
      { text: "Leave it under the seat", correct: false },
      { text: "Dispose of it properly after disembarking", correct: true },
      { text: "Give it to the driver to throw away", correct: false }
    ]
  },
  {
    question: "Which of these is a correct passenger behavior?",
    answers: [
      { text: "Hang out of the window", correct: false },
      { text: "Take over the steering wheel", correct: false },
      { text: "Remain seated and avoid distracting the driver", correct: true },
      { text: "Shout directions to the driver", correct: false }
    ]
  },
  {
    question: "Where should long-distance bus passengers never be?",
    answers: [
      { text: "Near the emergency exit", correct: false },
      { text: "Standing in the aisle", correct: true },
      { text: "Next to the window", correct: false },
      { text: "In the front row", correct: false }
    ]
  },
  {
    question: "What is the rule for disembarking from a vehicle?",
    answers: [
      { text: "Only on the driver's side", correct: false },
      { text: "While vehicle is in motion", correct: false },
      { text: "On the left side, when stationary", correct: true },
      { text: "From any door quickly", correct: false }
    ]
  },
  {
    question: "What is true about heavy vehicles and stopping distance?",
    answers: [
      { text: "They stop like light cars", correct: false },
      { text: "They need less room to stop", correct: false },
      { text: "They require more space to stop due to mass", correct: true },
      { text: "They stop instantly with trailers", correct: false }
    ]
  },
  {
    question: "What is the legal limit for the number of trailers a vehicle can tow?",
    answers: [
      { text: "1", correct: false },
      { text: "2", correct: false },
      { text: "3", correct: true },
      { text: "4", correct: false }
    ]
  },
  {
    question: "When towing a drawbar, what must be installed?",
    answers: [
      { text: "Warning lights", correct: false },
      { text: "Roof racks", correct: false },
      { text: "Safety chains", correct: true },
      { text: "Spare wheels", correct: false }
    ]
  },
  {
    question: "How should loads be carried on vehicles?",
    answers: [
      { text: "Balanced only on the roof", correct: false },
      { text: "Unsecured but within space", correct: false },
      { text: "Secured and not sticking out dangerously", correct: true },
      { text: "Over the bonnet", correct: false }
    ]
  },
  {
    question: "Which vehicles must display gross and net mass in kg?",
    answers: [
      { text: "Private sedans", correct: false },
      { text: "Motorbikes", correct: false },
      { text: "Commercial and pick-up trucks", correct: true },
      { text: "All personal vehicles", correct: false }
    ]
  },
  {
    question: "Where must haulage trucks NOT go unless authorized?",
    answers: [
      { text: "Residential streets", correct: false },
      { text: "Rural roads", correct: false },
      { text: "Central Business District (CBD)", correct: true },
      { text: "Industrial sites", correct: false }
    ]
  },
  {
    question: "Where are heavy vehicles prohibited from parking?",
    answers: [
      { text: "In driveways", correct: false },
      { text: "Under bridges", correct: false },
      { text: "On verges and residential roads", correct: true },
      { text: "At tollgates", correct: false }
    ]
  },
  {
    question: "If parking a heavy vehicle along a highway, it must be:",
    answers: [
      { text: "Half on the shoulder", correct: false },
      { text: "With hazard lights only", correct: false },
      { text: "Completely off the road", correct: true },
      { text: "Beside another truck", correct: false }
    ]
  },
  {
    question: "Improperly loaded heavy vehicles may:",
    answers: [
      { text: "Improve speed", correct: false },
      { text: "Save fuel", correct: false },
      { text: "Cause swerving, snaking or loss of control", correct: true },
      { text: "Increase tire life", correct: false }
    ]
},
  {
    question: "What should you do when your heavy vehicle breaks down?",
    answers: [
      { text: "Leave it unattended until morning", correct: false },
      { text: "Attend to it as soon as possible", correct: true },
      { text: "Park it across the road", correct: false },
      { text: "Call a friend to tow it without signals", correct: false }
    ]
  },
  {
    question: "What must heavy vehicles carrying dangerous goods display?",
    answers: [
      { text: "A red warning triangle", correct: false },
      { text: "Special horns", correct: false },
      { text: "Appropriate hazard labels", correct: true },
      { text: "Flashing green lights", correct: false }
    ]
  },
  {
    question: "What reflective equipment is required for heavy vehicles?",
    answers: [
      { text: "Only rear red reflectors", correct: false },
      { text: "Only white reflectors on front", correct: false },
      { text: "Chevron at rear, white at front, yellow at sides", correct: true },
      { text: "Any visible tape", correct: false }
    ]
  },
  {
    question: "Where should red reflective triangles be placed during a breakdown?",
    answers: [
      { text: "10 meters from the vehicle", correct: false },
      { text: "Exactly 100 meters away", correct: false },
      { text: "30–50 meters in front and behind on the same side of the road", correct: true },
      { text: "On the opposite side of the road", correct: false }
    ]
  },
  {
    question: "What are heavy vehicles required to have for height indication?",
    answers: [
      { text: "Headlights", correct: false },
      { text: "Mirrors", correct: false },
      { text: "Height markers at front and rear", correct: true },
      { text: "Roof reflectors", correct: false }
    ]
  },
  {
    question: "What is true about abnormal load vehicles (ALVs)?",
    answers: [
      { text: "Can operate freely at night", correct: false },
      { text: "Require no escorts", correct: false },
      { text: "Must not operate between 6 p.m. and 6 a.m.", correct: true },
      { text: "Do not require labeling", correct: false }
    ]
  },
  {
    question: "What must an abnormal load vehicle display?",
    answers: [
      { text: "Blue flashing lights", correct: false },
      { text: "Hazard symbols only", correct: false },
      { text: "'ABNORMAL LOAD' signs, red flags, amber beacons", correct: true },
      { text: "Nothing if escorted", correct: false }
    ]
  },
  {
    question: "How should an abnormal load vehicle be driven?",
    answers: [
      { text: "In the slow lane only", correct: false },
      { text: "On the shoulder", correct: false },
      { text: "In the center, occupying more than one lane", correct: true },
      { text: "Between cars", correct: false }
    ]
  },
  {
    question: "When can you overtake an ALV?",
    answers: [
      { text: "When you feel confident", correct: false },
      { text: "Immediately on seeing it", correct: false },
      { text: "Only when rear escort signals or road ahead is clear", correct: true },
      { text: "After flashing your headlights", correct: false }
    ]
 },
  {
    question: "Why should you avoid driving in front of an ALV on a steep descent?",
    answers: [
      { text: "To enjoy a better view", correct: false },
      { text: "To prevent blocking its speed", correct: false },
      { text: "Because its load may push it forward", correct: true },
      { text: "Because it moves slowly", correct: false }
    ]
  },
  {
    question: "What should you do when you see an ALV escort?",
    answers: [
      { text: "Speed up and overtake it", correct: false },
      { text: "Drive in front of it", correct: false },
      { text: "Pull off the road and let it pass", correct: true },
      { text: "Follow it closely", correct: false }
    ]
},
{
  question: "What does this road marking mean?",
  image: "images/NoOvertaking.png", 
  answers: [
    { text: "reduce speed", correct: false },
    { text: "no over taking", correct: true },
    { text: "keep to the extreme left side of the road", correct: false }
  ]

  },
  {
    question: "What is the role of an escort vehicle?",
    answers: [
      { text: "To guide pedestrians", correct: false },
      { text: "To enforce road tolls", correct: false },
      { text: "To alert road users of an ALV", correct: true },
      { text: "To inspect licenses", correct: false }
    ]
  },
  {
    question: "What warning does an escort vehicle display?",
    answers: [
      { text: "STOP IMMEDIATELY", correct: false },
      { text: "HAZARD AHEAD", correct: false },
      { text: "ABNORMAL LOAD VEHICLE AHEAD", correct: true },
      { text: "ROAD CLOSED", correct: false }
    ]
  },
  {
    question: "When seeing an escort on a blind rise, what should you do?",
    answers: [
      { text: "Accelerate", correct: false },
      { text: "Pull into the right lane", correct: false },
      { text: "Slow down and prepare to pull off", correct: true },
      { text: "Stop immediately on the spot", correct: false }
    ]
},
 {
  question: "What does this warning sign indicate to road users?",
  image: "images/farm_animals.png",
  answers: [
    { text: "It warns of a dip tank nearby.", correct: false },
    { text: "It warns road users of the possible presence of farm animals.", correct: true },
    { text: "It warns drivers of wild animals crossing the road ahead.", correct: false }
  ]

  },
  {
    question: "When a state motorcade approaches on a single-lane road, what must you do?",
    answers: [
      { text: "Speed up to clear the lane", correct: false },
      { text: "Halt at the extreme left of the road", correct: true },
      { text: "Move to the center of the road", correct: false },
      { text: "Ignore unless siren is on", correct: false }
    ]
  },
  {
    question: "What should you do when stopped at a controlled intersection as a state motorcade approaches?",
    answers: [
      { text: "Proceed if your light turns green", correct: false },
      { text: "Make way immediately", correct: false },
      { text: "Stay put until instructed or motorcade passes", correct: true },
      { text: "Flash your lights and proceed", correct: false }
    ]
  },
  {
    question: "What should you do if you're in the left lane of a two-lane road and hear a state motorcade siren?",
    answers: [
      { text: "Move into the right lane", correct: false },
      { text: "Stop at a safe position at the extreme left", correct: true },
      { text: "Speed ahead of the motorcade", correct: false },
      { text: "Signal left and stay in motion", correct: false }
    ]
  },
  {
    question: "Are general road rules applicable to abnormal load vehicles?",
    answers: [
      { text: "Always apply", correct: false },
      { text: "Never apply", correct: false },
      { text: "Do not apply as escort instructions take precedence", correct: true },
      { text: "Apply only at intersections", correct: false }
    ]
},
  {
    question: "What should you NOT do when a State Motorcade is approaching?",
    answers: [
      { text: "Pull over safely", correct: false },
      { text: "Stop in a dangerous position like a bridge", correct: true },
      { text: "Signal your intention to stop", correct: false },
      { text: "Remain stationary until it passes", correct: false }
    ]
  },
  {
    question: "What must you do for emergency vehicles using flashing lights and sirens?",
    answers: [
      { text: "Maintain your speed", correct: false },
      { text: "Race them to the next stop", correct: false },
      { text: "Move aside and stop until they pass", correct: true },
      { text: "Flash your headlights at them", correct: false }
    ]

},
  {
    question: "What is the maximum distance allowed between two vehicles being towed?",
    answers: [
      { text: "3 metres", correct: false },
      { text: "2 metres", correct: false },
      { text: "4 metres", correct: true },
      { text: "No restriction", correct: false }
    ]
  },
  {
    question: "When is it acceptable to blow your horn?",
    answers: [
      { text: "When annoyed", correct: false },
      { text: "To greet another driver", correct: false },
      { text: "Only for safety purposes", correct: true },
      { text: "To signal you're overtaking", correct: false }
    ]
  },
  {
    question: "Are you allowed to push a vehicle using another vehicle?",
    answers: [
      { text: "Yes, if there's no other option", correct: false },
      { text: "Only in emergencies", correct: false },
      { text: "No, it's not permitted", correct: true },
      { text: "Yes, but only on private roads", correct: false }
    ]
  },
  {
    question: "What time must headlights be used at night?",
    answers: [
      { text: "6.00pm to 6.00am", correct: false },
      { text: "5.30pm to 6.30am", correct: true },
      { text: "7.00pm to 5.00am", correct: false },
      { text: "Only when it's dark", correct: false }
    ]
  },
  {
    question: "What should you do if dazzled by oncoming headlights?",
    answers: [
      { text: "Retaliate with full beam", correct: false },
      { text: "Close your eyes briefly", correct: false },
      { text: "Cast your eyes slightly to the left and slow down", correct: true },
      { text: "Look straight into the light", correct: false }
    ]
  },
  {
    question: "What should you avoid using at night while driving?",
    answers: [
      { text: "Headlights", correct: false },
      { text: "Night vision aids not prescribed", correct: true },
      { text: "Windshield wipers", correct: false },
      { text: "Dashboard lights", correct: false }
    ]

  },
  {
    question: "What should you do before changing lanes to overtake?",
    answers: [
      { text: "Ensure road ahead is clear, signal, and check speed of vehicle ahead", correct: true },
      { text: "Only check side mirrors", correct: false },
      { text: "Hoot and accelerate", correct: false },
      { text: "Move quickly without signalling", correct: false }
    ]
},
{
  question: "What does this warning sign indicate?",
  image: "images/narrow_bridge_sign.png",
  answers: [
    { text: "Warns of a narrow bridge ahead", correct: true },
    { text: "Warns of a grid ahead", correct: false },
    { text: "Warns of a side road ahead", correct: false }
  ]
    
 },
{
  question: "This warning sign indicates:",
  image: "images/warning_motor_gate.png",
  answers: [
    { text: "Cattle grid across the roadway ahead", correct: false },
    { text: "Motor gate across the roadway ahead — slow down and proceed with caution", correct: true },
    { text: "Level crossing without barriers", correct: false },
    { text: "Roadworks with temporary metal plates", correct: false }
    ]

  },
  {
    question: "When should you dip your lights while driving at night?",
    answers: [
      { text: "Only for animals on the road", correct: false },
      { text: "Only for oncoming traffic", correct: false },
      { text: "For oncoming traffic, the vehicle ahead, traffic officers, and well-lit areas", correct: true },
      { text: "Never dip your lights at night", correct: false }
    ]
  },
  {
    question: "What is the purpose of using park lights at night?",
    answers: [
      { text: "To save battery", correct: false },
      { text: "To see better", correct: false },
      { text: "So others can see you", correct: true },
      { text: "To avoid using headlights", correct: false }
    ]

 },
  {
    question: "When should you signal left in a traffic circle?",
    answers: [
      { text: "As you enter the circle", correct: false },
      { text: "When you're halfway around", correct: false },
      { text: "Right after you pass the exit before the one you want", correct: true },
      { text: "Only if someone is behind you", correct: false }
    ]
  },
  {
    question: "When is overtaking on the right permitted?",
    answers: [
      { text: "Always, if the road is wide", correct: false },
      { text: "Only on single-lane roads", correct: false },
      { text: "Only when the driver ahead signals a right turn or multiple lanes exist", correct: true },
      { text: "During traffic jams only", correct: false }
    ]
  },
  {
    question: "Is overtaking allowed on the road shoulders?",
    answers: [
      { text: "Yes, when traffic is slow", correct: false },
      { text: "Yes, to avoid congestion", correct: false },
      { text: "No, it's prohibited", correct: true },
      { text: "Only for motorcycles", correct: false }
    ]
},
 {
  question: "This sign warns of:",
  image: "images/crosswinds_sign.png",
  answers: [
    { text: "Strong crosswinds across the roadway ahead ", correct: true },
    { text: "An airport nearby with low-flying aircraft", correct: false },
    { text: "A winding road ahead (series of bends)", correct: false },
    { text: "A slippery road surface due to rain or ice", correct: false }
  ]

 },
  {
    question: "What must you do at a pedestrian crossing at a road junction?",
    answers: [
      { text: "Drive quickly before pedestrians step on", correct: false },
      { text: "Yield only to vehicles", correct: false },
      { text: "Yield to any pedestrian within the crossing", correct: true },
      { text: "Hoot and proceed", correct: false }
    ]
  },
  {
    question: "What is the rule at zebra-type pedestrian crossings?",
    answers: [
      { text: "Slow down only if pedestrians are present", correct: false },
      { text: "Stop and give precedence to any pedestrian intending to cross", correct: true },
      { text: "Hoot to warn pedestrians", correct: false },
      { text: "Proceed if you're in a hurry", correct: false }
    ]
 },
  {
    question: "What is the purpose of a 'No crossing' road marking?",
    image: "images/no_crossing.png",
    answers: [
      { text: "To allow overtaking from any side", correct: false },
      { text: "To indicate that vehicles must not cross or be on the right side of the marking", correct: true },
      { text: "To separate lanes going in the same direction", correct: false }
    ]
  },
  {
    question: "When is a 'No crossing' marking used?",
    image: "images/no_crossing.png",
    answers: [
      { text: "Only at intersections", correct: false },
      { text: "Between lanes of traffic travelling in opposite directions", correct: true },
      { text: "At parking zones only", correct: false }
    ]
  },
  {
    question: "Which of the following actions is prohibited by a 'No crossing' marking?",
    image: "images/no_crossing.png",
    answers: [
      { text: "Stopping on the left side of the road", correct: false },
      { text: "Driving with headlights off", correct: false },
      { text: "Crossing the marking or driving on its right side", correct: true }
    ]

  },
  {
    question: "Can you use a communication device while driving?",
    answers: [
      { text: "Yes, for short calls", correct: false },
      { text: "Only if it's urgent", correct: false },
      { text: "No, it is not allowed", correct: true },
      { text: "Only when stopped at traffic lights", correct: false }
    ]
  },
  {
    question: "When towing a vehicle, the towed vehicle's net mass must be:",
    answers: [
      { text: "More than the towing vehicle", correct: false },
      { text: "Less than or equal to the towing vehicle", correct: true },
      { text: "Any weight is acceptable", correct: false },
      { text: "Equal to the gross mass of towing vehicle", correct: false }
    ]

},
{
question: "What is the correct action at a traffic circle?",
    answers: [
      { text: "Accelerate to enter", correct: false },
      { text: "Give precedence to traffic entering", correct: false },
      { text: "Give precedence to traffic already circulating", correct: true },
      { text: "Stop and then go", correct: false }
    ]
  },
  {
    question: "When should you signal left in a traffic circle?",
    answers: [
      { text: "As you enter the circle", correct: false },
      { text: "When you're halfway around", correct: false },
      { text: "Right after you pass the exit before the one you want", correct: true },
      { text: "Only if someone is behind you", correct: false }
    ]
},
  {
    question: "What does the Code say about signals given by others when overtaking?",
    answers: [
      { text: "They should always be trusted", correct: false },
      { text: "They are necessary before overtaking", correct: false },
      { text: "They do not relieve you of your responsibility to overtake safely", correct: true },
      { text: "They give you the right of way", correct: false },
    ]
},
  {
    question: "What must you check just before moving into the right lane to overtake?",
    answers: [
      { text: "The vehicle’s fuel level", correct: false },
      { text: "Your speedometer", correct: false },
      { text: "Your blind spot", correct: true },
      { text: "The time", correct: false },
    ]
},
  {
    question: "What should you do after overtaking and getting ahead of the vehicle?",
    answers: [
      { text: "Brake suddenly and return to the left lane", correct: false },
      { text: "Ease gently back into the left lane", correct: true },
      { text: "Stay in the right lane", correct: false },
      { text: "Signal left and stop", correct: false },
    ]
 },
  {
    question: "What must you do before changing lanes to overtake?",
    answers: [
      { text: "Signal and immediately move over", correct: false },
      { text: "Check your rear-view mirror", correct: true },
      { text: "Ensure the road ahead is clear and you’ve taken all necessary precautions", correct: false },
      { text: "Wait until another car overtakes you first", correct: false },
    ]
},
  {
    question: "Why should you not move to the left or right in anticipation of overtaking?",
    answers: [
      { text: "It’s not necessary in slow traffic", correct: false },
      { text: "It can cause confusion or danger to other road users", correct: true },
      { text: "It saves fuel", correct: false },
      { text: "It's only a problem at night", correct: false },
      
    ]
},
  {
    question: "Before attempting to overtake, what must you consider about the vehicle ahead?",
    answers: [
      { text: "Its colour", correct: false },
      { text: "The number of passengers", correct: false },
      { text: "Its speed", correct: true },
      { text: "Its engine size", correct: false },
      
    ]
},
  {
    question: "What should you do to alert the driver ahead that you intend to overtake?",
    answers: [
      { text: "Flash your lights rapidly", correct: false },
      { text: "Move out slightly to the right", correct: false },
      { text: "Use a clear signal to warn them", correct: true },
      { text: "Accelerate suddenly", correct: false },
      
    ]


 },
  {
    question: "When entering a major road from a minor road, what should you do?",
    answers: [
      { text: "Continue without stopping, as you have the right of way", correct: false },
      { text: "Give precedence to all cross traffic on the major road", correct: true },
      { text: "Slow down but do not stop, unless traffic is heavy", correct: false },
      { text: "Only yield to pedestrians crossing the minor road", correct: false },
      { text: "Stop completely and wait for a green light before merging", correct: false }
    ]
},
  {
    question: "What does the left edge line marking indicate to a driver?",
    image: "images/left_edge_line.png", // Ensure this image is available
    answers: [
      { text: "That they may drive over it to overtake", correct: false },
      { text: "The left boundary of the roadway that must not be crossed", correct: true },
      { text: "A pedestrian crossing zone", correct: false }
    ]
  },
  {
    question: "What action is prohibited by the left edge line marking?",
    image: "images/left_edge_line.png", // Same image reference
    answers: [
      { text: "Driving on the right side of the road", correct: false },
      { text: "Driving to the left of or across the marking", correct: true },
      { text: "Using headlights at night", correct: false }
    ]
},
 {
  question: "What does this road sign warn drivers about?",
  image: "images/stop_sign_ahead.png",
  answers: [
    { text: "A yield (give way) sign ahead", correct: false },
    { text: "A stop sign ahead", correct: true },
    { text: "A pedestrian crossing ahead", correct: false }
  ]
},
 {
  question: "This sign warns of...",
  image: "images/wild_animals_ahead.png",
  answers: [
    { text: "Warning of antelope ahead", correct: false },
    { text: "Wild animals crossing or moving ahead", correct: true },
    { text: "Farm animals grazing nearby", correct: false }
  ]

},
 {
  question: "What does this warning sign mean?",
  image: "images/pedestrians_ahead.png", 
  answers: [
    { text: "Warns a road user of the possible presence of pedestrians ahead.", correct: true },
    { text: "Warns of pedestrian crossing.", correct: false },
    { text: "Warns of a designated school zone where children must cross.", correct: false }
  ]
},
 {
    question: "What does this road sign mean?",
    image: "images/yield_sign.png",
    answers: [
      { text: "Warns a road user of the presence of a yield sign ahead", correct: true },
      { text: "Indicates that the driver must come to a complete stop", correct: false },
      { text: "Warns of a four-way intersection ahead", correct: false }
    ]

 },
  {
    question: "What should you do when an emergency vehicle approaches with a siren or flashing lights?",
    answers: [
      { text: "Speed up to get out of the way", correct: false },
      { text: "Move out of its course and stop", correct: true },
      { text: "Ignore it if you're late", correct: false },
      { text: "Continue driving normally", correct: false },
    ]
 },
  {
    question: "What is the correct action if you hear a siren but cannot see the emergency vehicle?",
    answers: [
      { text: "Stop immediately in your lane", correct: false },
      { text: "Give precedence to all cross traffic on the major road", correct: false },
      { text: "Accelerate to stay ahead", correct: false },
      { text: "Stay alert, move out of the way, and prepare to stop", correct: true },
      { text: "Ignore it unless directed by police", correct: false }
    ]

 },
  {
    question: "Under normal conditions, on which side should you overtake another vehicle?",
    answers: [
      { text: "On the left", correct: false },
      { text: "On the right", correct: true },
      { text: "On the shoulder", correct: false },
      { text: "In the emergency lane", correct: false },
    ]

 },
  {
    question: "When is it permissible to overtake on the left?",
    answers: [
      { text: "When you are in a hurry", correct: false },
      { text: "When the driver ahead is turning left", correct: false },
      { text: "When there are two or more lanes on your side or the driver ahead is turning right", correct: true },
      { text: "When traffic is moving slowly", correct: false },
    ]
},
  {
    question: "What should you avoid when overtaking on the left under permissive circumstances?",
    answers: [
      { text: "Using your turn signal", correct: false },
      { text: "Driving slowly", correct: false },
      { text: "Encroaching on the shoulder or an occupied lane", correct: true },
      { text: "Honking at the other driver", correct: false },
      
    ]
},
  {
    question: "What must you always ensure before overtaking another vehicle?",
    answers: [
      { text: "That you have more horsepower", correct: false },
      { text: "That you can do so safely without endangering anyone", correct: true },
      { text: "That you overtake quickly", correct: false },
      { text: "That you are driving above the speed limit", correct: false },
      
    ]
},
  {
    question: "What do the rules say about overtaking near road junctions?",
    answers: [
      { text: "Overtaking is encouraged to clear the junction quickly", correct: false },
      { text: "You can overtake if you flash your lights", correct: false },
      { text: "None of the permissive conditions exempt you from following the rules at junctions", correct: true },
      { text: "You can overtake if traffic is light", correct: false },
      
    ]


 },
  {
    question: "When should you remain stationary for an emergency vehicle?",
    answers: [
      { text: "Until it’s 100 metres away", correct: false },
      { text: "Until it stops next to you", correct: false },
      { text: "Until all emergency vehicles have passed", correct: true },
      { text: "Only at night", correct: false },
    ]
},
  {
    question: "Which of the following vehicles has priority over other traffic when using a siren or flashing beacon?",
    answers: [
      { text: "A delivery truck", correct: false },
      { text: "A fire engine", correct: true },
      { text: "A taxi with hazard lights", correct: false },
      { text: "A school bus", correct: false },
      
    ]

  },
  {
    question: "When approaching an uncontrolled intersection, to whom must you give way?",
    answers: [
      { text: "To vehicles approaching from your left", correct: false },
      { text: "To pedestrians only", correct: false },
      { text: "To any vehicle approaching from your right, unless the intersection is controlled by signs, lights, or a police officer", correct: true },
      { text: "To vehicles already in the intersection, regardless of direction", correct: false },
      { text: "To any vehicle that arrives at the same time as you", correct: false }
    ]
  },
  {
    question: "What is the correct rule for entering a box junction?",
    answers: [
      { text: "Enter as long as the traffic light is green", correct: false },
      { text: "Enter and wait inside until space clears", correct: false },
      { text: "Only enter if your exit road or lane is clear", correct: true },
      { text: "Enter if you see a gap on the other side", correct: false },
      { text: "Enter quickly to avoid blocking vehicles behind", correct: false }
    ]
  },
  {
    question: "When is it safe to overtake another vehicle?",
    answers: [
      { text: "Only when there is no oncoming traffic and it's safe to do so", correct: true },
      { text: "When there is oncoming traffic but enough space", correct: false },
      { text: "At any time if you're in a hurry", correct: false },
      { text: "While approaching a blind curve", correct: false },
      { text: "Just after a traffic light turns green", correct: false }
    ]
},
 {
  question: "What do two flashing red signals below a stop sign at a railway crossing indicate?",
  image: "images/red_flashing_signal.png",
  answers: [
    { text: "the driver must stop and wait until the signals stop flashing and it is safe to proceed", correct: true },
    { text: "The crossing is clear, and the driver may proceed with caution", correct: false },
    { text: "The driver should accelerate quickly to clear the tracks before the train arrives", correct: false },
    { text: "The signals are for pedestrian warning only and do not apply to vehicles", correct: false }
  ]

  },
  {
    question: "Which of the following is true when approaching an intersection without signs, traffic lights, or a police officer?",
    answers: [
      { text: "You should always stop regardless of traffic", correct: false },
      { text: "You must give way to vehicles approaching from your right", correct: true },
      { text: "You only give way to kombis", correct: false },
      { text: "You may proceed first if you flash your headlights", correct: false },
      { text: "You have the right of way if you're going straight ahead", correct: false }
    ]
  },
  {
    question: "What should you do if your side of the road is divided into marked traffic lanes?",
    answers: [
      { text: "Drive across lanes frequently to get ahead", correct: false },
      { text: "Use any lane that has fewer cars", correct: false },
      { text: "Choose the correct lane for your route and stay in it unless you have a valid reason to change", correct: true },
      { text: "Keep switching lanes to stay in motion", correct: false },
      { text: "Follow the car in front, regardless of the lane", correct: false }
    ]
  },
  {
    question: "When is it safe to move your vehicle from a parking place?",
    answers: [
      { text: "As soon as the traffic light turns green", correct: false },
      { text: "When the road is clear or it's safe to do so without endangering other vehicles", correct: true },
      { text: "When you feel confident enough to drive", correct: false },
      { text: "Only after hooting to warn other drivers", correct: false },
      { text: "As long as your hazard lights are on", correct: false }
    ]
  },
  {
    question: "Where should you position your vehicle while driving slowly on the road?",
    answers: [
      { text: "In the center of the road to avoid potholes", correct: false },
      { text: "As close to the right edge as possible", correct: false },
      { text: "In any lane that feels comfortable", correct: false },
      { text: "On the left side to prepare for turns at all times", correct: false },
      { text: "As near to the left as possible, unless you're overtaking or turning right", correct: true }
    ]
  },
  {
    question: "What should you do when meeting oncoming vehicles?",
    answers: [
      { text: "Dip your lights", correct: false },
      { text: "Reduce speed and exercise extreme caution", correct: false },
      { text: "Keep well to your side of the road", correct: true },
      { text: "Slow down and switch on hazard lights", correct: false },
      { text: "Flash your lights when driving during the night", correct: false }
    ]
  },
  {
    question: "You are approaching an intersection with no traffic lights, stop signs, or police officer. A cyclist is approaching from your right. What should you do?",
    answers: [
      { text: "Proceed first because the cyclist is slower", correct: false },
      { text: "Give way only if the cyclist is moving fast", correct: false },
      { text: "Give way to the cyclist, since they are approaching from your right", correct: true },
      { text: "Proceed at the same time to avoid delay", correct: false },
      { text: "Wait only if it's a motor vehicle, not a cyclist", correct: false }
    ]
 },
  {
    question: "What must you always do regarding road regulations?",
    answers: [
      { text: "Follow them only during the day", correct: false },
      { text: "Obey them only if traffic is heavy", correct: false },
      { text: "Obey them when traffic lights are not working", correct: false },
      { text: "Always obey all road rules and regulations", correct: true }
    ]
  },
  {
    question: "When must you wear your seatbelt?",
    answers: [
      { text: "Only on highways", correct: false },
      { text: "Only when the vehicle is moving", correct: false },
      { text: "At all times", correct: true },
      { text: "Only when driving alone", correct: false }
    ]
  },
  {
    question: "Where should you drive in Zimbabwe?",
    answers: [
      { text: "On the right side", correct: false },
      { text: "On either side", correct: false },
      { text: "On the centre line", correct: false },
      { text: "On the left side", correct: true }
    ]
},
  {
    question: "What does the right edge line marking indicate to the driver?",
    image: "images/right_edge_line.png",
    answers: [
      { text: "It marks a pedestrian walkway", correct: false },
      { text: "The right boundary of the road that must not be crossed", correct: true },
      { text: "An overtaking lane", correct: false }
    ]
  },
  {
    question: "What is prohibited by the right edge line marking?",
    image: "images/right_edge_line.png",
    answers: [
      { text: "Driving on the left side of the road", correct: false },
      { text: "Driving to the right of or crossing the marking", correct: true },
      { text: "Driving below the speed limit", correct: false }
    ]

  },
  {
    question: "When is it acceptable to drive on the wrong side of the road?",
    answers: [
      { text: "When overtaking slow vehicles", correct: false },
      { text: "Only when no traffic is visible", correct: false },
      { text: "If directed by police or traffic controls", correct: true },
      { text: "When late for an appointment", correct: false }
    ]
  },
  {
    question: "What should you avoid on blind rises?",
    answers: [
      { text: "Speeding", correct: false },
      { text: "Driving in the centre", correct: false },
      { text: "Changing gears", correct: false },
      { text: "Keep well left", correct: true }
    ]
  },
  {
    question: "How should you react when meeting oncoming vehicles?",
    answers: [
      { text: "Move to the center", correct: false },
      { text: "Stop immediately", correct: false },
      { text: "Speed up to pass quickly", correct: false },
      { text: "Slow down and keep well to your side", correct: true }
    ]
  },
  {
    question: "What rule helps ensure safe following distance?",
    answers: [
      { text: "The 1-second rule", correct: false },
      { text: "The 5-metre rule", correct: false },
      { text: "The 2-second rule", correct: true },
      { text: "The 10-car rule", correct: false }
    ]
  },
  {
    question: "What is the correct sequence for changing lanes?",
    answers: [
      { text: "Signal – Mirror – Move", correct: false },
      { text: "Mirror – Signal – Blind Spot – Turn", correct: false },
      { text: "Signal – Blind Spot – Manoeuvre", correct: false },
      { text: "Mirror – Blind Spot – Signal – Manoeuvre", correct: true }
    ]
  },
  {
    question: "When should you move to the right lane on a multi-lane road?",
    answers: [
      { text: "To stop", correct: false },
      { text: "When turning left", correct: false },
      { text: "Only to overtake or turn right", correct: true },
      { text: "To allow traffic to pass on the left", correct: false }
    ]
  },
  {
    question: "How should you behave when being overtaken?",
    answers: [
      { text: "Accelerate", correct: false },
      { text: "Move to the right", correct: false },
      { text: "Maintain a constant speed and keep left", correct: true },
      { text: "Brake quickly", correct: false }
    ]
  },
  {
    question: "What must you do before entering a junction?",
    answers: [
      { text: "Check for traffic lights", correct: false },
      { text: "Ensure it is safe to do so", correct: true },
      { text: "Look for pedestrians", correct: false },
      { text: "Speed up", correct: false }
    ]
 },
  {
    question: "At an uncontrolled intersection, who must you give precedence to?",
    answers: [
      { text: "Vehicles from the left", correct: false },
      { text: "Pedestrians only", correct: false },
      { text: "Vehicles from behind", correct: false },
      { text: "Vehicles approaching from the right", correct: true }
    ]
  },
  {
    question: "Which signal must you obey at a traffic light junction?",
    answers: [
      { text: "Pedestrian gestures", correct: false },
      { text: "Police signals only", correct: false },
      { text: "Traffic light signals unless overridden by a police officer", correct: true },
      { text: "Horn honking", correct: false }
    ]
  },
  {
    question: "When is it acceptable to turn right in front of oncoming traffic?",
    answers: [
      { text: "When the light is green", correct: false },
      { text: "When traffic is moving slowly", correct: false },
      { text: "When no one is hooting", correct: false },
      { text: "Never—it is prohibited", correct: true }
    ]
  },
  {
    question: "Is overtaking at a junction allowed?",
    answers: [
      { text: "Yes, if traffic is light", correct: false },
      { text: "Only if no one is turning", correct: false },
      { text: "Yes, if you are in a hurry", correct: false },
      { text: "No, overtaking at a junction is not allowed", correct: true }
    ]
  },
  {
    question: "What does the intersection defensive driving technique stand for?",
    answers: [
      { text: "Run, Signal, Turn, Go", correct: false },
      { text: "Know, Slow, Show and Go", correct: true },
      { text: "Look, Move, Brake, Turn", correct: false },
      { text: "Stop, Roll, Signal, Accelerate", correct: false }
    ]

   },
  {
    question: "When must you wear your seatbelt?",
    answers: [
      { text: "Only on highways", correct: false },
      { text: "Only at night", correct: false },
      { text: "At all times", correct: true },
      { text: "Only during police checks", correct: false }
    ]
  },
  {
    question: "When can you drive on the wrong side of the road?",
    answers: [
      { text: "If directed by police or traffic control signs", correct: true },
      { text: "When in a hurry", correct: false },
      { text: "When overtaking", correct: false },
      { text: "On wide roads", correct: false }
    ]
  },
  {
    question: "What should you avoid doing on blind rises?",
    answers: [
      { text: "Speeding", correct: false },
      { text: "Stay well left", correct: true },
      { text: "Signal turns", correct: false },
      { text: "Sound horn loudly", correct: false }
    ]
},
  {
    question: "What does this road sign indicate?",
    image: "images/no_bicycles.png",
    answers: [
      { text: "Cyclists must use the left lane", correct: false },
      { text: "Bicycles are allowed only during daylight", correct: false },
      { text: "No entry for bicycles", correct: true },
      { text: "Mandatory bicycle route", correct: false }
    ]
  },
  {
    question: "What does this road sign mean?",
    image: "images/no_entry.png",
    answers: [
      { text: "No vehicles may exit here", correct: false },
      { text: "Road closed ahead", correct: false },
      { text: "No entry for all vehicular traffic", correct: true },
      { text: "Entry allowed for emergency vehicles only", correct: false }
    ]
  },
  {
    question: "What does this road sign indicate?",
    image: "images/mandatory_motorcycles.png",
    answers: [
      { text: "Motorcycles prohibited", correct: false },
      { text: "Motorcycle parking ahead", correct: false },
      { text: "Only motorcycles are permitted", correct: true },
      { text: "Caution: motorcycles may cross", correct: false }
    ]
  },
  {
    question: "What does this road sign indicate?",
    image: "images/speed_limit_100.png",
    answers: [
      { text: "Minimum speed must be 100 km/h", correct: false },
      { text: "Maximum speed limit is 100 km/h", correct: true },
      { text: "Recommended speed is 100 km/h", correct: false },
      { text: "Speed must be exactly 100 km/h", correct: false }
    ]
 
  },
  {
    question: "What should you do when meeting oncoming vehicles on narrow mat roads?",
    answers: [
      { text: "Drive in the centre", correct: false },
      { text: "Stop", correct: false },
      { text: "Keep your left wheels on the gravel shoulder", correct: true },
      { text: "Use hazard lights", correct: false }
    ]
  },
  {
    question: "What is the correct lane rule when travelling in multiple lanes in one direction?",
    answers: [
      { text: "Stay in the centre lane", correct: false },
      { text: "Keep left unless overtaking or turning right", correct: true },
      { text: "Always keep right", correct: false },
      { text: "Overtake on the left", correct: false }
    ]
  },
  {
    question: "When changing lanes, what is the correct sequence?",
    answers: [
      { text: "Signal – Mirror – Turn", correct: false },
      { text: "Mirror – Blind Spot – Signal – Manoeuvre", correct: true },
      { text: "Turn – Signal – Brake", correct: false },
      { text: "Speed up – Signal – Change", correct: false }
    ]
  },
  {
    question: "When should you move to the right lane?",
    answers: [
      { text: "When slowing down", correct: false },
      { text: "When overtaking or turning right", correct: true },
      { text: "When driving slowly", correct: false },
      { text: "When unsure of directions", correct: false }
    ]
  },
  {
    question: "What rule helps maintain a safe following distance?",
    answers: [
      { text: "5-metre rule", correct: false },
      { text: "2-second rule", correct: true },
      { text: "1-minute rule", correct: false },
      { text: "10-car rule", correct: false }
    ]
  },
  {
    question: "What should you do when another driver wants to overtake you?",
    answers: [
      { text: "Speed up", correct: false },
      { text: "Move left carefully and maintain steady speed", correct: true },
      { text: "Brake suddenly", correct: false },
      { text: "Block the lane", correct: false }
    ]
  },
  {
    question: "What must you NOT do at continuous lines?",
    answers: [
      { text: "Drive slowly", correct: false },
      { text: "Turn left", correct: false },
      { text: "Cross them", correct: true },
      { text: "Change gears", correct: false }
    ]
  },
  {
    question: "At a 4-way or 3-way Stop, when can you proceed?",
    answers: [
      { text: "Only after all vehicles that arrived before you have moved", correct: true },
      { text: "If you think it’s your turn", correct: false },
      { text: "If traffic is slow", correct: false },
      { text: "When the car behind hoots", correct: false }
    ]
  },
  {
    question: "What must your right-hand wheels do on strip roads?",
    answers: [
      { text: "Drive on gravel", correct: false },
      { text: "Stay on the centre line", correct: false },
      { text: "Stay on the left-hand strip", correct: true },
      { text: "Follow the left wheels", correct: false }
    ]
}, 
{
  question: "What is the purpose of a Box Junction marking?",
  image: "images/box_junction.png",
  answers: [
    { text: "To indicate a pedestrian crossing", correct: false },
    { text: "To prevent vehicles from blocking the junction", correct: true },
    { text: "To allow vehicles to park inside the box", correct: false }
  ]
},
{
  question: "When is a driver allowed to enter a Box Junction?",
  image: "images/box_junction.png",
  answers: [
    { text: "When turning left or right", correct: true },
    { text: "When waiting for a passenger", correct: false },
    { text: "When the traffic light is green regardless of traffic", correct: false }
  ]
},
{
  question: "What should a driver do if stationary vehicles are blocking the way beyond a Box Junction?",
  image: "images/box_junction.png",
  answers: [
    { text: "Enter the box and wait", correct: false },
    { text: "Sound the horn and proceed", correct: false },
    { text: "Wait outside the box until the way is clear", correct: true }
  ]

  },
  {
    question: "Before entering a junction, what must you ensure?",
    answers: [
      { text: "That no police are present", correct: false },
      { text: "That it is safe to do so", correct: true },
      { text: "That traffic lights are green", correct: false },
      { text: "That pedestrians are waiting", correct: false }
    ]

},
  {
    question: "When is it unsafe to overtake another vehicle?",
    answers: [
      { text: "When driving on a straight and clear road", correct: false },
      { text: "In the face of oncoming traffic", correct: true },
      { text: "After checking your mirrors", correct: false },
      { text: "When the road is dry", correct: false },
    ]
},
  {
    question: "What should you do if visibility is bad due to dust, rain, or smoke?",
    answers: [
      { text: "Use high beam lights and overtake", correct: false },
      { text: "Rely on the vehicle in front to guide you", correct: false },
      { text: "Avoid overtaking", correct: true },
      { text: "Drive faster to pass the bad weather area", correct: false },
    ]
},
  {
    question: "Which of the following road features makes overtaking unsafe?",
    answers: [
      { text: "A wide open road with no traffic", correct: false },
      { text: "A blind corner or blind rise", correct: true },
      { text: "A downhill slope with good visibility", correct: false },
      { text: "A long straight road", correct: false },
    ]
},
  {
    question: "Why should you avoid overtaking near a vehicle that has stopped or slowed down?",
    answers: [
      { text: "It might be refueling", correct: false },
      { text: "It might be changing lanes", correct: false },
      { text: "It may be preparing to reverse", correct: false },
      { text: "It could be letting pedestrians or other traffic pass", correct: true },
    ]
},
  {
    question: "Where is overtaking specifically prohibited due to potential traffic restrictions?",
    answers: [
      { text: "On quiet country roads", correct: false },
      { text: "At open intersections with clear visibility", correct: false },
      { text: "On or approaching bridges", correct: true },
      { text: "After making a U-turn", correct: false },
    ]
},
 {
  question: "This sign warns a road user that:",
  image: "images/motor_gate.png",
  answers: [
    { text: "A motor gate is ahead", correct: true },
    { text: "A cattle grid is ahead", correct: false },
    { text: "A railway crossing is ahead", correct: false },
  ]

  },
  {
    question: "When must you use your headlights?",
    answers: [
      { text: "Only when you're lost", correct: false },
      { text: "In bright daylight", correct: false },
      { text: "Between sunset and sunrise", correct: true },
      { text: "When overtaking only", correct: false },
      { text: "In the city", correct: false }
    ]
  },
  {
    question: "Which of the following is the correct safety practice when driving?",
    answers: [
      { text: "Overtake other vehicles quickly to save time", correct: false },
      { text: "Overtake only when oncoming traffic is visible and the road is clear", correct: false },
      { text: "Never overtake in the face of oncoming traffic", correct: true },
      { text: "Overtake at any time if you think it's safe", correct: false },
      { text: "Overtake on the inside lane regardless of traffic conditions", correct: false }
    ]
  },
  {
    question: "When are you allowed to cross from your side and encroach on the opposite side of the road?",
    answers: [
      { text: "Whenever there’s no oncoming traffic", correct: false },
      { text: "If the Police, road markings, or other traffic controls specifically require you to do so", correct: true },
      { text: "When you are running late for an appointment", correct: false },
      { text: "When overtaking at a sharp curve", correct: false },
      { text: "To avoid stopping at a red traffic light", correct: false }
    ]
  },
  {
    question: "How should you determine a safe following distance behind another vehicle?",
    answers: [
      { text: "Maintain one vehicle length for every 15 km/h of your speed", correct: true },
      { text: "Stay close enough to read the vehicle's number plate", correct: false },
      { text: "Leave a 1-metre gap regardless of speed", correct: false },
      { text: "Follow at the same speed without worrying about distance", correct: false },
      { text: "Keep flashing your lights to alert the driver ahead", correct: false }
    ]
  },
  {
    question: "What should you do before setting your vehicle in motion?",
    answers: [
      { text: "Start the engine and drive off immediately", correct: false },
      { text: "Sound the horn to alert people nearby", correct: false },
      { text: "Reverse slowly to check surroundings", correct: false },
      { text: "Look around and under the vehicle for children and animals", correct: true },
      { text: "Flash your lights to scare away animals", correct: false }
    ]
  },
  {
    question: "Never overtake:",
    answers: [
      { text: "at pedestrian crossings", correct: true },
      { text: "whilst driving at 80km/h", correct: false },
      { text: "if there is Police nearby", correct: false },
      { text: "slow moving vehicles", correct: false },
      { text: "animal driven vehicles", correct: false }
    ]
 },
  {
    question: "Is it safe to overtake vehicles on the road shoulders?",
    answers: [
      { text: "Yes, if the shoulder is clear of pedestrians and obstacles", correct: false },
      { text: "No, overtaking on the road shoulders is prohibited", correct: true },
      { text: "Yes, during daytime when visibility is good", correct: false },
      { text: "Only if the vehicle ahead signals to overtake", correct: false },
    ]

 },
  {
    question: "Where should you avoid overtaking other vehicles?",
    answers: [
      { text: "On the highway", correct: false },
      { text: "On the road shoulders", correct: true },
      { text: "On a straight road", correct: false },
      { text: "In a disgnated overtaking lane", correct: false },
    ]
  },
  {
    question: "Which class do road signs belong to?",
    answers: [
      { text: "Class I", correct: true },
      { text: "Class II", correct: false },
      { text: "Class III", correct: false }
    ]
  },
  {
    question: "Which of the following is a type of Class I road sign?",
    answers: [
      { text: "Regulatory signs", correct: true },
      { text: "Traffic light signals", correct: false },
      { text: "Hand signals", correct: false }
    ]
  },
  {
    question: "Which type of sign is included under warning signs?",
    answers: [
      { text: "Class I", correct: true },
      { text: "Class II", correct: false },
      { text: "Class III", correct: false }
    ]
  },
  {
    question: "What type of road marking is 'regulatory markings'?",
    answers: [
      { text: "Class II", correct: true },
      { text: "Class I", correct: false },
      { text: "Class III", correct: false }
    ]
  },
  {
    question: "Which of the following is NOT part of Class II road markings?",
    answers: [
      { text: "Guidance signs", correct: true },
      { text: "Warning markings", correct: false },
      { text: "Roadstuds", correct: false }
    ]
  },
  {
    question: "Which class includes traffic light signals?",
    answers: [
      { text: "Class III", correct: true },
      { text: "Class I", correct: false },
      { text: "Class II", correct: false }
    ]
  },
  {
    question: "What are hand signals classified under?",
    answers: [
      { text: "Class III: Road signals", correct: true },
      { text: "Class I: Road signs", correct: false },
      { text: "Class II: Road markings", correct: false }
    ]
  },
  {
    question: "Which of the following is NOT included under Class III?",
    answers: [
      { text: "Guidance signs", correct: true },
      { text: "Flag signals", correct: false },
      { text: "Traffic light signals", correct: false }
    ]
 

},
  {
    question: "Who is responsible for ensuring that overtaking is done safely?",
    answers: [
      { text: "Signal and immediately move over", correct: false },
      { text: "Any nearby traffic officer", correct: false },
      { text: "The driver who gives a reassuring signal", correct: false },
      { text: "The driver who is overtaking", correct: true },
    ]
},
  {
    question: "What should you do first before overtaking, once it is safe to do so?",
    answers: [
      { text: "Signal right immediately", correct: false },
      { text: "Move gradually into the proper position while checking your rear-view mirror", correct: true },
      { text: "Speed up quickly", correct: false },
      { text: "Flash your lights at the vehicle ahead", correct: false },
    ]
},
 {
  question: "What does this sign mean?",
  image: "images/non_traffic_light_crossing.png", // Ensure this image is available in your project
  answers: [
    { text: "Traffic lights not in operation.", correct: true },
    { text: "Junction with a level crossing where traffic is controlled by traffic lights.", correct: false },
    { text: "rail road level crossing ahead .", correct: false }
  ]


   },
  {
    question: "Which of the following is NOT part of the listed safety checks?",
    answers: [
      { text: "Brake condition", correct: false },
      { text: "Tyre inflation", correct: false },
      { text: "Air filter replacement", correct: true },
      { text: "Chain tension", correct: false }
    ]
  },
  {
    question: "What distance must cyclists maintain behind vehicles?",
    answers: [
      { text: "1 metre", correct: false },
      { text: "A safe following distance", correct: true },
      { text: "No distance is necessary", correct: false },
      { text: "Exactly 10 metres", correct: false }
    ]
  },
  {
    question: "Cyclists should avoid carrying items that...",
    answers: [
      { text: "Weigh over 5kg", correct: false },
      { text: "Affect balance or get tangled in wheels or chains", correct: true },
      { text: "Make noise", correct: false },
      { text: "Are brightly colored", correct: false }
    ]
  },
  {
    question: "What is the maximum passenger or load mass a cyclist can carry?",
    answers: [
      { text: "20 kg", correct: false },
      { text: "60 kg", correct: false },
      { text: "40 kg", correct: true },
      { text: "100 kg", correct: false }
    ]
  },
  {
    question: "What age restriction applies to carrying passengers on a cycle?",
    answers: [
      { text: "Over 18 years", correct: false },
      { text: "Under 12 years", correct: false },
      { text: "Cyclists under 16 must not carry passengers", correct: true },
      { text: "Over 21 years only", correct: false }
    ]
  },
  {
    question: "Loads on a cycle must NOT project more than...",
    answers: [
      { text: "45 cm to the rear", correct: false },
      { text: "60 cm in front and 90 cm behind the wheels", correct: true },
      { text: "10 cm in any direction", correct: false },
      { text: "120 cm in total", correct: false }
    ]
},
{
  question: "What does this road sign indicate?",
  image: "images/uneven_road.png",
  answers: [
    { text: "Speed bumps ahead", correct: false },
    { text: "Uneven road surface", correct: true },
    { text: "Tunnel ahead", correct: false }
  ]

  },
  {
    question: "How much can a load project to either side of a cycle's wheels?",
    answers: [
      { text: "60 cm", correct: false },
      { text: "45 cm", correct: false },
      { text: "90 cm", correct: false },
      { text: "30 cm", correct: true }
    ]
  },
  {
    question: "What should cyclists use when provided?",
    answers: [
      { text: "Vehicle lanes", correct: false },
      { text: "Cycle tracks", correct: true },
      { text: "Bus lanes", correct: false },
      { text: "Footpaths", correct: false }
    ]
  },
  {
    question: "What must be in good working condition and usable while braking?",
    answers: [
      { text: "The brakes", correct: false },
      { text: "The headlamp", correct: false },
      { text: "The bell", correct: true },
      { text: "The gear lever", correct: false }
    ]
  },
  {
    question: "Where must red reflective material be displayed?",
    answers: [
      { text: "On the handlebar", correct: false },
      { text: "On the rear mudguard near the bottom", correct: true },
      { text: "On the helmet", correct: false },
      { text: "On the seat post", correct: false }
    ]
  },
  {
    question: "What is the minimum size for uninterrupted reflective surface?",
    answers: [
      { text: "2000 sq mm", correct: false },
      { text: "5000 sq mm", correct: false },
      { text: "4000 sq mm", correct: true },
      { text: "1000 sq mm", correct: false }
    ]
  
  },
  {
    question: "What must you have to legally drive on public roads in Zimbabwe?",
    answers: [
      { text: "A certified car registration book only", correct: false },
      { text: "A valid Zimbabwean or recognised driver’s licence", correct: true },
      { text: "A police clearance certificate", correct: false },
      { text: "An insurance quote", correct: false }
    ]
},
 {
  question: "What does a flashing red light disc signal at a railway crossing indicate?",
  image: "images/railcross1.png",
  answers: [
    { text: "A train is approaching, and the driver must stop until the green disc signal is flashing", correct: true },
    { text: "The driver may proceed slowly while the red disc is flashing", correct: false },
    { text: "The flashing red disc only applies to pedestrians, not vehicles", correct: false },
    { text: "The green disc indicates danger, and the driver must stop immediately", correct: false }
  ]

  },
  {
    question: "What is true about the learner’s licence?",
    answers: [
      { text: "You can drive alone during off-peak hours", correct: false },
      { text: "It is issued before you take a traffic rules test", correct: false },
      { text: "It is valid only for motorcycles", correct: false },
      { text: "It is issued after passing a test on road rules and traffic signs", correct: true }
    ]
},
{
  question: "What does this warning sign indicate?",
  image: "images/pedestrian_crossing_warning.png",
  answers: [
    { text: "Children playing zone ahead", correct: false },
    { text: "Pedestrian crossing ahead", correct: true },
    { text: "No pedestrians allowed", correct: false }
  ]

 },
  {
    question: "What is required of the pillion or carrier on a motorcycle?",
    answers: [
      { text: "It should be detachable", correct: false },
      { text: "It should be firmly fixed in position", correct: true },
      { text: "It should have cushioning", correct: false },
      { text: "It should be collapsible", correct: false }
    ]
  },
  {
    question: "What must the motorcycle saddle be adjusted for?",
    answers: [
      { text: "Engine balance", correct: false },
      { text: "Wind resistance", correct: false },
      { text: "Rider’s comfort and fit", correct: true },
      { text: "Speed", correct: false }
    ]
  },
  {
    question: "What should be true of the motorcycle handlebars?",
    answers: [
      { text: "They must be wide enough for two hands", correct: false },
      { text: "They must be properly adjusted and secure", correct: true },
      { text: "They must have mirrors attached", correct: false },
      { text: "They must rotate freely", correct: false }
    ]
},
 {
  question: "This sign warns of:",
  image: "images/low_flying_aircraft.png",
  answers: [
    { text: "Low-flying aircraft in the area", correct: true },
    { text: "Warning of a nearby airport", correct: false },
    { text: "A winding road ahead (series of bends)", correct: false },
    { text: "A slippery road surface due to rain or ice", correct: false }
  ]
 },
  {
    question: "At a 4-way stop, you intend to turn right across oncoming traffic while the oncoming vehicle is going straight. Who goes first?",
    image: "images/four_way_stop_mini.png",
    answers: [
      { text: "You turn right first because right turns are quicker", correct: false },
      { text: "The oncoming vehicle going straight has priority; you turn right after they pass", correct: true },
      { text: "Both may move together if you signal", correct: false },
      { text: "You may proceed first if you make eye contact with the other driver", correct: false }
    ]
  },
  {
    question: "You stop at a 4-way stop and a pedestrian has stepped into the crosswalk on your approach. What must you do?",
    image: "images/four_way_stop_mini.png",
    answers: [
      { text: "Sound your horn to warn the pedestrian and then proceed", correct: false },
      { text: "Proceed slowly around the pedestrian to keep traffic moving", correct: false },
      { text: "Yield and wait until the pedestrian has safely crossed your lane(s) before proceeding", correct: true },
      { text: "Wave the pedestrian to hurry, then drive through", correct: false }
    ]
  },
  {
    question: "As you arrive at a 4-way stop, you hear sirens and see an emergency vehicle approaching with lights on. What is the correct action?",
    image: "images/four_way_stop_mini.png",
    answers: [
      { text: "Remain stopped and allow the emergency vehicle to pass, even if it is not your turn", correct: true },
      { text: "Proceed quickly through to get out of the way", correct: false },
      { text: "Enter the intersection and stop in the middle so the emergency vehicle can see you", correct: false },
      { text: "Ignore it if it is coming from a side road", correct: false }
    ]
  },
  {
    question: "Four vehicles arrive at a 4-way stop at the same time. What is the general rule to resolve the tie (left-hand driving context)?",
    image: "images/four_way_stop_mini.png",
    answers: [
      { text: "Give way to the vehicle on your right; proceed in a clockwise order", correct: true },
      { text: "Largest vehicle goes first", correct: false },
      { text: "Whoever flashes his lights first has right of way", correct: false },
      { text: "Drivers turning right go first", correct: false }
    ]
  },
  {
    question: "You stop at a 4-way stop but your view is blocked by a large truck on the cross street. What should you do?",
    image: "images/four_way_stop_mini.png",
    answers: [
      { text: "Stop fully, then inch forward cautiously to improve visibility and proceed only when clear", correct: true },
      { text: "Roll through the stop to avoid delaying traffic behind you", correct: false },
      { text: "Accelerate quickly across to clear the intersection", correct: false },
      { text: "Rely on the truck driver to wave you through", correct: false }
    ]
  },
  {
    question: "At a 4-way (all-way) stop, who goes first?",
    image: "images/four_way_stop_mini.png",
    answers: [
      { text: "The vehicle that arrived first after stopping fully", correct: true },
      { text: "The largest vehicle", correct: false },
      { text: "Whoever flashes headlights first", correct: false },
      { text: "Any vehicle turning right across oncoming traffic", correct: false }
    ]
  },
  {
    question: "You (Car A) and Car B (on your right) arrive at a 4-way stop at exactly the same time. What is correct?",
    image: "images/four_way_stop_mini.png",
    answers: [
      { text: "Car B goes first because it is on your right; you go next when safe", correct: true },
      { text: "You go first because you intended to go straight", correct: false },
      { text: "Both of you proceed together to save time", correct: false },
      { text: "You wave Car C (opposite you) through to avoid confusion", correct: false }
    ]
 
   },
  {
    question: "What lights and indicators must a motorcycle have?",
    answers: [
      { text: "Just front and rear lights", correct: false },
      { text: "Two front indicators only", correct: false },
      { text: "Indicators, a stop light, and a red reflex reflector", correct: true },
      { text: "Brake lights only", correct: false }
    ]
  },
  {
    question: "When is a motorcycle required to have crash bars?",
    answers: [
      { text: "When riding with passengers", correct: false },
      { text: "When engine capacity is 350cc or more", correct: true },
      { text: "During night rides", correct: false },
      { text: "Only when driving on highways", correct: false }
    ]
  },
  {
    question: "What lights are required for night riding on a motorcycle?",
    answers: [
      { text: "Only brake lights", correct: false },
      { text: "Red tail light and white front light", correct: true },
      { text: "Yellow fog lights", correct: false },
      { text: "Blue side lights", correct: false }
    ]
  },
  {
    question: "What is the minimum age to obtain a Zimbabwean Driver’s Licence?",
    answers: [
      { text: "14", correct: false },
      { text: "16", correct: true },
      { text: "18", correct: false },
      { text: "21", correct: false }
    ]
  },
  {
    question: "What must be displayed when driving with a Learner's Licence?",
    answers: [
      { text: "Driving badge", correct: false },
      { text: "Training sticker", correct: false },
      { text: "A visible L-Plate of prescribed size and color", correct: true },
      { text: "Instructor's ID", correct: false }
    ]
  },
  {
    question: "Before starting your vehicle, what should you do?",
    answers: [
      { text: "Turn on the engine", correct: false },
      { text: "Check around and under for obstructions", correct: true },
      { text: "Adjust mirrors", correct: false },
      { text: "Start reversing slowly", correct: false }
    ]
  },
  {
    question: "When is it unsafe or illegal to drive?",
    answers: [
      { text: "Without a seatbelt", correct: false },
      { text: "In rainy weather", correct: false },
      { text: "When under the influence of alcohol or drugs", correct: true },
      { text: "When alone in the car", correct: false }
    ]
  },
  {
    question: "Who must accompany a learner driver on public roads?",
    answers: [
      { text: "A parent or guardian", correct: false },
      { text: "A fully licensed driver", correct: true },
      { text: "Any adult over 21", correct: false },
      { text: "A driving school instructor only", correct: false }
    ]
},
{
  question: "What does this pedestrian warning sign mean?",
  image: "images/pedestrian_warning_sign.png",
  answers: [
    { text: "Informs that only pedestrians may use the road", correct: false },
    { text: "Warns a road user of the possible presence of pedestrians ahead", correct: true },
    { text: "Indicates a pedestrian-only street is starting", correct: false }
  ]


  },
  {
    question: "When is a learner driver allowed to drive alone?",
    answers: [
      { text: "At night when traffic is light", correct: false },
      { text: "Only if the vehicle has a seat for the driver only", correct: true },
      { text: "When accompanied by a passenger", correct: false },
      { text: "When within 5 km of a driving test centre", correct: false }
    ]
  },
  {
    question: "Are you allowed to carry a passenger on an auto-cycle or motorcycle?",
    answers: [
      { text: "Yes, as long as the passenger wears a helmet", correct: false },
      { text: "No, you may not carry a passenger", correct: true },
      { text: "Yes, only during learner driver sessions", correct: false },
      { text: "Only if the passenger is also licensed", correct: false }
    ]
  },
  {
    question: "What must be true of your vehicle before driving it on public roads?",
    answers: [
      { text: "It must be painted white or silver", correct: false },
      { text: "It must be registered and licensed", correct: true },
      { text: "It must have a turbo engine", correct: false },
      { text: "It must be less than 5 years old", correct: false }
    ]
  },
  {
    question: "What type of insurance is compulsory for a driver?",
    answers: [
      { text: "Full vehicle replacement insurance", correct: false },
      { text: "Third-party property damage insurance", correct: false },
      { text: "Insurance against death and injury to third parties", correct: true },
      { text: "Windscreen and theft insurance", correct: false }
    ]
  },
  {
    question: "What attitude should a newly licensed driver adopt?",
    answers: [
      { text: "They should drive confidently without fear", correct: false },
      { text: "They should continue learning and gaining experience", correct: true },
      { text: "They should avoid main roads until tested again", correct: false },
      { text: "They should immediately begin teaching others", correct: false }
    ]
 

  },
  {
    question: "What should a driver signal?",
    answers: [
      { text: "What they have just done", correct: false },
      { text: "What they wish others would do", correct: false },
      { text: "What they are about to do", correct: true },
      { text: "What the vehicle behind them should do", correct: false }
    ]
  

  },
  {
    question: "Why should you reduce speed on a winding road you know well?",
    answers: [
      { text: "Because you can go faster with confidence", correct: false },
      { text: "To avoid fuel wastage", correct: false },
      { text: "Because you might lose mobile signal", correct: false },
      { text: "Because you never know what could be around the corner", correct: true },
    ]
  },
  {
    question: "When approaching which of the following should you slow down?",
    answers: [
      { text: "A filling station with no cars", correct: false },
      { text: "A pedestrian crossing", correct: true },
      { text: "A straight section of highway", correct: false },
      { text: "An overhead traffic camera", correct: false },
    ]
  },
  {
    question: "What increases your stopping distance the most?",
    answers: [
      { text: "Tire pressure", correct: false },
      { text: "High speed", correct: true },
      { text: "Turning off the headlights", correct: false },
      { text: "Driving in daylight", correct: false },
    ]
  },
  {
    question: "How much distance does a vehicle typically travel before a driver reacts at 60 km/h?",
    answers: [
      { text: "12.4m", correct: false },
      { text: "16.7m", correct: false },
      { text: "8.3m", correct: true },
      { text: "27.7m", correct: false },
    ]
  },
  {
    question: "What happens to braking distance as your speed increases?",
    answers: [
      { text: "It stays the same", correct: false },
      { text: "It increases dramatically", correct: true },
      { text: "It decreases", correct: false },
      { text: "It only increases at night", correct: false },
    ]
  },
  {
    question: "Which situation requires speed adjustment, even if you're an experienced driver?",
    answers: [
      { text: "When using cruise control", correct: false },
      { text: "When meeting animals on the road", correct: true },
      { text: "When on a familiar highway", correct: false },
      { text: "After checking your mirrors", correct: false },
    ]
  },
  {
    question: "What is the total distance covered before a stop at 120 km/h with efficient brakes?",
    answers: [
      { text: "16.7m", correct: false },
      { text: "113.3m", correct: false },
      { text: "130m", correct: true },
      { text: "95m", correct: false },
    ]
 },
  {
    question: "What must you do before driving onto the road?",
    answers: [
      { text: "Signal and hope for space", correct: false },
      { text: "Flash headlights", correct: false },
      { text: "Accelerate quickly", correct: false },
      { text: "Make sure the road is clear and it is safe to proceed", correct: true }
    ]
  },
  {
    question: "On which side of the road must you drive in Zimbabwe?",
    answers: [
      { text: "Right", correct: false },
      { text: "Left", correct: true },
      { text: "Centre", correct: false },
      { text: "Depends on weather", correct: false }
    ]



  },
  {
    question: "Where are animals prohibited from grazing?",
    answers: [
      { text: "On footpaths", correct: false },
      { text: "On the roadside verge", correct: false },
      { text: "On roads with bituminous surfaces of 6 metres or more in width", correct: true },
      { text: "Near parked cars", correct: false }
    ]
  },
  {
    question: "What is true about cyclists on the road?",
    answers: [
      { text: "They have the same protection as motorists", correct: false },
      { text: "They are vulnerable and must behave carefully", correct: true },
      { text: "They always have right of way", correct: false },
      { text: "They are allowed to ride on the sidewalk", correct: false }
    ]
  },
  {
    question: "What should riders of animals wear for safety?",
    answers: [
      { text: "Helmets", correct: false },
      { text: "Bright hats", correct: false },
      { text: "Reflective material", correct: true },
      { text: "Gloves and boots", correct: false }
    ]

  },
  {
    question: "When is it necessary to reduce speed even if within the speed limit?",
    answers: [
      { text: "When you are driving a newer car", correct: false },
      { text: "In rain, mist, smoke, or at night", correct: true },
      { text: "When road signs are clear", correct: false },
      { text: "Only when other drivers slow down", correct: false },
    ]
},
  {
    question: "What must you do before refueling your vehicle?",
    answers: [
      { text: "Keep the engine running for warmth", correct: false },
      { text: "Call someone to assist using your cellphone", correct: false },
      { text: "Switch off the engine and avoid smoking", correct: true },
      { text: "Flash your hazard lights", correct: false }
    ]
  },
  {
    question: "Which of the following is NOT allowed at a filling station?",
    answers: [
      { text: "Opening your fuel cap", correct: false },
      { text: "Using a cellphone", correct: true },
      { text: "Paying by card", correct: false },
      { text: "Cleaning your windscreen", correct: false }
    ]
  },
  {
    question: "Why should you avoid striking matches at petrol pumps?",
    answers: [
      { text: "Because it’s illegal to carry matches", correct: false },
      { text: "It poses a serious fire hazard", correct: true },
      { text: "It causes fumes to thicken", correct: false },
      { text: "It affects petrol quality", correct: false }
    ]
  },
  {
    question: "What does the law say about pushing another vehicle with your own?",
    answers: [
      { text: "It’s allowed if both drivers agree", correct: false },
      { text: "It is not permitted by law", correct: true },
      { text: "Only trucks can do it", correct: false },
      { text: "It is allowed at fuel stations only", correct: false }
    ]
  },
  {
    question: "When giving signals, what should drivers avoid?",
    answers: [
      { text: "Using their indicators", correct: false },
      { text: "Dangling their hand out of the window without clear intent", correct: true },
      { text: "Turning on headlights", correct: false },
      { text: "Braking first", correct: false }
    ]
  },
  {
    question: "What must you always ensure before acting on your signal?",
    answers: [
      { text: "That your signal is stylish", correct: false },
      { text: "That it is safe to proceed", correct: true },
      { text: "That your hand is clearly visible", correct: false },
      { text: "That someone waves back", correct: false }
    ]
  },
  {
    question: "Why is signalling alone not enough when driving?",
    answers: [
      { text: "Because people might ignore it", correct: false },
      { text: "Because signalling does not give you the right of way", correct: true },
      { text: "Because it is only a formality", correct: false },
      { text: "Because most cars have automatic signals", correct: false }
    ]
  },
  {
    question: "When should you ideally signal?",
    answers: [
      { text: "After you begin braking", correct: false },
      { text: "Well before you brake", correct: true },
      { text: "At the exact moment you turn", correct: false },
      { text: "After changing lanes", correct: false }
    ]
},
{
  question: "What does a triangular sign with an exclamation mark mean?",
  image: "images/general_warning_sign.png",
  answers: [
    { text: "Indicates a stop sign is ahead", correct: false },
    { text: "Warns of random or general hazard ahead", correct: true },
    { text: "Confirms all danger has passed", correct: false }
  ]

},
  {
    question: "When should you signal before turning in ordinary city traffic?",
    answers: [
      { text: "At the point where you begin turning", correct: false },
      { text: "100 metres before the turn", correct: false },
      { text: "At least 50 metres before the turn", correct: true },
      { text: "After you've reduced speed", correct: false }
    ]
  },
  {
    question: "What is the minimum signalling distance before turning on a high-speed main road?",
    answers: [
      { text: "25 metres", correct: false },
      { text: "75 metres", correct: false },
      { text: "100 metres", correct: true },
      { text: "150 metres", correct: false }
    ]
 },
  {
    question: "What is essential for a cyclist to wear for head protection?",
    answers: [
      { text: "A cap", correct: false },
      { text: "A scarf", correct: false },
      { text: "A securely fastened crash helmet of the correct size", correct: true },
      { text: "Any helmet, regardless of fit", correct: false }
    ]
  },
  {
    question: "Why must cyclists wear reflective clothing?",
    answers: [
      { text: "To follow fashion trends", correct: false },
      { text: "For safety and visibility", correct: true },
      { text: "To stay warm at night", correct: false },
      { text: "To identify as licensed riders", correct: false }
    ]
  },
  {
    question: "What must a cyclist have lit at night?",
    answers: [
      { text: "Only a rear red reflector", correct: false },
      { text: "A white front light and optionally red rear lights", correct: true },
      { text: "Blue side reflectors", correct: false },
      { text: "Flashing green lights", correct: false }
    ]
  },
  {
    question: "When is a cyclist allowed to take a hand off the handlebars?",
    answers: [
      { text: "To wave at friends", correct: false },
      { text: "When signalling or changing gear", correct: true },
      { text: "To adjust the helmet", correct: false },
      { text: "While stretching arms", correct: false }
    ]
  },
  {
    question: "What must cyclists always keep on the pedals?",
    answers: [
      { text: "One foot", correct: false },
      { text: "Heels", correct: false },
      { text: "Both feet", correct: true },
      { text: "Hands", correct: false }
    ]
 },
  {
    question: "What is mandatory for both motorcyclists and their passengers?",
    answers: [
      { text: "Leather jackets", correct: false },
      { text: "Rainproof overalls", correct: false },
      { text: "Protective crash helmets", correct: true },
      { text: "Elbow guards", correct: false }
    ]
  },
  {
    question: "What must helmets comply with?",
    answers: [
      { text: "Weatherproof ratings", correct: false },
      { text: "Style guidelines", correct: false },
      { text: "Regulations", correct: true },
      { text: "Manufacturer warranty", correct: false }
    ]
  },
  {
    question: "What clothing is required for night riding?",
    answers: [
      { text: "Dark clothes", correct: false },
      { text: "Leather suits", correct: false },
      { text: "Reflective clothing", correct: true },
      { text: "Wind-resistant jackets", correct: false }
    ]
  },
  {
    question: "Where can a passenger legally sit on a motorcycle?",
    answers: [
      { text: "Handlebars or tank", correct: false },
      { text: "Standing on footpegs", correct: false },
      { text: "Sidecar or pillion", correct: true },
      { text: "On the rear luggage rack", correct: false }
    ]
  },
  {
    question: "What is the maximum number of passengers allowed in a sidecar?",
    answers: [
      { text: "Four", correct: false },
      { text: "One", correct: false },
      { text: "Two", correct: true },
      { text: "None", correct: false }
    ]
  },
  {
    question: "What is required to carry a passenger on the pillion?",
    answers: [
      { text: "Seatbelts", correct: false },
      { text: "Footrests", correct: true },
      { text: "Cushions", correct: false },
      { text: "Chain guards", correct: false }
    ]
 },
  {
    question: "In this 4-way stop, all four vehicles (A, B, C, D) arrive at the same time. Who should go first?",
    image: "images/zw_4way_scenario.png",
    answers: [
      { text: "Vehicle D (blue, right) goes first because it’s turning left", correct: false },
      { text: "Vehicle A (green, left) goes first because it’s smaller", correct: false },
      { text: "Vehicle B (red, top) goes first because it is opposite C", correct: false },
      { text: "Vehicle C (yellow, bottom) goes first; yield to the vehicle on your right", correct: true }
    ]
  },
  {
    question: "After the first vehicle goes in a simultaneous arrival, who should go next?",
    image: "images/zw_4way_scenario.png",
    answers: [
      { text: "Vehicle B (red), then D (blue), then A (green)", correct: false },
      { text: "Vehicle A (green), then C (yellow), then B (red)", correct: false },
      { text: "Vehicle D (blue, right), then A (green), then B (red) — clockwise/right-hand priority", correct: true },
      { text: "Any two vehicles may proceed together to save time", correct: false }
    ]
  },
  {
    question: "You are Vehicle A (green, left) going straight. Vehicle C (yellow, bottom) is to your right, also going straight. Who has priority?",
    image: "images/zw_4way_scenario.png",
    answers: [
      { text: "Neither — both proceed together", correct: false },
      { text: "Vehicle A (green) — because you’re going straight", correct: false },
      { text: "Vehicle C (yellow) — give way to the vehicle on your right", correct: true },
      { text: "Vehicle A (green) — because you arrived from a major road", correct: false }
    ]
  },
  {
    question: "Vehicle B (red, top) intends to turn right across oncoming traffic while Vehicle C (yellow, bottom) goes straight. Who goes first?",
    image: "images/zw_4way_scenario.png",
    answers: [
      { text: "Either may go; whoever flashes headlights first", correct: false },
      { text: "Vehicle B (red) goes first because right turns are quicker", correct: false },
      { text: "Vehicle C (yellow) goes first; oncoming straight has priority over a right turn across traffic", correct: true },
      { text: "Proceed together if both signal clearly", correct: false }
    ]
  },
  {
    question: "Vehicle D (blue, right) plans to turn right across Vehicle A (green, left) going straight. What is correct?",
    image: "images/zw_4way_scenario.png",
    answers: [
      { text: "Vehicle A (green) has priority; D must wait and turn after A passes", correct: true },
      { text: "Vehicle D (blue) has priority because right turns are allowed at all times", correct: false },
      { text: "Both may enter and negotiate inside the intersection", correct: false },
      { text: "Vehicle D (blue) may go first if it waves A through", correct: false }
    ]
 

  },
  {
    question: "How many headlamps can a motorcycle be fitted with?",
    answers: [
      { text: "One only", correct: false },
      { text: "Not more than two", correct: true },
      { text: "Any number", correct: false },
      { text: "At least three", correct: false }
    ]
  },
  {
    question: "What light is mandatory on both motorcycle and sidecar?",
    answers: [
      { text: "Flashlight", correct: false },
      { text: "Fog light", correct: false },
      { text: "Tail lamp", correct: true },
      { text: "Headlight", correct: false }
    ]
},
{
  question: "What does this sign mean?",
  image: "images/falling_rocks_sign.png",
  answers: [
    { text: "Warns a road user of the possibility of falling rocks or stones on the roadway ahead", correct: true },
    { text: "Loose stones on the road", correct: false },
    { text: "Mining activity nearby", correct: false }
  ]

  },
  {
    question: "Why should motorcyclists avoid noisy acceleration?",
    answers: [
      { text: "It increases fuel usage", correct: false },
      { text: "It damages the engine", correct: false },
      { text: "It causes distraction or offence", correct: true },
      { text: "It cools the engine too fast", correct: false }
    ]

},
  {
    question: "What should you always be alert to when crossing roads?",
    answers: [
      { text: "Flashing lights", correct: false },
      { text: "Roadside billboards", correct: false },
      { text: "Turning traffic", correct: true },
      { text: "Noise from buses", correct: false }
    ]
  },
  {
    question: "What should animal-drawn vehicles do on the road?",
    answers: [
      { text: "Drive in the centre for visibility", correct: false },
      { text: "Keep left unless turning right", correct: true },
      { text: "Move with traffic on the right lane", correct: false },
      { text: "Obstruct smaller vehicles", correct: false }
    ]
  },
  {
    question: "What safety equipment is required on the front of animal-drawn vehicles?",
    answers: [
      { text: "Red reflectors only", correct: false },
      { text: "White retro-reflectors", correct: true },
      { text: "Brake lights", correct: false },
      { text: "Headlamps", correct: false }
    ]

 },
  {
    question: "When is it safest to move herded animals?",
    answers: [
      { text: "Just before dawn", correct: false },
      { text: "During daylight hours", correct: true },
      { text: "In the middle of the night", correct: false },
      { text: "Only on weekends", correct: false }
    ]
  },
  {
    question: "What should you wear if moving animals after dark?",
    answers: [
      { text: "Warm clothes", correct: false },
      { text: "Reflective clothing", correct: true },
      { text: "Raincoats", correct: false },
      { text: "Protective boots only", correct: false }
    ]
  },
  {
    question: "What should always be used when leading or herding animals?",
    answers: [
      { text: "Yellow reflective tape", correct: false },
      { text: "Loud whistles", correct: false },
      { text: "Red warning flags", correct: true },
      { text: "Police escort", correct: false }
    ]
  },
  {
    question: "Who is advised to lead and herd animals?",
    answers: [
      { text: "Teenagers", correct: false },
      { text: "Adults", correct: true },
      { text: "Hired drivers", correct: false },
      { text: "Trained dogs", correct: false }
    ]
  },
  {
    question: "What is the correct way to walk a dog on the road?",
    answers: [
      { text: "Without a leash", correct: false },
      { text: "With a collar only", correct: false },
      { text: "On a leash", correct: true },
      { text: "Behind a moving car", correct: false }
    ]
  },
  {
    question: "What must be ensured when transporting animals in a vehicle?",
    answers: [
      { text: "They have enough space to roam", correct: false },
      { text: "They are adequately restrained", correct: true },
      { text: "They are fed frequently", correct: false },
      { text: "They are allowed to see out the window", correct: false }
    ]
  },
  {
    question: "Where must animal-drawn vehicles NOT be driven?",
    answers: [
      { text: "On gravel roads", correct: false },
      { text: "On cycle tracks", correct: true },
      { text: "On bus lanes", correct: false },
      { text: "On pedestrian walkways", correct: false }
    ]

  },
  {
    question: "What should a bus passenger do before crossing the road?",
    answers: [
      { text: "Cross in front of the bus quickly", correct: false },
      { text: "Wait for the bus to move off first", correct: true },
      { text: "Cross behind the bus immediately", correct: false },
      { text: "Ask the driver for help crossing", correct: false }
    ]
  },
  {
    question: "What is one thing you should avoid while walking along or crossing the road?",
    answers: [
      { text: "Wearing headphones", correct: false },
      { text: "Using a cellphone", correct: true },
      { text: "Wearing sandals", correct: false },
      { text: "Carrying groceries", correct: false }
    ]
  },
  {
    question: "What should you do if you're not in the right frame of mind?",
    answers: [
      { text: "Walk slowly", correct: false },
      { text: "Avoid venturing onto the road", correct: true },
      { text: "Call someone to accompany you", correct: false },
      { text: "Sit by the roadside until ready", correct: false }
    ]

  },
  {
    question: "Why should pedestrians not cross in front of a stationary vehicle?",
    answers: [
      { text: "It's easier to cross behind", correct: false },
      { text: "The view of oncoming traffic is blocked", correct: true },
      { text: "The driver may get annoyed", correct: false },
      { text: "It takes too long", correct: false }
    ]
  },
  {
    question: "What is the danger of crossing behind a reversing vehicle?",
    answers: [
      { text: "You’ll be seen too easily", correct: false },
      { text: "You may be in the driver’s blind spot", correct: true },
      { text: "It’s allowed if you’re fast", correct: false },
      { text: "It’s safer than crossing in front", correct: false }
    ]

  },
  {
    question: "What is the correct behavior when escorting young children near traffic?",
    answers: [
      { text: "Let them lead the way", correct: false },
      { text: "Hold their hand and stay between them and traffic", correct: true },
      { text: "Let them walk freely", correct: false },
      { text: "Only guide them at intersections", correct: false }
    ]

  },
  {
    question: "When is it acceptable to cross a road without a designated crossing point?",
    answers: [
      { text: "When traffic is slow", correct: false },
      { text: "At a straight stretch, where it is safe", correct: true },
      { text: "After running across quickly", correct: false },
      { text: "Behind a large group of people", correct: false }
    ]

  },
  {
    question: "What should pedestrians do at night or in failing light?",
    answers: [
      { text: "Use a flashlight", correct: false },
      { text: "Wear bright or reflective clothing", correct: true },
      { text: "Walk in groups", correct: false },
      { text: "Only walk on gravel", correct: false }
    ]

  },
  {
    question: "When is walking in a single file especially recommended?",
    answers: [
      { text: "In sunny weather", correct: false },
      { text: "When on a wide road", correct: false },
      { text: "When walking with pets", correct: false },
      { text: "On narrow roads or in poor light", correct: true }
    ]

   },
   {
    question: "What is the correct sequence of traffic light signals?",
    image: "images/traffic_lights.png",
    answers: [
      { text: "Red → Green → Amber", correct: false },
      { text: "Red → Amber → Green", correct: true },
      { text: "Green → Red → Amber", correct: false }
    ]
   },
  {
    question: "What do speed limits represent?",
    answers: [
      { text: "The ideal speed for all conditions", correct: false },
      { text: "The safest speed at any time", correct: false },
      { text: "The maximum speed allowed by law", correct: true },
      { text: "The average speed drivers should follow", correct: false }
    ]
  },
  {
    question: "In Zimbabwe, what unit is used for speed limit signs?",
    answers: [
      { text: "Miles per hour", correct: false },
      { text: "Metres per second", correct: false },
      { text: "Kilometres per hour", correct: true },
      { text: "Kilometres per second", correct: false }
    ]
},
  {
    question: "Where should pedestrians walk when there is a pavement or suitable verge?",
    answers: [
      { text: "On the road shoulder", correct: false },
      { text: "On the left side of the road", correct: false },
      { text: "On the pavement or verge", correct: true },
      { text: "Alongside bicycles", correct: false }
    ]
  },
  {
    question: "When no pavement is available, where should pedestrians walk?",
    answers: [
      { text: "On the left side of the road", correct: false },
      { text: "On the right side, facing oncoming traffic", correct: true },
      { text: "In the centre of the road", correct: false },
      { text: "Behind traffic", correct: false }
    ]

},
  {
    question: "Which car goes last?",
    image: "images/2_cars_stop_left_turn.png",
    answers: [
      { text: "Car A", correct: false },
      { text: "Car C", correct: true },
      { text: "Any of the two", correct: false },
      { text: "None of the above", correct: false }
    ]

  },
  {
    question: "What should you do at a red traffic light?",
    answers: [
      { text: "Stop and wait", correct: true },
      { text: "Drive through carefully", correct: false },
      { text: "Hoot and proceed", correct: false },
      { text: "Reverse", correct: false },
      { text: "Flash your lights", correct: false }
    ]
  },
  {
    question: "Which sign means no entry?",
    image: "images/stop_sign.png",
    answers: [
      { text: "Stop sign", correct: false },
      { text: "Yield sign", correct: false },
      { text: "No entry sign", correct: true },
      { text: "Hospital sign", correct: false }
    ]
  }
];

let currentQuestions = [];
let currentIndex = 0;
let score = 0;

function startQuiz(count) {
  document.querySelector(".intro").style.display = "none";
  document.getElementById("quiz-section").style.display = "block";

  let quizCount = count === 'all' ? questions.length : count;
  currentQuestions = [...questions]
    .sort(() => 0.5 - Math.random())
    .slice(0, quizCount);

  currentIndex = 0;
  score = 0;
  showQuestion();
}

function showQuestion() {
  const current = currentQuestions[currentIndex];
  const questionText = document.getElementById("question-text");
  const questionImage = document.getElementById("question-image");
  const answersContainer = document.getElementById("answers");

  // Reset UI
  questionText.textContent = current.question;
  document.getElementById("next-button").style.display = "none";

  if (current.image) {
    questionImage.src = current.image;
    questionImage.style.display = "block";
  } else {
    questionImage.style.display = "none";
  }

  answersContainer.innerHTML = "";
  current.answers.forEach((answer, i) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.textContent = answer.text;
    btn.onclick = () => selectAnswer(btn, answer.correct);
    li.appendChild(btn);
    answersContainer.appendChild(li);
  });
}

function selectAnswer(button, correct) {
  const buttons = document.querySelectorAll("#answers button");
  buttons.forEach(btn => btn.disabled = true);

  if (correct) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");

    // Highlight the correct answer
    buttons.forEach(btn => {
      const isCorrect = currentQuestions[currentIndex].answers.find(a => a.text === btn.textContent)?.correct;
      if (isCorrect) {
        btn.classList.add("correct");
      }
    });
  }

  document.getElementById("next-button").style.display = "inline-block";
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex < currentQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz-section").style.display = "none";
  document.getElementById("result-section").style.display = "block";
  document.getElementById("score-text").textContent = `You scored ${score} out of ${currentQuestions.length}`;
}
