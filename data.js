/* data.js — 방송국, 오르벨 말, 부호표, 밤 열 개, 이야기. 모두 지어낸 것이다. 문구는 [한국어, 영어] 짝 */
export const STN = {
  light: { n: ["별끝 등대", "Starpoint Lighthouse"], inst: "bell", hue: "#ffd27a", cap: [["자장가를 틀어 드립니다. 밤바다가 덜 무섭도록.", "A lullaby, so the sea feels less dark."], ["불빛은 여기 있어요. 천천히 오세요.", "The light is here. Take your time."]], d: ["밤마다 같은 자장가를 튼다. 신청곡은 받지 않는다.", "Plays the same lullaby every night. Takes no requests."] },
  boat: { n: ["조약돌호", "The Pebble"], inst: "beep", hue: "#ff9d7a", cap: [["뚜, 뚜우. 여기는 조약돌호.", "Beep, beeep. This is the Pebble."], ["고양이가 전건 위에 앉았습니다. 잠시만요.", "The cat sat on the key. One moment."]], d: ["셋이 탄 작은 배. 선원 명단에 고양이도 있다.", "A small boat with a crew of three, one of them a cat."] },
  post: { n: ["초롱포 우체국", "Lantern Bay Post"], inst: "bell", hue: "#ffb0a0", cap: [["심야 안내입니다. 종소리를 세어 주세요.", "Night desk. Please count the chimes."], ["편지는 자고 있습니다. 깨우지 마세요.", "The letters are asleep. Do not wake them."]], d: ["밤에는 종소리로 사서함 번호를 알려 준다.", "At night it rings out box numbers in chimes."] },
  galley: { n: ["조약돌호 부엌", "The Pebble's Galley"], inst: "accordion", hue: "#ffc36b", cap: [["오늘 저녁은 감자수프, 반찬은 음악.", "Tonight: potato soup with a side of music."], ["국자를 놓고 한 곡만 더.", "One more song before the ladle."]], d: ["파도가 잔잔한 날에만 들린다. 고양이는 싫어한다.", "Heard only on calm nights. The cat disapproves."] },
  isle: { n: ["떠도는 섬", "The Wandering Isle"], inst: "glass", hue: "#8ff0d8", cap: [["(유리 풍경이 바람에 흔들린다)", "(Glass chimes sway in the wind)"], ["(섬이 조금 움직인다)", "(The island drifts a little)"]], d: ["지도에 없다. 어제 있던 자리에도 없다.", "Not on the map. Not where it was yesterday, either."] },
  tide: { n: ["물때 관측소", "Tide Station"], inst: "bell", hue: "#9fd0ff", cap: [["종 한 번에 한 뼘. 받아 적으세요.", "One chime, one hand high. Write it down."], ["게가 자로 줄다리기를 합니다. 측정 중단.", "Crabs are using the ruler. Measurement paused."]], d: ["물 높이를 종소리로 알려 준다. 가끔 게가 방해한다.", "Reports the tide in chimes, crabs permitting."] },
  orvel: { n: ["오르벨 어민 방송", "Orvel Fishers' Radio"], inst: "voice", hue: "#c7a6ff", cap: [["", ""]], d: ["바다 건너 오르벨의 말로 이야기한다. 사전이 필요하다.", "Speaks Orvelian from across the water. Bring a dictionary."] },
  bakery: { n: ["새벽 빵집", "Before-Dawn Bakery"], inst: "flute", hue: "#ffbe73", cap: [["반죽이 아직 잡니다. 조용히 들어 주세요.", "The dough is still asleep. Listen quietly."], ["첫 빵은 청취자의 상상 속으로 배달됩니다.", "The first loaf is delivered to your imagination."]], d: ["빵이 부풀어 오르는 소리를 생중계한다.", "Live coverage of bread rising."] },
  cats: { n: ["지붕 고양이 합창단", "Rooftop Cat Choir"], inst: "string", hue: "#ff9fc4", cap: [["야아옹. 다음 곡도 야아옹입니다.", "Meow. Our next song is also Meow."], ["조용히 해 달라는 엽서, 잘 받았습니다.", "Thank you for the postcards asking us to stop."]], d: ["단원 다섯, 곡목 하나.", "Five members, one song."] },
  stars: { n: ["언덕 천문대", "Hilltop Observatory"], inst: "glass", hue: "#b9c6ff", cap: [["오늘은 비가 와서 별 대신 우산을 셉니다.", "Rain tonight, so we are counting umbrellas."], ["구름 뒤에 있습니다. 별은 원래 그렇습니다.", "The stars are behind the clouds. They usually are."]], d: ["비 오는 밤에도 별이 어디 있는지 알려 준다.", "Tells you where the stars are, even in the rain."] },
  snail: { n: ["달팽이 우편", "Snail Mail"], inst: "flute", hue: "#b8e986", cap: [["속보입니다. 지난주에 출발한 속보입니다.", "Breaking news, sent last week."], ["배달원이 대문 앞까지 왔습니다. 사흘만 더.", "Our courier is at the gate. Three more days."]], d: ["늦지만 젖은 날에는 조금 빨라진다.", "Slow, but slightly faster when wet."] },
  whale: { n: ["고래 심야 상담소", "Whale's Late-Night Advice"], inst: "string", hue: "#7fc4ff", cap: [["숨을 크게 쉬어 보세요. 저는 한 시간 참습니다.", "Take a deep breath. I hold mine for an hour."], ["잠이 안 오면 물 위로 올라와 보는 것도 방법입니다.", "Can't sleep? Try surfacing for a while."]], d: ["느리고 다정하게 답한다. 답은 늘 숨쉬기다.", "Slow, kind replies. The answer is always breathing."] },
  cloud: { n: ["구름 예보국", "Cloud Forecast Bureau"], inst: "flute", hue: "#cfe0f5", cap: [["내일 날씨는 저희 기분에 달려 있습니다.", "Tomorrow's weather depends on our mood."], ["방금 재채기로 번개가 쳤습니다. 죄송합니다.", "That lightning was a sneeze. Sorry."]], d: ["구름이 직접 예보한다. 적중률은 비밀이다.", "Forecasts by actual clouds. Accuracy undisclosed."] },
  clock: { n: ["시계탑 혼잣말", "The Clock Tower Mutters"], inst: "bell", hue: "#ffe08a", cap: [["지금은 지금입니다. 이상 시보였습니다.", "The time is now. That was the time."], ["똑, 딱, 똑. 딱을 빠뜨렸네요. 다시.", "Tick, tock, tick. I skipped a tock. Again."]], d: ["아무 데나 끼어들어 시간을 알려 준다.", "Barges into other broadcasts to tell the time."] },
  lib: { n: ["잠 안 오는 도서관", "The Sleepless Library"], inst: "string", hue: "#e0b48c", cap: [["오늘 읽을 책은 이불 사용 설명서입니다.", "Tonight's reading: the manual for a blanket."], ["쪽을 넘깁니다. 사락. 또 넘깁니다. 사락.", "Turning a page. Rustle. And another. Rustle."]], d: ["사서 부엉이가 아주 작은 소리로 읽어 준다.", "An owl librarian reads in a very small voice."] },
  moon: { n: ["달 뒷면 분실물 센터", "Far Side Lost & Found"], inst: "glass", hue: "#f1e7c9", cap: [["양말 한 짝 보관 중입니다. 늘 한 짝입니다.", "We have one sock. It is always one."], ["우산 삼천 개, 찾으러 오신 분 없음.", "Three thousand umbrellas, zero visitors."]], d: ["잃어버린 물건은 결국 여기로 온다.", "Where lost things end up."] },
  self: { n: ["초롱포 청취소", "Lantern Bay Listening Post"], inst: "flute", hue: "#ffb547", cap: [["…지금 이 방송을 듣는 사람이 방송하고 있습니다.", "…The one listening is the one on air."], ["켜 두셨네요. 마이크.", "You left the microphone on."]], d: ["바로 이 방이다. 밤새 켜 둔 마이크로 빗소리가 나갔다.", "This very room. The mic was on all night, sending out the rain."] },
};
export const STN_IDS = Object.keys(STN);
export const INST = { bell: ["종", "Bell"], flute: ["피리", "Flute"], string: ["켜는 현", "Bowed string"], accordion: ["손풍금", "Squeezebox"] };

