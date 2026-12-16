/**
 * Single source of truth for every Furaha photo used outside the Home page.
 *
 * Rules every entry follows:
 * - The caption describes what is actually visible in the photo.
 * - `place` is where the photo was taken (from the original Drive folder or
 *   from people/uniforms we could identify). Never borrowed from another place.
 * - Children are never named in full. First names only where the family
 *   story is already shared (Purity, Gladys).
 *
 * Originals live in `D:\furahawork\furaha work\organized-gallery`.
 * Web copies (1600px JPG + WebP) live in `public/media/<id>.jpg|webp`.
 */

export type MediaPlace = 'westhill' | 'amani' | 'kibera' | 'kenya';

export type MediaCategory =
  | 'classrooms'
  | 'books-uniforms'
  | 'meals-kitchen'
  | 'washrooms-repairs'
  | 'faith'
  | 'childrens-home'
  | 'places-visits';

export interface MediaItem {
  id: string;
  src: string;
  webp: string;
  title: string;
  caption: string;
  alt: string;
  place: MediaPlace;
  placeLabel: string;
  date: string;
  category: MediaCategory;
  orientation: 'landscape' | 'portrait' | 'square';
}

const WESTHILL = 'Westhill Community School · Kibera, Nairobi';
const AMANI = "Amani Children's Home";
const KIBERA = 'Kibera, Nairobi';
const KENYA = 'Kenya';

const m = (
  id: string,
  title: string,
  caption: string,
  alt: string,
  place: MediaPlace,
  date: string,
  category: MediaCategory,
  orientation: MediaItem['orientation'] = 'landscape',
): MediaItem => ({
  id,
  src: `/media/${id}.jpg`,
  webp: `/media/${id}.webp`,
  title,
  caption,
  alt,
  place,
  placeLabel: place === 'westhill' ? WESTHILL : place === 'amani' ? AMANI : place === 'kibera' ? KIBERA : KENYA,
  date,
  category,
  orientation,
});

