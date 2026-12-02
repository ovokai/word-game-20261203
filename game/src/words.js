// words.js — the wordbook and the letter values for Alphabet Ashes.
// Every word a player may play must be in WORDS. The list is plain common
// English, 3 to 8 letters, so a normal player finds words they know.
'use strict';

// Space-separated so the list stays compact; split once at load time.
const WORD_TEXT =
  // 3 letters
  'ace act add age ago aid aim air ale all and ant ape apt arc are arm art ash ask ate awe axe ' +
  'bad bag ban bar bat bay bed bee beg bet bid big bin bit bow box boy bud bug bun bus but buy ' +
  'cab can cap car cat cod cog con cow cry cup cut dad dam day den dew did die dig dim dip dog ' +
  'dot dry dug ear eat eel egg ego elf elk elm end era eve eye fan far fat fee few fig fin fir ' +
  'fit fix flu fly fog for fox fun fur gap gas gem get gig gin god got gum gun gut guy ham has ' +
  'hat hay hen her hey hid him hip his hit hog hop hot how hub hue hug hum hut ice ill ink inn ' +
  'ion jam jar jaw joy jug jut keg ken key kid kin kit lab lad lag lap law lay leg let lid lie ' +
  'lip lit log lot low mad man map mat may men met mix mob mom mud mug nap net new nil nod nor ' +
  'not now nut oak oar oat odd off oil old one opt orb ore our out owl own pad pan par pat paw ' +
  'pay pea pen per pet pie pig pin pit ply pod pop pot pro pry pub pun put rag ram ran rap rat ' +
  'raw ray red rib rid rig rim rip rob rod rot row rub rug rum run rut sad sag sap sat saw say ' +
  'sea see set sew she shy sin sip sir sit six ski sky sly sob son sow soy spa spy sty sub sun ' +
  'tab tad tag tan tap tar tea ten the tie tin tip toe ton top tot tow toy try tub tug two use ' +
  'van vat vet via vow war was wax way web wed wet who why wig win wit wok won yak yam yap yaw ' +
  'yes yet you zip zoo ' +
  // 4 letters
  'able acid aged also area army aunt auto away baby back bail bait bake ball band bank bare ' +
  'bark barn base bash bath beam bean bear beat beef beer bell belt bend bent best beta bets ' +
  'bill bind bird bite bits blow blue blur boar boat body boil bold bolt bomb bond bone book ' +
  'boom boot bore born boss both bout bowl bulk bull bump burn bury bush busy butt buzz cafe ' +
  'cage cake call calm came camp cane cape card care carp cart case cash cast cave cell cent ' +
  'chap char chat chef chew chin chip chop cite city clad clam clan clap claw clay clip club ' +
  'clue coal coat code coil coin cold colt comb come cone cook cool cope copy cord core cork ' +
  'corn cost cozy crab crew crib crop crow cube cure curl curt cute daft dare dark dart dash ' +
  'data date dawn daze dead deaf deal dear debt deck deed deem deep deer deft demo dent deny ' +
  'desk dial dice died diet digs dime dine ding dirt dish dive dock doll dome done door dose ' +
  'dove down doze drag draw dream dress drew drift drill drink drip drive drop drum duck dude ' +
  'duel dues dull dump dune dusk dust duty each eager eagle early earn ears earth ease east ' +
  'easy eats echo edge edit eggs else emit ends epic era err even ever evil exam exit eyes ' +
  'face fact fade fail fair fake fall fame fare farm fast fate fear feat feed feel feet fell ' +
  'felt fence fern fest fete feud fews file fill film find fine fins fire firm fish fist fits ' +
  'five fizz flag flat flaw flea flee fleet flesh flex flew flex flip flow foam foil fold folk ' +
  'fond font food fool foot ford fore fork form fort foul four fowl fox free frog from fuel ' +
  'full fund funk funny furs gain gala gale game gap gape gaps gas gate gave gaze gear gems ' +
  'gene gent gets gift gill girl give glad glam glee glen glow glue goal goat goes gold golf ' +
  'gone good gore gown grab gram gray great green greet grew grey grid grin grip grit groan ' +
  'groom gross group grow grub grunt guard guess guest guide guild guilt gulf gums gun guns ' +
  'guru gush gust guts guys hack hail hair half hall halo halt hand hang hard harm harp hart ' +
  'hash haste hat hate haul have hawk haze head heal heap hear heat heed heel held hell helm ' +
  'help hence herb herd here hero hers hide high hike hill hint hip hire his hiss hits hoax ' +
  'hold hole holy home hone hood hook hoop hope horn horse hose host hour huge hull hunt hurt ' +
  'hush hut ice icon idea idle inch into iron isle itch item jars jazz jeans jeep jerk jets ' +
  'jewel jobs join joke jolt jots jump june junk jury just keen keep kept keys kick kid kill ' +
  'kind king kiss kit kite knee knew knit knot know lab lack lady laid lake lamb lamp land ' +
  'lane laps large lash last late laugh laws lay lays lazy lead leaf leak lean leap learn ' +
  'lease least leather leave led left leg legs lend lens lent less liar libs lid life lift ' +
  'like limb lime line link lion lip lips list lit live load loaf loan lock loft log lone ' +
  'long look loom loop lord lore lose loss lost lot loud love luck lump lung lure lush made ' +
  'mage maid mail main make male mall malt man mane many map maps mare mark mars mart mask ' +
  'mass mast mate math maze mead meal mean meat meek meet melt memo men mend menu meow mere ' +
  'mess meta mete mews mice mick mics mid mile milk mill mind mine mint miss mist mite mix ' +
  'moan mock mode mold mole moll mom monk mood moon moor mope more morn most moth move much ' +
  'muck mud mug mule mull mum munch mural muse mush music must mute mutt myth nail name nap ' +
  'naps navy near neat neck need neil nest nets news next nice nick night nine node none ' +
  'noon nor norm nose note noun nude null numb nuts oaks oath oats obey oboe odds off oil ' +
  'old omit once one only onto open oral orbit orch ores ours out oven over owe owl own pace ' +
  'pack pact pad page paid pain pair pale palm pan pane pang pant paper pare park part pass ' +
  'past pat path pats pawns pays pea peak pear peas peat peck peek peel peer peg pen pens ' +
  'pent pep per perk pest pet pets pews pick pie pies pile pin pine ping pink pins pint pipe ' +
  'pit pitch pits pity place plain plan plane plant plate play plea plead plot plow ploy plug ' +
  'plum plus pods poem poet point poke pole poll pond pool poor pope pork port pose post pot ' +
  'pots pout pow pram pray prep press prey price prick pride prime print prior prism privy ' +
  'prize pro prod prof prog prom prompt prone proof prop pros proud prove prowl proxy pry ' +
  'pub pull pulp pulse pump punch punk punts pure purr push put puts quads quail quay queen ' +
  'queer quest quick quiet quilt quit quite quiz quota quote race rack rage raid rail rain ' +
  'raise raja rake ram ramp ran rang rank rant rap rare rash rat rate rats raw ray rays read ' +
  'real ream reap rear rears reed reef reel refer reign rein relic rely reman rent reps rest ' +
  'rib ride ridge rid rig right rim ring riot ripe rise risk rite rival river road roam roar ' +
  'roast robe rock rod rode role roll roof room root rope rose rosy rot rough round route row ' +
  'rows rub rude rug ruin rule rump run runs runt rural rush rust rut sad safe saga sage said ' +
  'sail sale salt same sand sane sang sank sap sat save saw say says scale scan scar scene ' +
  'scent school scoot scope score scorn scout scrap screw scrub sea seal seam search season ' +
  'seat sect see seed seek seem seen seep seer self sell semi send sent serif set sets sew ' +
  'sewn shack shade shaft shake shall shame shape share shark sharp shawl shear shed sheep ' +
  'sheet shelf shell shift shine ship shirt shock shoe shone shook shore short shot should ' +
  'shout show shown shred shrewd shut shy sick side sigh sight sign silk sill silly silo ' +
  'sing sink sir site sits six size ski skid skill skin skirt sky slab slack slam slap slash ' +
  'slate slave sled sleek sleep sleet slept slice slick slid slim slip slit slot slow slug ' +
  'slum slump smack small smart smash smell smile smirk smoke smooth snack snail snake snap ' +
  'snare sneak sneer sniff snip snob snow snub snug soak soap soar sob sobs sock soda sofa ' +
  'soft soil sold sole solo some son song sons soon soot sore sort soul soup sour south sow ' +
  'space spade span spare spark speak spear spec speed spell spend spent sphere spice spill ' +
  'spin spine spirit spit spite split spoil spoke spoon sport spot spray spread spring sprint ' +
  'spur spy squad square squat stack staff stage stain stair stake stale stall stamp stand ' +
  'star stare start state stay steak steal steam steel steep steer stem step stew stick stiff ' +
  'still sting stir stock stole stone stood stool stoop stop store storm story stove straight ' +
  'strain strand strap straw stream street stress stretch strict stride strike string strip ' +
  'stroke stroll strong struck strut stuck student study stuff stupid style suave sub sue ' +
  'suffer sugar suite sum sun sunny super surge sure surf surge swell swift swim swing switch ' +
  'sword sworn symbol sync system table tack tail take tale talk tall tank tape tap target ' +
  'task taste tasty tax tea teach team tear teas tech tell temp ten tend tens tent term test ' +
  'text than thank that thaw the their them then there these they thick thief thin thing ' +
  'think third this those though thought thread threat three throat through throw thumb thus ' +
  'tick tide tidy tied tier tiger tight tile till tilt time tin tiny tip tire title toast ' +
  'today toe told toll tomb tone tong tongue tonight tool toot tooth top topic torch torn ' +
  'toss total touch tough tour tow toward towel tower town toy trace track trade trail train ' +
  'trait trap trash travel tray tread treat tree trend trial tribe trick tried trim trio trip ' +
  'trod troop trout troy true truly trunk trust truth try tub tube tuck tues tug tulip tune ' +
  'turn twig twin two type ugly undo unit until upon upper upset urban urge use used user ' +
  'uses usual utter vague vain vale valid value van vans vapor vary vast veil vein vent verb ' +
  'very vest veto via vice view vine vintage vinyl violin virgin visit vital vivid vocal void ' +
  'volt vote vow vowel voyage wage waist wait wake walk wall wand want war warm warn wash wasp ' +
  'waste watch water wave wax way ways weak wealth wear weave web wed week weep weigh weird ' +
  'well west wet whale what wheat wheel when where which while whip white who whole whose why ' +
  'wide wife wild will win wind wine wing wink win wins winter wipe wire wise wish wit with ' +
  'woe wolf woman wonder wood wool word wore work world worm worn worry worse worth wound ' +
  'wrap wrist write wrong yard yarn year yell yes yet yield yoga yoke you young your youth ' +
  'zero zest zig zip zone zoom';

const WORDS = WORD_TEXT.split(' ').filter(Boolean);
const WORD_SET = new Set(WORDS);

// Letter values: common letters are cheap, rare letters pay more.
// Using the letter that is about to burn doubles that letter's value.
const LETTER_VALUES = {
  A: 1, E: 1, I: 1, O: 1, N: 1, R: 1, T: 1, L: 1, S: 1, U: 1,
  D: 2, G: 2,
  B: 3, C: 3, M: 3, P: 3,
  F: 4, H: 4, V: 4, W: 4, Y: 4,
  K: 5,
  J: 8, X: 8,
  Q: 10, Z: 10,
};
