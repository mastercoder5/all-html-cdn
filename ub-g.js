/*!
 * <ub-g> — drop-in custom element for the all-html-cdn game collection.
 *
 *   <script src="https://cdn.jsdelivr.net/gh/mastercoder5/all-html-cdn@master/ub-g.js"></script>
 *   <ub-g game="cookieclicker"></ub-g>
 *
 * Attributes
 *   game   game name. Case, spaces, dashes and punctuation are ignored
 *          ("cookieclicker", "cookie-clicker", "Cookie Clicker" all work).
 *   src    optional: full URL of any single-file HTML game (skips the lookup).
 *   base   optional: override the folder games are loaded from.
 *   lazy   optional: only start loading once the element scrolls into view.
 *   nocache optional: always refetch the game file, ignoring the browser cache.
 *
 * Methods
 *   el.reload()   refetch the game file ignoring the cache (handy after editing it).
 *                 Note: jsDelivr itself caches @master for hours; purge it or pin a commit.
 *
 * Size it with CSS (default is 100% wide, 600px tall):
 *   ub-g { height: 80vh; }
 *
 * Regenerate the game table below with:  python3 ub-g-build.py
 */
(() => {
  if (customElements.get('ub-g')) return;

  const REPO = 'mastercoder5/all-html-cdn';
  const BRANCH = 'master';
  // jsDelivr is fast and sends proper headers, but refuses GitHub files > 20 MB.
  const JSDELIVR = `https://cdn.jsdelivr.net/gh/${REPO}@${BRANCH}/offline/`;
  const RAW = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/offline/`;

  // key -> "file"  or  ["file", 1] when the file is too big for jsDelivr
  /*GAMES-START*/
  const GAMES = {"10minutestilldawn":["10-minutes-till-dawn.html",1],"112":["1.12.html",1],"112wasm":["1.12_WASM.html",1],"12minibattles":"12-mini-battles.html","15":"1.5.html","18":"1.8.html","18wasm":"1.8_WASM.html","1on1soccer":"1-on-1-soccer.html","1on1tennis":"1-on-1-tennis.html","1v1lol":["1v1.lol.html",1],"2048":"2048.html","2048cupcakes":"2048-cupcakes.html","3dflightsimulator":["3D-flight-simulator.html",1],"3dfreekick":"3d-free-kick.html","8ballclassic":"8-ball-classic.html","9007199254740992":"9007199254740992.html","agariolite":"agar-io-lite.html","ageofwar":"age-of-war.html","ageofwar2":["age-of-war-2.html",1],"agesofconflict":"ages-of-conflict.html","alpha126":"Alpha_1.2.6.html","amongus":"among-us.html","angrybirds":"angry-birds.html","angrybirdsshowdown":["angry-birds-showdown.html",1],"angrybirdsspace":["angry-birds-space.html",1],"awesometanks":"awesome-tanks.html","awesometanks2":"awesome-tanks-2.html","backrooms":["backrooms.html",1],"baconmaydie":"bacon-may-die.html","badicecream":"bad-ice-cream.html","badicecream2":"bad-ice-cream-2.html","badicecream3":"bad-ice-cream-3.html","badparenting":["bad-parenting.html",1],"badpiggies":"bad-piggies.html","badtimesimulator":"bad-time-simulator.html","baldisbasics":["baldis-basics.html",1],"bankrobbery2":["bank-robbery-2.html",1],"bankrobbery3":["bank-robbery-3.html",1],"baseballbros":["baseball-bros.html",1],"basketballlegends":"basketball-legends.html","basketballstars":"basketball-stars.html","basketbros":"basket-bros.html","basketrandom":"basket-random.html","beta13":"Beta_1.3.html","bigicetowertinysquare":"big-ice-tower-tiny-square.html","bigneontowertinysquare":"big-neon-tower-tiny-square.html","bigtowertinysquare":"big-tower-tiny-square.html","bigtowertinysquare2":"big-tower-tiny-square-2.html","bitlife":["bitlife.html",1],"bitplanes":"bit-planes.htm","blockysnakes":"blocky-snakes.html","bloonstd":"bloons-TD.html","bloonstd2":"bloons-TD-2.html","bloonstd3":"bloons-TD-3.html","bloonstd4":"bloons-TD-4.html","bloonstd5":["bloons-TD-5.html",1],"bloxorz":"bloxorz.html","blumgiracers":"blumgi-racers.html","blumgirocket":"blumgi-rocket.html","bobtherobber":"bob-the-robber.html","bobtherobber2":"bob-the-robber-2.html","bobtherobber5":"bob-the-robber-5.html","bouncymotors":["bouncy-motors.html",1],"bowmasters":["bow-masters.html",1],"boxelrebound":"boxel-rebound.html","boxingrandom":"boxing-random.htm","breakingthebank":"breaking-the-bank.html","bubbleshooter":"bubble-shooter.html","burritobisonlaunchalibre":["burrito-bison-launcha-libre.html",1],"candycrush":"candy-crush.html","capybaraclicker":"capybara-clicker.html","cardrawing":"car-drawing.html","carkingarena":"car-king-arena.html","chaosfaction2":["chaos-faction-2.html",1],"chess":"chess.html","choppyorc":"choppy-orc.html","circloo":"circloO.html","circloo2":"circloO-2.html","clashofvikings":"clash-of-vikings.html","cleanupio":"cleanup-io.html","clusterrush":"cluster-rush.html","cookieclicker":"cookie-clicker.htm","coreball":"coreball.html","crazycars":"crazy-cars.html","crazycattle3d":["crazy-cattle-3D.html",1],"crazycrashlanding":["crazy-crash-landing.html",1],"crazymotorcycle":"crazy-motorcycle.html","crossyroad":"crossy-road.htm","cuttherope":["cut-the-rope.html",1],"cuttherope2":["cut-the-rope-2.html",1],"cuttheropeholidaygift":"cut-the-rope-holiday-gift.html","cuttheropetimetravel":["cut-the-rope-time-travel.html",1],"dadish":"dadish.html","dadish2":"dadish-2.html","dadish3":"dadish-3.html","deadlydescent":["deadly-descent.html",1],"deathchase":["death-chase.html",1],"deathrun3d":"death-run-3D.html","demolitionderbycrashracing":["demolition-derby-crash-racing.html",1],"doodlejump":"doodle-jump.html","drawclimber":"draw-climber.html","dreadheadparkour":"dreadhead-parkour.htm","driftboss":"drift-boss.htm","drifthunterspro":["drift-hunters-pro.html",1],"drivemad":"drive-mad.htm","ducklife":"duck-life.html","ducklife2":"duck-life-2.html","ducklife3":"duck-life-3.html","ducklife4":"duck-life-4.html","ducklife5":"duck-life-5.html","ducklingsio":"ducklings-io.html","eagleride":"eagle-ride.html","earntodie":"earn-to-die.html","earntodie2":"earn-to-die-2.html","eggycar":"eggy-car.html","elasticface":"elastic-face.htm","escaperoad":["escape-road.html",1],"escaperoad2":["escape-road-2.html",1],"escaperoad3":["escape-road-3.html",1],"escapingtheprison":"escaping-the-prison.html","eugeneslife":["eugenes-life.html",1],"evilglitch":"evil-glitch.html","fancypantsadventure":"fancy-pants-adventure.html","fancypantsadventure2":["fancy-pants-adventure-2.html",1],"fireblob":"fireblob.html","fireboyandwatergirl":"fireboy-and-watergirl.html","fireboyandwatergirl2":"fireboy-and-watergirl-2.html","fireboyandwatergirl3":"fireboy-and-watergirl-3.html","fireboyandwatergirl4":"fireboy-and-watergirl-4.html","flappybird":"flappy-bird.html","fleeingthecomplex":["fleeing-the-complex.html",1],"floodrunner2":"flood-runner-2.html","floodrunner3":"flood-runner-3.html","floodrunner4":"flood-runner-4.html","fnaf":"fnaf.html","fnaf2":["fnaf-2.html",1],"fnaf3":["fnaf-3.html",1],"fnaf4":["fnaf-4.html",1],"fnafsisterlocation":["fnaf-sister-location.html",1],"footballbros":"football-bros.html","footballlegends":"football-legends.html","freerider3":"free-rider-3.html","fridaynightfunkin":["friday-night-funkin.html",1],"fruitninja":"fruit-ninja.html","funnybattle":"funny-battle.html","funnybattle2":"funny-battle-2.html","funnymadracing":["funny-mad-racing.html",1],"funnyshooter2":["funny-shooter-2.html",1],"geometrydash":"geometry-dash.html","geometrydashlite":["geometry-dash-lite.html",1],"geometryvibes":["geometry-vibes.html",1],"getawayshootout":"getaway-shootout.html","getontop":"get-on-top.html","gladihoppers":["gladi-hoppers.html",1],"googlebaseball":"google-baseball.html","googledino":"google-dino.html","granny":["granny.html",1],"granny2":["granny-2.html",1],"guesstheiranswer":"guess-their-answer.html","hanger2":"hanger-2.html","happywheels":"happy-wheels.html","helixjump":"helix-jump.html","highwaytraffic":["highway-traffic.html",1],"hillclimbracinglite":"hill-climb-racing-lite.html","holeio":["hole-io.html",1],"houseofhazards":"house-of-hazards.html","hoverracerdrive":["hover-racer-drive.html",1],"icedodo":"ice-dodo.html","idlebreakout":"idle-breakout.html","idledice":"idle-dice.html","indev":"Indev.html","infiltratingtheairship":["infiltrating-the-airship.html",1],"ironsnout":"iron-snout.html","jacksmith":"jacksmith.html","jetpackjoyride":["jetpack-joyride.html",1],"johnnytrigger":"johnny-trigger.html","jumpingshell":"jumping-shell.html","karatebros":"karate-bros.html","kartbros":["kart-bros.html",1],"kittytoy":"kittytoy.html","learntofly":"learn-to-fly.html","learntofly2":"learn-to-fly-2.html","learntofly3":["learn-to-fly-3.html",1],"learntoflyidle":"learn-to-fly-idle.html","leveldevil":"level-devil.html","littlealchemy2":["little-alchemy-2.html",1],"madalinstuntcars2":["madalin-stunt-cars-2.html",1],"madnessprojectnexus":["madness-project-nexus.html",1],"melonplayground":["melon-playground.html",1],"mergeroundracers":"merge-round-racers.html","minesweeper":"minesweeper.html","monkeymart":"monkey-mart.htm","monstertracks":"monster-tracks.html","motherload":"motherload.html","motox3m":"moto-x3m.htm","motox3m2":"moto-x3m-2.html","motox3m3":"moto-x3m-3.html","motox3mpoolparty":"moto-x3m-pool-party.html","motox3mspookyland":"moto-x3m-spooky-land.html","motox3mwinter":"moto-x3m-winter.html","murder":"murder.html","noobminer":"noob-miner.html","openttd":["openTTD.html",1],"oppositeday":"opposite-day.html","ovo":"ovo.html","ovo2":"ovo-2.html","ovo3dimensions":["ovo-3-dimensions.html",1],"pacman":"pac-man.html","papasbakeria":["papas-bakeria.html",1],"papasburgeria":"papas-burgeria.html","papascheeseria":["papas-cheeseria.html",1],"papascupcakeria":"papas-cupcakeria.html","papasdonuteria":["papas-donuteria.html",1],"papasfreezeria":"papas-freezeria.html","papashotdoggeria":"papas-hot-doggeria.html","papaspancakeria":"papas-pancakeria.html","papaspastaria":["papas-pastaria.html",1],"papaspizzeria":"papas-pizzeria.html","papasscooperia":["papas-scooperia.html",1],"papassushiria":["papas-sushiria.html",1],"papastacomia":"papas-taco-mia.html","papaswingeria":"papas-wingeria.html","paperio2":"paper-io-2.htm","parkingfury":"parking-fury.html","parkingfury2":"parking-fury-2.html","parkingfury3":"parking-fury-3.html","picosschool":"picos-school.html","pingpongchaos":"ping-pong-chaos.html","pixelspeedrun":"pixel-speedrun.html","plantsvszombies":["plants-vs-zombies.html",1],"plonky":"plonky.html","polytrack":"polytrack.html","poorbunny":"poor-bunny.html","pou":"pou.html","ragdollarchers":"ragdoll-archers.htm","ragdollhit":"ragdoll-hit.html","ragdollsoccer":["ragdoll-soccer.html",1],"redball4vol1":"red-ball-4-vol-1.html","redball4vol2":"red-ball-4-vol-2.html","redball4vol3":"red-ball-4-vol-3.html","retrobowl":"retro-bowl.html","retrobowlcollege":"retro-bowl-college.html","retrohighway":"retro-highway.html","retropingpong":"retro-ping-pong.html","riddleschool":"riddle-school.html","riddleschool2":"riddle-school-2.html","riddleschool3":"riddle-school-3.html","riddleschool4":"riddle-school-4.html","riddleschool5":["riddle-school-5.html",1],"riddletransfer":["riddle-transfer.html",1],"riddletransfer2":["riddle-transfer-2.html",1],"rocketsoccerderby":["rocket-soccer-derby.html",1],"rooftoprun":["rooftop-run.html",1],"rooftopsnipers":"rooftop-snipers.htm","rooftopsnipers2":"rooftop-snipers-2.html","run":"run.html","run2":"run-2.html","run3":["run-3.html",1],"sandboxcity":["sandbox-city.html",1],"sandgame":"sand-game.html","shortlife":["short-life.html",1],"sixcatsunder":"six-cats-under.html","slope":["slope.html",1],"slope2player":"slope-2-player.html","slope3":["slope-3.html",1],"slowroads":"slow-roads.html","sm63":["sm-63.html",1],"sm64":"sm-64.html","snailbob":"snail-bob.html","snailbob2":"snail-bob-2.html","snailbob3":"snail-bob-3.html","snailbob4":"snail-bob-4.html","snailbob5":"snail-bob-5.html","snailbob6":"snail-bob-6.html","snailbob7":"snail-bob-7.html","snailbob8":["snail-bob-8.html",1],"snowballio":"snowball-io.html","snowrider":"snow-rider.htm","snowroad":["snow-road.htm",1],"soccerbros":"soccer-bros.html","soccerrandom":"soccer-random.htm","spacebarclicker":"spacebar-clicker.html","spaceiskey":"space-is-key.html","spaceiskey2":"space-is-key-2.html","spacewaves":"space-waves.html","speedstars":"speed-stars.html","sprunki":"sprunki.html","stack":"stack.html","stacktris":"stacktris.html","stateio":"state-io.html","stealingthediamond":["stealing-the-diamond.html",1],"stickarchersbattle":"stick-archers-battle.html","stickfighter":"stick-fighter.html","stickmanhook":"stickman-hook.html","stickmerge":"stick-merge.html","subwaysurfersbeijing":["subway-surfers-beijing.html",1],"subwaysurfershavana":["subway-surfers-havana.html",1],"subwaysurferssanfrancisco":["subway-surfers-san-francisco.html",1],"superbikethechampion":["super-bike-the-champion.html",1],"superhot":["superhot.html",1],"superliquidsoccer":"super-liquid-soccer.html","superstarcar":["super-star-car.html",1],"tabletennisworldtour":"table-tennis-world-tour.html","tag":"tag.html","tanukisunset":["tanuki-sunset.html",1],"taproad":["tap-road.html",1],"templeofboom":"temple-of-boom.html","templerun2":"temple-run-2.htm","territorialio":"territorial-io.html","tetrominoes":"tetrominoes.html","theimpossiblequiz":"the-impossible-quiz.html","theimpossiblequiz2":"the-impossible-quiz-2.html","thereisnog":"there-is-no-g.html","theyarecoming":["they-are-coming.html",1],"thisistheonlylevel":"this-is-the-only-level.html","thisistheonlyleveltoo":"this-is-the-only-level-too.html","timeshooter2":"time-shooter-2.html","timeshooter3":"time-shooter-3.htm","tinyfishing":"tiny-fishing.html","tombofthemask":["tomb-of-the-mask.htm",1],"trapthecat":"trap-the-cat.html","triviacrack":"trivia-crack.html","tubejumpers":"tube-jumpers.html","tunnelrush":"tunnel-rush.html","unicyclehero":"unicycle-hero.html","vex4":"vex-4.html","vex5":"vex-5.html","vex6":"vex-6.htm","vex7":"vex-7.htm","vex8":"vex-8.htm","vexx3m":"vex-x3m.html","vexx3m2":"vex-x3m-2.html","volleyrandom":"volley-random.html","wartheknights":["war-the-knights.html",1],"webecomewhatwebehold":"we-become-what-we-behold.html","wheeliebike":"wheelie-bike.html","wheely":"wheely.html","wheely2":"wheely-2.html","wheely3":"wheely-3.html","wheely4":["wheely-4.html",1],"wheely5":["wheely-5.html",1],"wheely6":["wheely-6.html",1],"wheely7":["wheely-7.html",1],"wheely8":"wheely-8.html","wordleunlimited":"wordle-unlimited.html","worldshardestgame":"worlds-hardest-game.html","worldshardestgame2":"worlds-hardest-game-2.html","worldshardestgame3":"worlds-hardest-game-3.html","wrestlebros":"wrestle-bros.html","yohohoio":"yohoho-io.html","zombierush":"zombie-rush.html","zrist":"zrist.html"};
  /*GAMES-END*/

  const norm = (s) => String(s || '').toLowerCase().replace(/\.html?$/, '').replace(/[^a-z0-9]/g, '');

  function resolve(name) {
    const key = norm(name);
    if (!key) return null;
    if (GAMES[key]) return GAMES[key];
    // Unique prefix / substring match as a convenience ("cookie" -> cookieclicker).
    const keys = Object.keys(GAMES);
    const hits = keys.filter((k) => k.startsWith(key));
    if (hits.length === 1) return GAMES[hits[0]];
    const loose = keys.filter((k) => k.includes(key));
    if (loose.length === 1) return GAMES[loose[0]];
    return null;
  }

  async function fetchHtml(urls, cache) {
    let lastErr;
    for (const url of urls) {
      try {
        const r = await fetch(url, { mode: 'cors', credentials: 'omit', cache: cache || 'default' });
        if (!r.ok) throw new Error(`HTTP ${r.status} for ${url}`);
        // Read as text and feed it to the iframe via srcdoc. (A blob: URL would work too,
        // but relative URLs inside the game can't resolve against a blob: base and throw.)
        return await r.text();
      } catch (e) {
        lastErr = e;
      }
    }
    throw lastErr || new Error('Failed to load game');
  }

  const CSS = `
    :host{display:block;position:relative;width:100%;height:600px;background:#000;overflow:hidden}
    :host([hidden]){display:none}
    iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#000}
    .msg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
         padding:16px;text-align:center;color:#ddd;font:14px/1.4 system-ui,sans-serif}
    .msg[hidden]{display:none}
    .err{color:#ff8a8a}
  `;

  class UbG extends HTMLElement {
    static get observedAttributes() { return ['game', 'src', 'base']; }

    constructor() {
      super();
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><iframe allowfullscreen
        allow="fullscreen; autoplay; gamepad; clipboard-write; accelerometer; gyroscope; pointer-lock; web-share"></iframe>
        <div class="msg" hidden></div>`;
      this._frame = root.querySelector('iframe');
      this._msg = root.querySelector('.msg');
      this._token = 0;
    }

    connectedCallback() {
      this._connected = true;
      if (this.hasAttribute('lazy') && 'IntersectionObserver' in window && !this._seen) {
        this._io = new IntersectionObserver((es) => {
          if (es.some((e) => e.isIntersecting)) { this._seen = true; this._io.disconnect(); this.load(); }
        });
        this._io.observe(this);
      } else {
        this.load();
      }
    }

    disconnectedCallback() {
      this._connected = false;
      if (this._io) this._io.disconnect();
      this._token++;
      this._frame.removeAttribute('srcdoc'); // stop the game when removed from the page
    }

    attributeChangedCallback(_n, oldV, newV) {
      if (oldV !== newV && this._connected && (this._seen || !this.hasAttribute('lazy'))) this.load();
    }

    _show(text, isErr) {
      this._msg.textContent = text || '';
      this._msg.classList.toggle('err', !!isErr);
      this._msg.hidden = !text;
    }

    // Fetch the game file again, ignoring the browser cache (use after editing a file).
    reload() { return this.load({ fresh: true }); }

    async load(opts) {
      const fresh = !!(opts && opts.fresh) || this.hasAttribute('nocache');
      const token = ++this._token;
      const game = this.getAttribute('game');
      const src = this.getAttribute('src');
      const base = this.getAttribute('base');

      let urls;
      if (src) {
        urls = [src];
      } else {
        if (!game) return this._show('<ub-g>: missing game="" attribute', true);
        const entry = resolve(game);
        const file = Array.isArray(entry) ? entry[0] : entry;
        if (!file) return this._show(`<ub-g>: unknown game "${game}"`, true);
        const big = Array.isArray(entry);
        if (base) urls = [base.replace(/\/?$/, '/') + file];
        else urls = big ? [RAW + file] : [JSDELIVR + file, RAW + file];
      }

      this._show('Loading' + (game ? ' ' + game : '') + '…');
      try {
        const html = await fetchHtml(urls, fresh ? 'reload' : 'default');
        if (token !== this._token) return; // superseded or removed
        this._frame.removeAttribute('srcdoc'); // forces a real reload even if the text is identical
        this._frame.srcdoc = html;
        this._show('');
        this.dispatchEvent(new CustomEvent('ub-load', { detail: { game, urls } }));
      } catch (e) {
        if (token !== this._token) return;
        this._show(`<ub-g>: could not load "${game || src}" (${e.message})`, true);
        this.dispatchEvent(new CustomEvent('ub-error', { detail: { game, error: e } }));
      }
    }
  }

  customElements.define('ub-g', UbG);
  window.UBG = { games: () => Object.keys(GAMES), resolve };
})();