export const MEDIA = {
  // ── Westhill: classrooms ─────────────────────────────────────────────
  classBoard: m('wh-class-board', 'Why Westhill needs a new building',
    'Every lesson at Westhill happens in a room like this, with iron walls and a tin roof. It gets hot by afternoon and loud whenever it rains.',
    'Westhill pupils at their desks facing a teacher at the blackboard in an iron-sheet classroom',
    'westhill', 'June 2023', 'classrooms'),
  classExerciseBooks: m('wh-class-exercise-books', 'What families have to buy',
    'Even at a small school like Westhill, parents pay for exercise books, uniforms and exam fees. For a family in Kibera, that can be more than a month’s spare money.',
    'Westhill pupils writing in exercise books at wooden desks',
    'westhill', 'June 2023', 'classrooms'),
  classFullRoom: m('wh-class-full-room', 'A school that is full',
    'Families in Kibera want their children in class. When a child stops coming, the reason is nearly always money.',
    'A packed Westhill classroom of young pupils in green uniforms',
    'westhill', 'June 2023', 'classrooms'),
  classroomEmpty: m('wh-classroom-empty', 'Made with what they have',
    'Benches built from timber offcuts and charts drawn by hand. Westhill’s teachers make a lot out of very little.',
    'An empty Westhill classroom with timber benches and iron-sheet walls',
    'westhill', 'April 2022', 'classrooms'),
  salimFullClass: m('wh-salim-full-class', 'Teacher Salim’s class',
    'Teacher Salim teaches the younger classes at Westhill. When Furaha pays a child’s fees, this is the room they get to stay in.',
    'Teacher Salim pointing at the blackboard in front of a full class of young pupils',
    'westhill', 'August 2023', 'classrooms'),
  visitSalimClass: m('wh-visit-salim-class', 'Teacher Salim at the board',
    'The youngest pupils at Westhill learn to read and count in Teacher Salim’s class.',
    'Teacher Salim pointing up at the board in a packed classroom of young pupils',
    'westhill', 'August 2023', 'classrooms'),
  visitUpperClass: m('wh-visit-upper-class', 'Working it out together',
    'Older pupils solve the problem at the board as a group. When there aren’t enough textbooks to go round, this is how lessons run.',
    'Older Westhill pupils in blue shirts and plaid standing at a blackboard',
    'westhill', 'August 2023', 'classrooms'),
  visitPupilsStanding: m('wh-visit-pupils-standing', 'Ready for the day',
    'Uniforms washed, books on the desk. Families in Kibera work hard to send their children to school looking ready.',
    'Westhill pupils standing at their desks with hands on their chests',
    'westhill', 'August 2023', 'classrooms'),
  visitHandsUp: m('wh-visit-hands-up', 'Picking who answers',
    'With this many children in one room, being chosen to answer is a small victory.',
    'Westhill pupils raising their hands in a classroom',
    'westhill', 'August 2023', 'classrooms'),
  emptyBrokenClassroom: m('wh-empty-broken-classroom', 'Checking what needs fixing',
    'On our visits we look at the rooms as well as the children. Broken benches and a rubble floor go on the list of repairs.',
    'A visitor photographing an empty classroom with broken benches and a rubble floor',
    'kibera', 'September 2026', 'washrooms-repairs'),

  // ── Westhill: books and uniforms ─────────────────────────────────────
  workbooks: m('wh-workbooks', 'Books for the term',
    'Bought with gifts to Furaha. Without their own books, children can only copy from the board; with them, they can study at home too.',
    'About twenty-five Westhill pupils holding up open workbooks',
    'westhill', 'September 2026', 'books-uniforms'),
  colourfulTextbooks: m('wh-colourful-textbooks', 'Their own textbooks',
    'Textbooks cost more than many families in Kibera can spare. These were paid for by Furaha’s supporters.',
    'Westhill pupils holding up colourful new textbooks against an iron wall',
    'westhill', 'September 2026', 'books-uniforms'),
  agricultureBook: m('wh-agriculture-book', 'A book of his own',
    'Agriculture is part of the Kenyan school curriculum, and now he has the textbook for it.',
    'A smiling boy holding a new Agriculture learner’s book',
    'westhill', 'September 2026', 'books-uniforms', 'portrait'),
  salimNewTextbooks: m('wh-salim-new-textbooks', 'New books for Teacher Salim’s pupils',
    'Teacher Salim with two of his pupils and the new textbooks from Furaha. With a book each, the children can read at home as well as in class.',
    'Teacher Salim and two girls fanning out new textbooks',
    'westhill', 'September 2026', 'books-uniforms'),
  newBackpacks: m('wh-new-backpacks', 'Something to carry the books in',
    'New bags for Westhill pupils, so the books Furaha buys make it home and back every day.',
    'Six Westhill pupils in green uniforms each holding a new backpack',
    'westhill', 'September 2026', 'books-uniforms'),
  purity: m('wh-purity', 'Purity',
    'Purity went through primary school at Westhill and is now in secondary school. This is what support looks like when it lasts for years.',
    'Collage of Purity, from a uniform fitting to standing in her navy secondary-school uniform',
    'westhill', '2023', 'books-uniforms'),
  gladys: m('wh-gladys', 'Gladys',
    'Gladys also started at Westhill. She is now in secondary school, in the navy uniform she was fitted for.',
    'Collage of Gladys at a fitting, in a green primary uniform and in a navy secondary uniform',
    'westhill', '2023', 'books-uniforms'),
  purityGladys: m('wh-purity-gladys', 'Purity and Gladys',
    'Two girls from Westhill, followed from their first fitting all the way to secondary school. Furaha stayed with them the whole way.',
    'Collage of Purity and Gladys in primary and secondary school uniforms',
    'westhill', '2023', 'books-uniforms'),
  twoGirlsNavy: m('wh-two-girls-navy', 'Through to secondary school',
    'Two of the girls Furaha supports, now in secondary school. For many children in Kibera, secondary school fees are where schooling stops.',
    'Two smiling girls in navy secondary-school uniforms standing in a lane',
    'westhill', 'September 2026', 'books-uniforms'),
  girlsVisit: m('wh-girls-visit', 'Catching up with the girls',
    'Visits are when the girls tell us how school is really going, and what they still need.',
    'A woman standing with four schoolgirls in front of a stone wall',
    'westhill', 'September 2026', 'books-uniforms'),

  // ── Westhill: meals and kitchen ──────────────────────────────────────
  lunchLane: m('wh-lunch-lane', 'Lunch in the lane',
    'Westhill has no hall to eat in, so lunch is eaten wherever there is room. For many children in Kibera, school lunch is the main meal of the day.',
    'Westhill pupils eating lunch sitting along a narrow lane',
    'westhill', 'June 2023', 'meals-kitchen', 'portrait'),
  lunchClassroom: m('wh-lunch-classroom', 'Classroom by morning, dining room at lunch',
    'At lunchtime the desks become tables. Furaha helps pay for the food.',
    'Young Westhill pupils at lunchtime in their classroom',
    'westhill', 'June 2023', 'meals-kitchen'),
  lunchPlates: m('wh-lunch-plates', 'Serving lunch',
    'Lunch at most Kenyan schools is githeri, maize and beans cooked together. It is cheap and filling, and it keeps children going through the afternoon.',
    'Plastic plates and a pink basin laid out for lunch at Westhill',
    'westhill', 'June 2023', 'meals-kitchen', 'portrait'),
  oldStove: m('wh-old-stove', 'The old stove',
    'Westhill’s meals were cooked here, in a rusted shed with rubbish in the fire box. It has since been replaced with a proper kitchen.',
    'An old metal stove in a rusty iron shed',
    'westhill', 'April 2022', 'meals-kitchen'),
  kitchenBeforeAfter: m('wh-kitchen-before-after', 'The kitchen, before and after',
    'The old stove in its shed, and the log-and-stone kitchen that replaced it. The cooks now have a safe, solid place to work.',
    'Before and after: an old stove in an iron shed, then a new kitchen of logs and stone',
    'westhill', '2026', 'meals-kitchen'),

  // ── Westhill: washrooms and repairs ──────────────────────────────────
  washroomCollage: m('wh-washroom-collage', 'Westhill’s washrooms, before and after',
    'Top: the iron-sheet stalls pupils used to share. Bottom: the new block, paid for by Furaha supporters and built by local workers.',
    'Collage of three old iron toilets above three new plastered washrooms',
    'westhill', '2022', 'washrooms-repairs'),
  washroomFilmPoster: m('washroom-film-poster', 'The washrooms going up',
    'Stone walls replacing iron sheets. Clean, private toilets matter most to the older girls, who are the first to miss school without them.',
    'Stone walls of the new washroom block going up',
    'westhill', '2022', 'washrooms-repairs'),
  windowBeforeAfter: m('wh-window-before-after', 'A window instead of a sheet of tin',
    'The gap used to be covered with tin, which kept the room dark. Now there is light, air and a steel grille.',
    'Before and after: a tin-patched gap in a stone wall, then a new steel-grille window',
    'kibera', '2026', 'washrooms-repairs', 'square'),
  newBuildingRender: m('wh-new-building-render', 'Westhill’s planned building',
    'Drawn by an architect in October 2023: Grades 1 to 4 downstairs, Grades 5 to 9 and a laboratory upstairs. Building it depends on raising the money.',
    '3D drawing of a planned two-storey blue school building',
    'westhill', 'October 2023', 'washrooms-repairs'),

  // ── Westhill / Kibera: faith ─────────────────────────────────────────
  chartsBible: m('wh-charts-bible', 'Bible lessons, written by hand',
    'Westhill’s teachers make their own charts. Faith is taught alongside reading and science, which is part of why Furaha supports the school.',
    'Hand-drawn classroom charts titled The Bible and The 12 Disciples',
    'westhill', 'April 2022', 'faith'),
  churchHallFront: m('wh-church-hall-front', 'School in the church hall',
    'At New CEA Pentecost Church in Kibera, the hall doubles as a classroom on weekdays.',
    'Pupils in green uniforms at desks inside a church hall with a church banner',
    'kibera', 'September 2026', 'faith'),
  churchHallBack: m('wh-church-hall-back', 'A lesson under the church banner',
    'The church lends its hall so the class has somewhere to meet.',
    'A class of pupils seen from the back of a church hall',
    'kibera', 'September 2026', 'faith'),
  churchHallVisitors: m('wh-church-hall-visitors', 'Sitting in on a lesson',
    'Watching a class at work is the quickest way to see what it is missing.',
    'Two visitors seen from behind watching a class in a church hall',
    'kibera', 'September 2026', 'faith'),

  // ── Westhill / Kibera: places and visits ─────────────────────────────
  chartsScience: m('wh-charts-science', 'Science charts made by hand',
    'Parts of a plant and ways to store water. Printed charts cost money, so the teachers draw their own.',
    'Hand-drawn classroom charts on parts of a plant and ways of storing water',
    'westhill', 'April 2022', 'classrooms'),
  chartsShapes: m('wh-charts-shapes', 'Charts for the youngest',
    'Shapes, fruit and the weather. When there are no picture books, the walls do the teaching.',
    'Hand-drawn charts of shapes, fruits and weather',
    'westhill', 'April 2022', 'classrooms'),
  laneKibera: m('wh-lane-kibera', 'The way to school',
    'Lanes like this are how most children in Kibera get to class. Some are barely wider than a person.',
    'A narrow lane between a stone wall and iron sheets',
    'kibera', 'April 2022', 'places-visits'),
  laneIronSheets: m('wh-lane-ironsheets', 'Where Westhill’s families live',
    'Most of Kibera is built from iron sheets like these. It is where the pupils come from, and why school fees are so hard to find.',
    'A narrow lane between rusted iron-sheet walls',
    'kibera', 'April 2022', 'places-visits'),
  laneChildren: m('wh-lane-children', 'Outside the classroom doors',
    'Westhill’s classrooms open straight onto this lane. In the rainy season, the water runs right past the doors.',
    'Children walking along a lane past classroom doors',
    'westhill', 'April 2022', 'places-visits'),
  buildingStairs: m('wh-building-stairs', 'Building upwards',
    'There is no room to spread out in Kibera, so Westhill added a second floor of classrooms, reached by these wooden stairs.',
    'A two-storey iron-sheet school building with a timber staircase',
    'westhill', 'June 2023', 'places-visits'),
  yardGathered: m('wh-yard-gathered', 'No room for a playground',
    'Westhill’s yard is a strip between two rows of classrooms. The whole school fits into it, just.',
    'Pupils gathered in a narrow yard between iron-sheet classrooms, seen from above',
    'westhill', 'August 2023', 'places-visits'),
  yardOverhead: m('wh-yard-overhead', 'A school in the middle of Kibera',
    'From above you can see how tightly Westhill fits between the homes around it.',
    'View from above of pupils lined up between iron-roofed classrooms with Kibera behind',
    'westhill', 'August 2023', 'places-visits'),
  yardOverhead2: m('wh-yard-overhead-2', 'Assembly in the yard',
    'The whole school gathers in the strip between the classrooms. With Kibera’s rooftops behind, it is easy to see why space is the school’s biggest problem.',
    'View from above of the Westhill yard full of pupils',
    'westhill', 'August 2023', 'places-visits'),
  libraryVisit: m('wh-library-visit', 'A library in Kibera',
    'For most children here, a library is the only place to find books beyond their school textbooks.',
    'Bookshelves and tables in a bright public library',
    'kibera', 'August 2023', 'places-visits'),

  // ── Amani Children's Home ────────────────────────────────────────────
  amaniLunchLawn: m('am-lunch-lawn', 'Lunch together at Amani',
    'Meals at Amani are eaten together, like a family. Furaha helps keep food on these tables.',
    'Children eating together at plastic tables on a lawn',
    'amani', '2026', 'childrens-home'),
  amaniPoultry: m('am-poultry', 'Eggs for the children',
    'Amani keeps its own chickens. Eggs from the coop go into the children’s meals, and every egg the home produces is one it doesn’t have to buy.',
    'A poultry house full of chickens with yellow feeders',
    'amani', 'April 2025', 'childrens-home'),
  amaniCow: m('am-cow', 'Milk for the home',
    'Amani’s cows give fresh milk for the children, one less thing the home has to pay for.',
    'A brown and white cow grazing on green grass',
    'amani', 'April 2025', 'childrens-home'),
  amaniChildrenCow: m('am-children-cow', 'Helping with the cow',
    'Children help take the cow out to graze. Looking after the animals is part of growing up at Amani, and it keeps milk on the table.',
    'Children walking with a cow on a grass path',
    'amani', 'April 2025', 'childrens-home'),
  amaniToddlerWave: m('am-toddler-wave', 'Amani’s youngest',
    'Some children come to Amani as toddlers and grow up there. Furaha helps with their care and, later, their schooling.',
    'A toddler in a pink outfit sitting on a green plastic chair, waving',
    'amani', 'April 2025', 'childrens-home', 'portrait'),
  amaniTwoToddlers: m('am-two-toddlers', 'Little ones need a lot',
    'Toddlers need meals, clothes and someone’s attention all day long. Furaha helps Amani meet those costs.',
    'Two toddlers sitting on blue plastic chairs outdoors',
    'amani', 'April 2025', 'childrens-home', 'portrait'),
  amaniTwoBoys: m('am-two-boys', 'Looking out for each other',
    'Older boys at Amani often keep an eye on the younger ones. It is part of what makes the home feel like a family.',
    'Two young boys standing in a garden',
    'amani', 'April 2025', 'childrens-home', 'portrait'),
  amaniToddlerSmile: m('am-toddler-smile', 'First to say hello',
    'The youngest children at Amani are always the first to greet visitors.',
    'A smiling toddler in pink reaching towards the camera',
    'amani', 'April 2025', 'childrens-home', 'portrait'),

  // ── Added in the full media pass ─────────────────────────────────────
  childrenWalkingHome: m('wh-children-walking-home', 'Walking to school',
    'Many children in Kibera walk to school on their own, some of them from a very young age.',
    'Children walking along a dirt road beside a long iron-sheet fence',
    'kibera', 'August 2023', 'places-visits', 'portrait'),
  boardUpperClass: m('wh-board-upper-class', 'The exam years',
    'Older pupils sit national exams at the end of primary school. These are the years when keeping a child in class matters most.',
    'Pupils in blue shirts gathered around a chalk-covered blackboard',
    'westhill', 'August 2023', 'classrooms', 'portrait'),
  standingClass: m('wh-standing-class', 'Standing to greet the teacher',
    'Kenyan pupils stand when a teacher or visitor walks in. It is one of the first things they learn at school.',
    'Westhill pupils in green uniforms standing behind wooden desks with open books',
    'westhill', 'August 2023', 'classrooms'),
  classAtDesks: m('wh-class-at-desks', 'Getting round every desk',
    'With classes this size, a teacher can only reach each pupil a few times a day.',
    'Pupils in green uniforms at their desks as a teacher bends to help one of them',
    'westhill', 'August 2023', 'classrooms', 'portrait'),
  pupilsCrowd: m('wh-pupils-crowd', 'Room for one more',
    'The benches are already full. The planned building would give each class a proper room of its own.',
    'A crowd of young pupils standing between classroom benches',
    'westhill', 'August 2023', 'classrooms', 'portrait'),
  youngClassDesks: m('wh-young-class-desks', 'The youngest class',
    'For many of these children this is their first year of school. Children who start early are far more likely to finish.',
    'A crowded classroom of young pupils in green uniforms at desks and plastic chairs',
    'westhill', 'August 2023', 'classrooms', 'square'),
  salimHandsUp: m('wh-salim-hands-up', 'Answers from the youngest',
    'Teacher Salim keeps the youngest class busy with questions. Most of them are learning to read in English and Kiswahili at the same time.',
    'Teacher Salim at the front of a packed classroom as young pupils raise their hands',
    'westhill', 'August 2023', 'classrooms'),
  laneGathering: m('wh-lane-gathering', 'Break time',
    'When the bell goes, the pupils spill out into the lane. It is the only open space the school has.',
    'Westhill pupils in green and blue uniforms crowded in a narrow lane',
    'westhill', 'August 2023', 'places-visits'),
  classroomEmpty2: m('wh-classroom-empty-2', 'Before the pupils arrive',
    'By mid-morning, three or four children will share each of these benches.',
    'An empty Westhill classroom with rows of timber benches and teaching charts',
    'westhill', 'April 2022', 'classrooms'),
  stoveChimney: m('wh-stove-chimney', 'Where lunch used to be cooked',
    'The old stove’s chimney ran straight up through the iron roof. This is the kitchen that was later rebuilt.',
    'An old metal stove with a tall chimney pipe in an iron-sheet shed',
    'westhill', 'April 2022', 'meals-kitchen', 'portrait'),
  buildingStairs2: m('wh-building-stairs-2', 'Up to the second-floor classrooms',
    'These timber stairs are the only way up. A safer building is part of the plans Westhill has had drawn up.',
    'A timber staircase beside iron-sheet classrooms',
    'westhill', 'June 2023', 'places-visits'),
  laneFar: m('wh-lane-far', 'Laundry over the lane',
    'Most homes here are a single room, so daily life spills out into the lanes. This is the neighbourhood Westhill’s pupils go home to.',
    'A narrow lane between iron sheets with laundry hanging overhead',
    'kibera', 'August 2023', 'places-visits'),
  suppliesTable: m('wh-supplies-table', 'Ready to hand out',
    'Uniforms, shoes, bags and books laid out before the children arrive. Each pile is one child ready for term.',
    'A long table covered with green uniforms, school shoes, backpacks and books',
    'kenya', '2026', 'books-uniforms', 'portrait'),
  newUniformsGarden: m('wh-new-uniforms-garden', 'Ready for school',
    'New uniforms, shoes and bags. For a child, turning up looking like everyone else matters as much as the fees.',
    'Six children in new green school uniforms standing in a row in a garden',
    'kenya', '2026', 'books-uniforms'),
  newUniformsTeacher: m('wh-new-uniforms-teacher', 'Ready for the new term',
    'A uniform is usually bought a size too big, so it lasts two or three years.',
    'Six children in new green uniforms standing with a man in a blue shirt',
    'kenya', '2026', 'books-uniforms'),
  handoverEvent: m('wh-handover-event', 'Handing out uniforms and books',
    'Children wait their turn at the table. Each set of uniform and books goes to a child whose family couldn’t buy them.',
    'A woman sitting with children at a table covered with uniforms and books',
    'kenya', '2026', 'books-uniforms'),
  emptyClassroomB: m('wh-empty-classroom-b', 'What a classroom has to work with',
    'One blackboard for the whole room, and benches that have seen years of use.',
    'A visitor standing in an empty classroom with one blackboard and broken benches',
    'kibera', 'September 2026', 'washrooms-repairs'),
  womanClassroom: m('wh-woman-classroom', 'Our founder on a visit',
    'Maggie Mburu visits the schools and homes in person, to see how the children are doing and what is still needed.',
    'Maggie Mburu, founder of Furaha Ministries, standing in a classroom in Kibera',
    'kibera', 'September 2026', 'places-visits'),
  twoWomen: m('wh-two-women', 'On a visit',
    'Visits are as much about the adults who care for these children as about the children themselves.',
    'Two women standing arm in arm in front of a stone wall',
    'kenya', 'September 2026', 'places-visits'),
  steelDoors: m('wh-steel-doors', 'Stone and steel',
    'Iron sheets rust through within a few years. Stone walls and steel doors last, and can be locked at night.',
    'Collage of a lane with stone buildings and steel doors',
    'kibera', '2026', 'washrooms-repairs', 'square'),
  amaniChildrenCow2: m('am-children-cow-2', 'Out to graze',
    'Fresh grass along the path saves the home the cost of feed.',
    'Children walking behind a cow on a grassy path',
    'amani', 'April 2025', 'childrens-home'),
  kiberaLibraryBooks: m('kibera-library-children-books', 'New books at the library',
    'Furaha donated the books and uniforms, and the library handed them to the children who needed them.',
    'Children in purple school uniforms clapping in a library',
    'kibera', 'September 2026', 'books-uniforms'),
  youngClassWide: m('wh-young-class-wide', 'Every bench filled',
    'Teacher Salim’s younger class at full strength. When fees go unpaid, it is seats like these that empty.',
    'Young Westhill pupils in green uniforms sitting on benches and plastic chairs in a crowded classroom',
    'westhill', 'August 2023', 'classrooms', 'portrait'),
  classStandingChairs: m('wh-class-standing-chairs', 'Desks and plastic chairs',
    'Wooden desks and plastic chairs, whatever the school could find. New desks are on Westhill’s list of needs.',
    'Older pupils standing by desks and blue plastic chairs in an iron-sheet classroom',
    'westhill', 'August 2023', 'classrooms', 'square'),
  planFrontCorner: m('wh-plan-front-corner', 'The planned school, from the front',
    'Built like Westhill’s current rooms, iron sheets on timber over a stone base, but with concrete floors and proper windows.',
    '3D drawing of a planned blue two-storey school building with a stone ground floor',
    'westhill', 'October 2023', 'washrooms-repairs'),
  planBalconies: m('wh-plan-balconies', 'Classrooms off a balcony',
    'Upstairs, the classrooms open onto a balcony with a steel railing. That is where Grades 5 to 9 would be.',
    '3D drawing of the planned school showing classroom doors along an upper balcony',
    'westhill', 'October 2023', 'washrooms-repairs'),
  planEndWall: m('wh-plan-end-wall', 'Steel windows on every floor',
    'The plans call for steel casement windows, so every classroom would have light and air.',
    '3D drawing of the end of the planned school building with rows of windows',
    'westhill', 'October 2023', 'washrooms-repairs'),
  planCorridor: m('wh-plan-corridor', 'The ground-floor corridor',
    'Grades 1 to 4 would be along this corridor, with a staffroom and reception at one end.',
    '3D drawing of a corridor with classroom doors, a large window and a staircase',
    'westhill', 'October 2023', 'washrooms-repairs'),
  planRear: m('wh-plan-rear', 'Room for Grades 1 to 9',
    'Nine classrooms, a laboratory and a staffroom. Today the same school is spread across iron-sheet rooms on a narrow lane.',
    '3D drawing of the back of the planned blue school building',
    'westhill', 'October 2023', 'washrooms-repairs'),
  planGable: m('wh-plan-gable', 'The latest drawing',
    'The architect’s final version, from the end of October 2023. This is the building Westhill hopes to raise the money for.',
    '3D drawing of the planned school building surrounded by trees',
    'westhill', 'October 2023', 'washrooms-repairs'),
  maggieFloral: m('maggie-floral', 'Maggie Mburu',
    'Founder of Furaha Ministries.',
    'Portrait of Maggie Mburu smiling, in a red floral top',
    'kenya', '', 'places-visits', 'portrait'),
} satisfies Record<string, MediaItem>;