/* 오르벨 말: 게임용으로 지어낸 말. v = 음절마다의 모음 번호(합성 목소리용) */
export const WORD = {
  sorel: { w: ["소렐", "sorel"], m: ["안개", "fog"], v: [2, 1] }, miruka: { w: ["미루카", "miruka"], m: ["작은 배", "small boat"], v: [3, 4, 0] },
  tuli: { w: ["툴리", "tuli"], m: ["함께", "together"], v: [4, 3] }, orna: { w: ["오르나", "orna"], m: ["새벽", "dawn"], v: [2, 4, 0] },
  beshu: { w: ["베슈", "beshu"], m: ["항구", "harbor"], v: [1, 4] }, kanum: { w: ["카눔", "kanum"], m: ["온다", "is coming"], v: [0, 4] },
  limos: { w: ["리모스", "limos"], m: ["등불", "lantern"], v: [3, 2, 4] }, holu: { w: ["홀루", "holu"], m: ["고래", "whale"], v: [2, 4] },
  netu: { w: ["네투", "netu"], m: ["비", "rain"], v: [1, 4] }, danka: { w: ["단카", "danka"], m: ["고양이", "cat"], v: [0, 0] },
};
/* 달빛 부호: 0 = 짧게, 1 = 길게. 실제 모스 부호가 아니다 */
export const CODE = {
  well: { p: [0, 1, 1, 0, 1], m: ["모두 잘 있다", "All of us are well"] }, fish: { p: [0, 1, 0, 1, 1], m: ["고기를 많이 잡았다", "We caught many fish"] },
  sick: { p: [1, 1, 0, 0, 1], m: ["고양이가 멀미한다", "The cat is seasick"] }, soup: { p: [0, 0, 1, 1, 0], m: ["수프가 다 됐다", "The soup is ready"] },
  lamp: { p: [1, 0, 0, 1, 0], m: ["등불을 켜 달라", "Please light the lamp"] }, home: { p: [1, 0, 1, 1, 0], m: ["이제 돌아간다", "We are heading home"] },
};
/* 방송 하나: id, f 눈금(둘이면 번갈아 나타남), w 폭, str 세기, dir 방향(도), band 소리 높이(1 낮음 2 가운데 3 높음), drift [폭, 주기초], p 내용 */
const tune = (a, inst) => ({ k: "tune", a, inst });
export const LULL_A = [3, 5, 4, 2], LULL_B = [1, 3, 2, 4];
export const NIGHTS = [
  { t: ["첫 신호", "First Signal"], use: [], start: 38, par: 60, from: ["등대지기", "Lighthouse keeper"], seen: ["40~50", "40-50"],
    note: ["비가 와서 제 라디오가 고장 났어요. 등대에서 자장가가 잘 나가고 있는지 들어 봐 주시겠어요? 눈금 40에서 50 사이예요.", "The rain broke my radio. Could you check that the lighthouse lullaby is going out? It is between 40 and 50 on the dial."],
    tip: ["다이얼을 돌리면 물결 화면이 움직입니다. 밝은 줄을 가운데 바늘에 맞추면 소리가 또렷해져요.", "Turn the dial and the ripple screen moves. Put the bright line under the needle and the sound clears."],
    q: [{ s: "light", type: "mel", ask: ["자장가 네 음을 순서대로 적어 주세요", "Write the four lullaby notes in order"] }],
    s: [{ id: "light", f: 46, w: 1, p: { k: "mel", a: LULL_A } }, { id: "bakery", f: 71.4, w: 0.9, p: tune([2, 3, 5, 3, 2, 1]) }] },
  { t: ["가는 신호", "A Thin Signal"], use: [], start: 52, par: 70, from: ["선착장 매표원", "Pier ticket clerk"], seen: ["60~70", "60-70"],
    note: ["조약돌호라는 작은 배가 있어요. 밤마다 짧고 긴 소리로 안부를 보낸대요. 눈금 60에서 70 사이, 아주 가늘게 들릴 거예요.", "There is a small boat called the Pebble. Every night it sends word in short and long beeps. Look between 60 and 70. It will be thin."],
    tip: ["신호 폭이 좁습니다. 근처까지 돌린 뒤 − 와 + 단추로 조금씩 맞추세요.", "The signal is narrow. Get close with the dial, then nudge with − and +."],
    q: [{ s: "boat", type: "code", ans: "well", opt: ["fish", "well", "lamp", "soup"], ask: ["부호표에서 같은 신호를 고르세요", "Find the matching signal in the code book"] }],
    s: [{ id: "boat", f: 66.3, w: 0.55, p: { k: "code", a: CODE.well.p } }, { id: "cats", f: 57.2, w: 0.7, p: tune([4, 3, 4, 5, 1]) }] },
  { t: ["안테나", "Antenna"], use: ["ant"], start: 40, ant: 300, par: 110, from: ["사서함 주인", "A box renter"], seen: ["25~35", "25-35"],
    note: ["사서함 번호를 잊어버렸어요. 우체국 심야 안내가 종소리로 알려 준대요. 우체국은 여기서 남동쪽, 눈금은 25에서 35 사이입니다.", "I forgot my box number. The post office night desk rings it out in chimes. It lies southeast of here, between 25 and 35."],
    tip: ["오늘부터 안테나가 있습니다. 신호가 오는 쪽으로 돌리면 흐린 줄이 밝아져요.", "You now have an antenna. Point it at the source and faint lines brighten."],
    q: [{ s: "post", type: "num", ask: ["① 종소리를 세어 번호 세 자리를 적으세요", "1. Count the chimes and write three digits"] },
      { s: "boat", type: "code", ans: "fish", opt: ["well", "soup", "fish", "home"], seen: ["10~20", "10-20"], ask: ["② 조약돌호: 눈금 10~20, 서쪽. 오늘 안부를 부호표에서 고르세요", "2. The Pebble: 10-20, west. Find today's word in the code book"] }],
    s: [{ id: "post", f: 28.7, w: 0.7, dir: 135, p: { k: "num", a: [3, 4, 2] } }, { id: "boat", f: 15.3, w: 0.65, dir: 270, p: { k: "code", a: CODE.fish.p } }, { id: "stars", f: 47.5, w: 0.7, dir: 330, p: tune([5, 4, 5, 3, 2]) }] },
  { t: ["웅웅거리는 밤", "The Humming Night"], use: ["filt"], start: 64, hum: 1, par: 110, from: ["항구 식당 주인", "Harbor diner owner"], seen: ["70~80", "70-80"],
    note: ["배에서 요리하는 친구가 밤마다 악기를 켠대요. 무슨 악기인지 저에게만 안 알려 줘요. 70에서 80 사이인데 냉장고가 낮게 웅웅거려서 못 듣겠어요.", "My friend cooks on a boat and plays an instrument at night, but won't tell me which. It is between 70 and 80, and my fridge hums too low and loud to hear it."],
    tip: ["소리 거르개를 써 보세요. 낮은 잡음을 빼고 가운데나 높은 소리만 남길 수 있습니다.", "Try the sound filter. It can drop the low hum and keep only the middle or high range."],
    q: [{ s: "galley", type: "inst", ask: ["① 소리나 물결 모양을 보고 악기를 고르세요", "1. Pick the instrument by its sound or its wave"] },
      { s: "tide", type: "num", seen: ["80~90", "80-90"], ask: ["② 물때 관측소: 눈금 80~90. 종소리 세 자리를 적으세요", "2. Tide Station: 80-90. Write the three chime counts"] }],
    s: [{ id: "galley", f: 74.2, w: 0.7, band: 2, p: { k: "inst", inst: "accordion", a: [1, 3, 5, 4, 3, 2] } }, { id: "tide", f: 84.8, w: 0.7, band: 3, p: { k: "num", a: [4, 1, 3] } }, { id: "snail", f: 60.6, w: 0.7, band: 3, p: tune([1, 2, 3, 2]) }] },
  { t: ["움직이는 방송", "A Moving Broadcast"], use: ["ant"], start: 44, ant: 0, par: 125, from: ["등대지기", "Lighthouse keeper"], seen: ["47~57", "47-57"],
    note: ["우리 등대 자장가는 원래 반쪽이에요. 나머지 반쪽이 서쪽 바다에서 들렸다는 사람이 있어요. 눈금 52쯤인데, 자꾸 움직인대요.", "Our lullaby is only half a song. Someone heard the other half from the western sea, around 52. They say it keeps moving."],
    tip: ["구불구불한 줄이 움직이는 신호입니다. 바늘이 줄을 따라가도록 다이얼을 천천히 돌리세요.", "The winding line is a moving signal. Turn the dial slowly so the needle rides along it."],
    q: [{ s: "isle", type: "mel", ask: ["① 자장가의 나머지 네 음을 적어 주세요", "1. Write the other four notes of the lullaby"] },
      { s: "galley", type: "inst", seen: ["65~77", "65-77"], ask: ["② 조약돌호 부엌: 눈금 65~77, 북서쪽. 요리사가 악기를 바꿨어요. 무엇일까요?", "2. The Pebble's galley: 65-77, northwest. The cook switched instruments. To what?"] }],
    s: [{ id: "isle", f: 52, w: 0.85, dir: 270, drift: [2, 26], p: { k: "mel", a: LULL_B } }, { id: "galley", f: 71, w: 0.85, dir: 315, drift: [2.2, 24], p: { k: "inst", inst: "flute", a: [2, 4, 3, 5, 1] } }, { id: "whale", f: 34.5, w: 0.8, dir: 180, p: tune([1, 2, 1, 3]) }] },
  { t: ["번개 치는 밤", "Lightning"], use: ["filt", "shield"], start: 40, bolt: [10, 5], par: 125, from: ["물때 관측원", "Tide watcher"], seen: ["25~35", "25-35"],
    note: ["번개 때문에 받아 적은 걸 자꾸 놓쳐요. 오늘 물때 네 자리를 대신 적어 주세요. 눈금 25에서 35 사이, 종 한 번이 한 뼘입니다.", "Lightning keeps wiping my notes. Please write tonight's four tide marks. Between 25 and 35, one chime per hand."],
    tip: ["하늘이 번쩍이면 곧 잡음이 옵니다. 그때 ‘가리개’를 누르면 받아 적은 것이 지워지지 않아요.", "After a flash, static is coming. Tap Shield right then to protect what you have written."],
    q: [{ s: "tide", type: "num", ask: ["① 물때 네 자리를 적으세요", "1. Write the four tide marks"] },
      { s: "boat", type: "code", ans: "soup", opt: ["lamp", "sick", "well", "soup"], seen: ["55~65", "55-65"], ask: ["② 조약돌호: 눈금 55~65. 번개 치는 날의 안부를 고르세요", "2. The Pebble: 55-65. Find its word on a stormy night"] }],
    s: [{ id: "tide", f: 31.6, w: 0.7, band: 3, p: { k: "num", a: [2, 5, 1, 4] } }, { id: "boat", f: 60.7, w: 0.65, band: 2, p: { k: "code", a: CODE.soup.p } }, { id: "cloud", f: 47.8, w: 0.7, band: 2, p: tune([3, 5, 4, 5]) }] },
  { t: ["겹친 두 방송", "Two at Once"], use: ["ant", "filt"], start: 58, ant: 180, par: 135, from: ["그물 고치는 사람", "Net mender"], seen: ["60~70", "60-70"],
    note: ["바다 건너 오르벨 어부들이 우리 배 이야기를 하는 것 같아요. 65 근처인데 시계탑이 자꾸 끼어들어요. 오르벨은 북동쪽입니다.", "I think fishers in Orvel, across the sea, are talking about our boat. Near 65, but the clock tower keeps cutting in. Orvel is to the northeast."],
    tip: ["두 방송이 거의 같은 자리에 있습니다. 듣고 싶은 쪽으로 안테나를 돌리면 다른 쪽이 약해집니다.", "Two broadcasts share almost the same spot. Aim at the one you want and the other fades."],
    q: [{ s: "orvel", type: "word", opt: ["holu", "sorel", "miruka", "tuli", "netu"], ask: ["① 사전을 보고 세 낱말을 옮겨 적으세요", "1. Use the dictionary to translate three words"] },
      { s: "post", type: "num", seen: ["25~35", "25-35"], ask: ["② 우체국: 눈금 25~35, 남동쪽. 소포 번호 세 자리를 적으세요", "2. Post office: 25-35, southeast. Write the three-digit parcel number"] }],
    hid: "clock", s: [{ id: "orvel", f: 65.2, w: 0.7, dir: 45, p: { k: "word", a: ["miruka", "sorel", "tuli"] } }, { id: "post", f: 30.2, w: 0.7, dir: 135, p: { k: "num", a: [5, 2, 4] } }, { id: "cloud", f: 30.8, w: 0.8, str: 1.1, dir: 310, p: tune([3, 5, 4, 5]) }, { id: "clock", f: 65.8, w: 0.8, str: 1.15, dir: 215, p: tune([5, 1, 5, 1, 5, 5]) }] },
  { t: ["약한 전지", "Low Battery"], use: ["filt", "amp"], start: 30, bat: 1, par: 115, from: ["선착장 매표원", "Pier ticket clerk"], seen: ["12~22", "12-22"],
    note: ["조약돌호 소리가 아주 작아졌어요. 눈금 12에서 22 사이예요. 정전이라 청취소도 전지로 버텨야 한대요. 아껴 쓰세요.", "The Pebble has gone very quiet, somewhere from 12 to 22. The power is out, so your post runs on a battery. Use it sparingly."],
    tip: ["작은 신호는 ‘증폭’을 켜야 또렷해집니다. 하지만 전지를 빨리 써요. 맞춘 다음에 켜는 편이 좋습니다.", "Weak signals need the Boost, but it eats the battery. Tune first, boost after."],
    q: [{ s: "boat", type: "code", ans: "lamp", opt: ["home", "sick", "lamp", "well", "soup"], ask: ["① 부호표에서 같은 신호를 고르세요", "1. Find the matching signal in the code book"] },
      { s: "tide", type: "num", seen: ["50~60", "50-60"], ask: ["② 물때 관측소: 눈금 50~60. 내일 배가 들어올 물 높이 세 자리", "2. Tide Station: 50-60. The three marks for tomorrow's landing"] }],
    s: [{ id: "boat", f: 17.4, w: 0.65, str: 0.42, band: 3, p: { k: "code", a: CODE.lamp.p } }, { id: "tide", f: 54.9, w: 0.7, str: 0.42, band: 2, p: { k: "num", a: [1, 3, 5] } }, { id: "lib", f: 37.8, w: 0.7, str: 0.45, band: 1, p: tune([2, 1, 2, 3, 1]) }] },
  { t: ["깜빡이는 방송", "Now You Hear It"], use: ["ant", "filt"], start: 40, ant: 90, par: 160, from: ["그물 고치는 사람", "Net mender"], seen: ["45~60", "45-60"],
    note: ["오르벨 방송이 또 잡혔는데, 잠깐 나왔다가 사라져요. 그러고는 다른 자리에서 이어서 말해요. 45에서 60 사이, 북동쪽입니다.", "Orvel is back, but it appears for a moment, vanishes, then carries on somewhere else. Between 45 and 60, to the northeast."],
    tip: ["줄이 두 자리에서 번갈아 나타납니다. 끊긴 동안 다음 자리로 가서 기다리세요. 놓쳐도 다시 돌아옵니다.", "The line alternates between two spots. Move while it is silent and wait. If you miss it, it comes around again."],
    q: [{ s: "orvel", type: "word", opt: ["orna", "miruka", "beshu", "kanum", "limos", "danka"], hide: "kanum", ask: ["① 네 낱말을 옮기세요. 사전에 없는 말이 하나 있어요", "1. Translate four words. One is missing from the dictionary"] },
      { s: "isle", type: "mel", seen: ["20~35", "20-35"], ask: ["② 떠도는 섬: 눈금 20~35, 서쪽. 섬이 보내는 인사 네 음", "2. The Wandering Isle: 20-35, west. Its four-note greeting"] }],
    s: [{ id: "orvel", f: [48.4, 55.6], w: 0.8, dir: 45, p: { k: "word", a: ["orna", "miruka", "beshu", "kanum"] } }, { id: "isle", f: [31.2, 24.4], w: 0.8, dir: 270, p: { k: "mel", a: [5, 2, 4, 1] } }, { id: "moon", f: 67.5, w: 0.7, dir: 250, band: 3, p: tune([5, 3, 4, 1]) }] },
  { t: ["마지막 밤", "The Last Night"], use: ["ant", "filt"], start: 26, ant: 200, hum: 1, par: 210, from: ["등대지기", "Lighthouse keeper"], seen: ["30~40", "30-40"],
    note: ["오늘 밤 조약돌호가 돌아올지도 몰라요. 배, 오르벨, 떠도는 섬. 세 방송을 차례로 찾아 주세요. 자장가가 온전해지면 등대에서 크게 틀게요.", "The Pebble may come home tonight. The boat, then Orvel, then the wandering isle: please find all three. Once the lullaby is whole, I will play it from the lighthouse."],
    tip: ["지금까지 쓴 방법이 모두 나옵니다. 배는 동쪽, 오르벨은 북동쪽, 섬은 서쪽입니다.", "Everything you have learned comes back. The boat is east, Orvel northeast, the isle west."],
    q: [{ s: "boat", type: "code", ans: "home", opt: ["lamp", "home", "well", "sick", "fish"], ask: ["① 배: 눈금 30~40, 동쪽. 무슨 신호인가요?", "1. Boat: 30-40, east. What is the signal?"] },
      { s: "orvel", type: "word", opt: ["holu", "limos", "tuli", "netu", "miruka"], seen: ["55~70", "55-70"], ask: ["② 오르벨: 눈금 55~70, 북동쪽. 네 낱말을 옮기세요", "2. Orvel: 55-70, northeast. Translate four words"] },
      { s: "isle", type: "mel", pre: LULL_A, seen: ["75~85", "75-85"], ask: ["③ 섬: 눈금 75~85, 서쪽. 자장가의 뒷부분을 이어 적으세요", "3. Isle: 75-85, west. Finish the lullaby"] }],
    s: [{ id: "boat", f: 34.6, w: 0.65, dir: 90, band: 3, p: { k: "code", a: CODE.home.p } }, { id: "orvel", f: [59.3, 66.4], w: 0.8, dir: 45, band: 2, p: { k: "word", a: ["miruka", "tuli", "holu", "limos"] } },
      { id: "isle", f: 80, w: 0.85, dir: 270, band: 2, drift: [2, 26], p: { k: "mel", a: LULL_B } }, { id: "self", f: 50, w: 0.7, dir: 0, band: 2, p: tune([1, 3, 2, 3, 5]) }] },
];