export type MediaKey = keyof typeof MEDIA;

/** The full washroom film: old toilets → materials → building → finished block → pupils. */
export const WASHROOM_FILM = {
  src: '/videos/washroom-film.mp4',
  poster: MEDIA.washroomFilmPoster.src,
  title: 'Building new washrooms at Westhill',
  place: WESTHILL,
  duration: '1:03',
  chapters: [
    { time: 0, label: 'The old toilets', description: 'Iron-sheet toilets with dirt floors.' },
    { time: 18, label: '“Girls toilet please”', description: 'Written by hand on the iron sheets.' },
    { time: 26, label: 'Materials arrive', description: 'Toilet pans, timber and piping on site.' },
    { time: 30, label: 'Walls go up', description: 'A mason lays the stone walls.' },
    { time: 37, label: 'Doors', description: 'A carpenter builds the timber doors.' },
    { time: 43, label: 'Finished', description: 'The new plastered washroom block.' },
    { time: 49, label: 'The pupils', description: 'The children the washrooms were built for.' },
  ],
};

/** Every other video on the site. Posters are frames from the video itself. */
export interface VideoItem {
  id: string;
  src: string;
  poster: string;
  title: string;
  caption: string;
  place: MediaPlace;
  placeLabel: string;
  date: string;
  duration: string;
  category: MediaCategory;
  /** Local review only: file is git-ignored and the item is hidden in production builds. */
  privateReview?: boolean;
}

const v = (
  id: string, title: string, caption: string, place: MediaPlace, date: string, duration: string,
  category: MediaCategory, file = `/videos/${id}.mp4`, privateReview = false,
): VideoItem => ({
  id, src: file, poster: `/media/poster-${id}.jpg`, title, caption, place,
  placeLabel: place === 'westhill' ? WESTHILL : place === 'amani' ? AMANI : place === 'kibera' ? KIBERA : KENYA,
  date, duration, category, privateReview,
});

export const VIDEOS: VideoItem[] = [
  v('amani-children-say-hello', 'Children at Amani say hello',
    'Some of the children at Amani, introducing themselves in their own words.', 'amani', 'April 2025', '0:36', 'childrens-home'),
  v('amani-singing', 'Singing at Amani',
    'Songs from church and school, sung together on the lawn.', 'amani', 'April 2025', '1:12', 'childrens-home'),
  v('amani-books-and-games', 'Books and games at Amani',
    'Picture books and board games for after school. Quiet time matters in a busy home.', 'amani', 'April 2025', '0:53', 'childrens-home'),
  v('amani-indoor-activities', 'An afternoon at Amani',
    'Two minutes inside the home on an ordinary afternoon.', 'amani', 'April 2025', '2:00', 'childrens-home'),
  v('kibera-library-books-handover', 'Books and uniforms at the library',
    'Furaha donated the books and uniforms, and the library handed them to the children who needed them.', 'kibera', 'September 2026', '1:23', 'books-uniforms'),
];

/** Shown only when running locally (npm run dev) until Franklin decides. */
export const PRIVATE_REVIEW_VIDEOS: VideoItem[] = !import.meta.env.DEV ? [] : [
  { ...v('westhill-teacher-salim', 'REVIEW ONLY · Westhill with Teacher Salim',
    'Not published. Local review copy of the 8-minute Westhill film.', 'westhill', '2022', '8:36', 'classrooms',
    '/videos/_private/westhill-teacher-salim-REVIEW.mp4', true), poster: '/media/wh-salim-full-class.jpg' },
];