/* 밤마다 한 조각씩 모이는 편지 */
export const LETTER = [
  ["등대가 밤마다 같은 자장가를 틀어 주어서, 나는 밤바다가 무섭지 않았다.", "The lighthouse played the same lullaby every night, so the dark sea never scared me."],
  ["배에는 셋이 탔다. 요리사, 고양이, 그리고 나.", "There are three of us aboard: the cook, the cat, and me."],
  ["사서함 342번에 열쇠를 넣어 두고 떠났다. 돌아오면 같이 열어 보자.", "I left a key in box 342 before we sailed. Let's open it together when I am back."],
  ["파도가 잔잔하면 요리사가 손풍금을 켠다. 고양이는 귀를 접는다.", "On calm nights the cook plays the squeezebox. The cat folds its ears."],
  ["그리고 들었다. 자장가의 나머지 반쪽을. 천천히 움직이는 섬에서.", "And then I heard it: the other half of the lullaby, from an island that slowly moves."],
  ["섬의 자리를 적어 둔다. 내일이면 또 달라지겠지만.", "I am writing down where the island is, though it will be elsewhere tomorrow."],
  ["안개 속에서 오르벨 어부들이 우리 배와 함께 가 주었다. 말은 몰라도 뜻은 알았다.", "In the fog, the fishers of Orvel sailed beside us. I did not know the words, but I knew what they meant."],
  ["전지가 얼마 없어 짧게 보낸다. 등불을 켜 두어 줄래?", "The battery is low, so I will be brief. Will you leave a lamp on?"],
  ["새벽에 항구로 들어간다. 오르벨의 말로는 ‘오르나 미루카 베슈 카눔’.", "We will enter the harbor at dawn. In Orvelian: orna miruka beshu kanum."],
  ["누군가 밤마다 듣고 있다는 걸 알았다. 그래서 계속 보낼 수 있었다. 고마워요, 이름 모를 청취원.", "I knew someone was listening every night. That is why I could keep sending. Thank you, listener I have never met."],
];
/* ?demo 와 키가 없을 때 보여 주는 준비된 예시. 실제 Gemini 답변이 아니다 */
export const EXAMPLE = {
  ko: { translation: "작은 배가 안개 속에 있습니다. 우리가 함께 갑니다.", mood: "걱정보다는 다정함에 가까운 말투", story: "오르벨의 어부 한 명이 등을 들어 올렸습니다. 조약돌호의 고양이가 먼저 알아보고 울었습니다. 두 배는 말 대신 등불을 한 번씩 깜빡이며 나란히 나아갔습니다.", next: ["miruka", "limos", "tuli"], nextText: "작은 배와 등불이 함께 있습니다." },
  en: { translation: "A small boat is in the fog. We are going with it.", mood: "Closer to kindness than to worry", story: "One of the Orvel fishers raised a lamp. The Pebble's cat noticed first and called out. The two boats moved on side by side, blinking their lamps instead of speaking.", next: ["miruka", "limos", "tuli"], nextText: "A small boat and a lantern, together." },
};
