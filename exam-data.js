// Exam Essay Bank (featuring the exact Ch6 40% Logical Agent question) & 36 Bilingual MCQs

window.ESSAY_QUESTIONS = [
  {
    id: "essay-ch6-main",
    featured: true,
    chapter: "Ch6",
    weight: "Total 40% • 15 Minutes",
    title: {
      en: "1. Logical Agent: Propositional Logic vs. First-Order Logic (EXACT EXAM STYLE)",
      zh: "1. 邏輯代理：命題邏輯 vs 一階邏輯（★ 必背 40% 大題滿分攻略！）"
    },
    prompt: {
      en: "<strong>1. Logical Agent: (Total 40%) Time to use: 15 minutes.</strong><br>a. Explain the differences between Propositional Logic and First-Order Logic. (20%)<br>b. Why is First-Order Logic more suitable for building intelligent logical agents? (20%)",
      zh: "<strong>1. 邏輯代理：（總分 40%）建議時間：15 分鐘</strong><br>a. 解釋命題邏輯（Propositional Logic）與一階邏輯（First-Order Logic）的分別。（20%）<br>b. 為甚麼一階邏輯更適合用來建立智能邏輯代理（Intelligent Logical Agents）？（20%）"
    },
    markingChecklist: [
      { en: "Part (a) Basic unit: PL uses Boolean propositions (True/False only) vs. FOL uses Objects, Predicates/Relations, Functions, Variables", zh: "(a) 基本單位：PL 只得 True/False 命題 vs FOL 有物件、謂詞/關係、函數、變數" },
      { en: "Part (a) Quantifiers: PL has none vs. FOL has ∀ (Universal) & ∃ (Existential)", zh: "(a) 量詞：PL 冇量詞 vs FOL 有 ∀（所有）同 ∃（存在）" },
      { en: "Part (a) Models & Domain: PL model = truth table (2^n rows) vs. FOL model = Domain of objects + relations + functions", zh: "(a) 模型與值域：PL 模型＝真值表（2^n 行）vs FOL 模型＝物件值域＋關係＋函數" },
      { en: "Part (a) Concrete Example: e.g., B1,1 ⇔ (P1,2 ∨ P2,1) vs. ∀x King(x) ⇒ Person(x) or Brother(x, y)", zh: "(a) 舉例說明：寫出 PL 同 FOL 嘅公式對比（例如 Wumpus 或 King/Brother）" },
      { en: "Part (b) Expressiveness & Scalability: PL needs 1000+ rules for 4×4 Wumpus (explodes on 100×100); FOL uses 1 compact general rule", zh: "(b) 表達能力與擴展性：PL 喺 4×4 已經要上千條規則（100×100 爆機），FOL 一條通用規則搞掂" },
      { en: "Part (b) Reasoning over Groups & Dynamic Worlds: Handles objects, relations, time steps At(agent, s, t), and translates directly to Prolog", zh: "(b) 處理群組物件＋易於實作：可統一處理同類物件、追蹤時間位置，並可直接轉成 Prolog 程式" }
    ],
    modelAnswer: {
      en: `<h4>Part (a): Differences between Propositional Logic (PL) and First-Order Logic (FOL) (20%)</h4>
<p>Both Propositional Logic (PL) and First-Order Logic (FOL) are formal knowledge representation languages used in Knowledge-Based (KB) Agents, but they differ fundamentally in structure, semantics, and expressive power:</p>
<ol>
  <li><strong>Basic Building Blocks (Facts vs. Objects &amp; Relations):</strong>
    <ul>
      <li><strong>PL</strong> treats the world strictly as atomic facts (Boolean variables) that can only be <code>True</code> or <code>False</code> (e.g., <code>P</code>, <code>Q</code>, <code>B<sub>1,1</sub></code>), combined with logical connectives (<code>¬, ∧, ∨, ⇒, ⇔</code>).</li>
      <li><strong>FOL (Predicate Logic)</strong> models the world as <strong>objects</strong> (constants like <code>John</code>, variables like <code>x</code>), <strong>relations/predicates</strong> describing properties or links between objects (e.g., <code>Brother(x, y)</code>, <code>King(x)</code>), and <strong>functions</strong> mapping objects to unique objects (e.g., <code>LeftLeg(x)</code>, <code>Home(wumpus)</code>).</li>
    </ul>
  </li>
  <li><strong>Quantifiers &amp; Generalization:</strong>
    <ul>
      <li><strong>PL</strong> has <em>no quantifiers</em> and cannot make general statements about groups of objects—every individual fact must be written out separately.</li>
      <li><strong>FOL</strong> introduces <strong>Universal Quantifiers (<code>∀</code>, "for all")</strong> and <strong>Existential Quantifiers (<code>∃</code>, "there exists")</strong>, allowing concise rules over an entire collection of objects (e.g., <code>∀x King(x) ⇒ Person(x)</code> and <code>∃x Crown(x) ∧ OnHead(x, John)</code>).</li>
    </ul>
  </li>
  <li><strong>Models &amp; Semantics:</strong>
    <ul>
      <li>In <strong>PL</strong>, a model is simply an assignment of <code>True</code> or <code>False</code> to each propositional symbol (represented by a truth table with <code>2<sup>n</sup></code> rows).</li>
      <li>In <strong>FOL</strong>, a model contains a <strong>Domain</strong> (the set of possible objects in the KB) together with interpretations of relations and functions over those domain elements.</li>
    </ul>
  </li>
  <li><strong>Expressiveness &amp; Rule Size:</strong>
    <ul>
      <li><strong>PL</strong> has low expressiveness and causes rule explosion in larger domains (e.g., specifying breeze/pit rules separately for every single square: <code>B<sub>1,1</sub> ⇔ P<sub>1,2</sub> ∨ P<sub>2,1</sub></code>, <code>B<sub>2,1</sub> ⇔ ...</code>).</li>
      <li><strong>FOL</strong> has much higher expressiveness, representing the same rule in a single compact sentence using variables and predicates.</li>
    </ul>
  </li>
</ol>

<h4>Part (b): Why First-Order Logic is More Suitable for Building Intelligent Logical Agents (20%)</h4>
<ol>
  <li><strong>High Expressiveness &amp; Ability to Handle Groups of Similar Objects:</strong> Real-world environments contain many similar objects (squares, rooms, people, vehicles). PL lacks the power to generalize, forcing designers to manually list every single object and proposition. FOL uses predicates, variables, and quantifiers (<code>∀, ∃</code>) to express general domain rules once and apply them to all objects.</li>
  <li><strong>Compactness &amp; Scalability (Avoids Rule Explosion):</strong> In the 4×4 Wumpus World, PL already requires over 120–1,000+ rules (separate propositions for pits, breezes, stenches, locations, and 4 orientations per square). Scaling to a 10×10 or 100×100 grid makes PL completely infeasible and destroys reasoning efficiency. With FOL, a single general rule like <code>∀s, t At(agent, s, t) ∧ Breeze(t) ⇒ Breezy(s)</code> and <code>∀x,y,a,b Adjacent([x,y],[a,b]) ⇔ ...</code> works for any grid size!</li>
  <li><strong>Avoids Exponential Truth-Table Blowup:</strong> Propositional truth-table inference takes <code>O(2<sup>n</sup>)</code> time and memory, which is prohibited when a KB has thousands of symbols. FOL enables compact knowledge bases and structured inference.</li>
  <li><strong>Direct Practical Implementation (Prolog &amp; Programming):</strong> Almost any human knowledge or programmable concept can be expressed in FOL and <strong>directly translated into Prolog programs</strong> (using facts, rules, and inference engines for <code>TELL</code>/<code>ASK</code>).</li>
  <li><strong>Effective Reasoning in Partially Observable Worlds:</strong> By combining past perceptions (e.g., <code>At(agent, s, t)</code>) with general relational rules, an FOL agent can deduce unobserved facts (like exact Pit or Wumpus locations) and make rational, proven-safe decisions. <em>(Bonus note: While FOL is far superior to PL, it still lacks built-in support for categories, time/temporal logic, and events.)</em></li>
</ol>`,
      zh: `<h4>(a) 命題邏輯（PL）與一階邏輯（FOL）的分別（20%）— 15分鐘考試寫作結構</h4>
<p><em>（考試時建議分 4 點用英文寫，每點對比 PL 同 FOL，再加一個例子！）</em></p>
<ol>
  <li><strong>基本組成單位（事實 vs 物件與關係）：</strong>
    <ul>
      <li><strong>PL</strong> 只將世界當成布爾變數（Boolean variables），每個命題只可以係 <code>True</code> 或 <code>False</code>（如 <code>P, Q, B<sub>1,1</sub></code>），再用連接詞 <code>¬, ∧, ∨, ⇒, ⇔</code> 駁埋。</li>
      <li><strong>FOL（謂詞邏輯）</strong> 引入咗 <strong>物件（Objects）</strong>（常數如 <code>John</code>、變數如 <code>x</code>）、<strong>關係/謂詞（Predicates）</strong>（如 <code>Brother(x, y)</code>、<code>King(x)</code>）同 <strong>函數（Functions）</strong>（如 <code>LeftLeg(x)</code>、<code>Home(wumpus)</code>）。</li>
    </ul>
  </li>
  <li><strong>量詞與概括能力（Quantifiers）：</strong>
    <ul>
      <li><strong>PL</strong> <em>冇量詞</em>，無法用一條規則概括一組同類物件，每個事實都要逐條手寫。</li>
      <li><strong>FOL</strong> 有<strong>全稱量詞（<code>∀</code> 所有）</strong>同<strong>存在量詞（<code>∃</code> 存在）</strong>，一句就可以表達整個群體嘅規律（例：<code>∀x King(x) ⇒ Person(x)</code>）。</li>
    </ul>
  </li>
  <li><strong>模型與值域（Models &amp; Domain）：</strong>
    <ul>
      <li><strong>PL</strong> 嘅模型只係所有符號嘅真假值組合（即係 <code>2<sup>n</sup></code> 行嘅真值表）。</li>
      <li><strong>FOL</strong> 嘅模型唔止有真假值，仲有一個 <strong>值域（Domain）</strong>（知識庫入面所有物件嘅集合）連同物件間嘅關係同函數。</li>
    </ul>
  </li>
  <li><strong>表達能力與規則數量（Expressiveness）：</strong>
    <ul>
      <li><strong>PL</strong> 表達能力弱，地圖一大就規則爆炸；<strong>FOL</strong> 表達能力極強，規則簡潔好多。</li>
    </ul>
  </li>
</ol>

<h4>(b) 點解一階邏輯（FOL）更適合建立智能邏輯代理？（20%）</h4>
<ol>
  <li><strong>強大表達能力，可處理大量同類物件：</strong>現實世界充滿相似物件（格仔、人物、車輛）。PL 唔識歸納，要逐件物件寫規則；FOL 用謂詞、變數同量詞，寫一次規則就適用晒全組物件。</li>
  <li><strong>極高可擴展性，避免規則爆炸（必舉 Wumpus World 例子！）：</strong>就算係細細個 4×4 Wumpus World，PL 都已經要寫 120 至 1,000+ 條規則（每格要寫 Pit、Breeze、Stench、位置同 4 個方向），去到 10×10 或 100×100 就完全失控。相反，FOL 只需一條通用規則如 <code>∀s, t At(agent, s, t) ∧ Breeze(t) ⇒ Breezy(s)</code>，幾大個地圖都搞得掂！</li>
  <li><strong>避開真值表指數爆炸：</strong>PL 嘅真值表推理係 <code>O(2<sup>n</sup>)</code> 時間同空間，知識庫一大就爆記憶體；FOL 令知識庫保持精簡高效。</li>
  <li><strong>容易落地寫程式（直接對應 Prolog）：</strong>幾乎任何人類知識同可編程概念都可以用 FOL 表達，而且可以<strong>直接翻譯成 Prolog 程式</strong>去實現 <code>TELL</code> / <code>ASK</code> 推理引擎。</li>
  <li><strong>適合部分可觀察環境推理：</strong>用 <code>At(agent, s, t)</code> 記住歷史位置同感知，配搭通用規則就能推導睇唔到嘅危險（如深坑同怪獸位置），做出安全理性決策。<em>（加分尾句：可順便提一提 FOL 仍有少少局限，例如無內置分類、時間與事件機制。）</em></li>
</ol>`
    }
  },
  {
    id: "essay-ch1-2",
    featured: false,
    chapter: "Ch1–2",
    weight: "High Probability (20–30%)",
    title: {
      en: "2. Rational Agents, PEAS, Environment Properties & 5 Agent Types",
      zh: "2. 理性代理、PEAS、環境六大特性與五種代理架構比較"
    },
    prompt: {
      en: "a. Define a Rational Agent and list the 4 factors that rationality depends on.<br>b. Compare Simple Reflex, Model-based Reflex, Goal-based, Utility-based, and Learning Agents. Why are Goals alone sometimes insufficient?",
      zh: "a. 定義何謂理性代理（Rational Agent），並列出決定理性的 4 個因素。<br>b. 比較五種代理程式架構，並解釋為甚麼單靠「目標（Goal）」有時並不足夠？"
    },
    markingChecklist: [
      { en: "Definition: Perceives via sensors, acts via actuators to maximize expected performance measure P", zh: "定義：透過感應器感知、執行器行動，以最大化效能評估 P" },
      { en: "4 Factors: Performance measure, Prior knowledge, Available actions, Percept sequence", zh: "4 個因素：效能評估、先驗知識、可行行動、感知序列" },
      { en: "Compare all 5 agent types clearly (mention Fully vs Partially observable)", zh: "清楚區分 5 種 Agent（特別係完全 vs 部分可觀察）" },
      { en: "Why goals insufficient: Conflicting goals (trade-offs like Canteen vs Hotel) & uncertainty → need Utility function", zh: "點解目標唔夠：目標衝突（權衡取捨）＋不確定性 → 需要效用函數 Utility" }
    ],
    modelAnswer: {
      en: `<h4>Part (a): Rational Agent &amp; 4 Factors</h4>
<p>A <strong>Rational Agent</strong> perceives its environment through sensors and performs actions through actuators that are expected to maximize its <strong>performance measure P</strong> given its evidence and knowledge.</p>
<p>Rationality depends on <strong>4 items</strong>: (1) The <strong>performance measure P</strong> defining success, (2) The agent's <strong>prior knowledge</strong> of the environment, (3) The <strong>actions</strong> the agent can perform, and (4) The agent's <strong>percept sequence</strong> up to now (memory).</p>
<h4>Part (b): 5 Agent Types &amp; Why Goals Are Insufficient</h4>
<ul>
  <li><strong>Simple Reflex:</strong> Condition-action rules (if-then); works <em>only</em> in fully observable environments.</li>
  <li><strong>Model-based Reflex:</strong> Keeps an <em>internal state</em> (memory) using models of how the world evolves and how actions affect it; handles <em>partially observable</em> worlds.</li>
  <li><strong>Goal-based:</strong> Plans future action sequences toward a goal; flexible but less efficient.</li>
  <li><strong>Utility-based:</strong> Maps each state to a real number (degree of happiness/success).</li>
  <li><strong>Learning Agent:</strong> Uses a Critic and environment feedback to improve performance over time.</li>
</ul>
<p><strong>Why Goals alone are insufficient:</strong> Multiple paths may achieve the same goal, but some are much better than others. When there are <strong>conflicting goals</strong> (e.g., cheap canteen meal vs. delicious expensive hotel meal) or <strong>uncertain outcomes</strong>, a <strong>Utility function</strong> is needed to specify the right trade-off and choose the happiest/highest-quality outcome.</p>`,
      zh: `<h4>(a) 理性代理與 4 大因素</h4>
<p><strong>理性代理（Rational Agent）</strong>透過感應器感知環境、透過執行器行動，目標係根據已知資訊最大化<strong>效能評估函數 P</strong>。理性取決於 4 個因素：(1) 效能評估 P、(2) 先驗知識、(3) 可執行嘅行動、(4) 至今嘅感知序列（記憶）。</p>
<h4>(b) 五種代理比較 &amp; 點解單靠目標唔夠？</h4>
<ul>
  <li><strong>簡單反射：</strong>if-then 規則，只適用於<em>完全可觀察</em>環境。</li>
  <li><strong>基於模型反射：</strong>維持<em>內部狀態（記憶）</em>，知道世界點變＋動作點影響世界，可處理<em>部分可觀察</em>環境。</li>
  <li><strong>基於目標：</strong>向目標規劃行動序列，靈活但效率較低。</li>
  <li><strong>基於效用：</strong>將狀態映射做實數分數（滿意度）。</li>
  <li><strong>學習型代理：</strong>透過 Critic 收集回饋，用機器學習越做越好。</li>
</ul>
<p><strong>點解單靠目標唔夠：</strong>達標唔代表高質素！當出現<strong>目標衝突</strong>（例：飯堂平但難食 vs 酒店貴但好食）或者<strong>結果唔確定</strong>時，必須用<strong>效用函數（Utility）</strong>做權衡取捨（Trade-off），揀最滿意嘅方案。</p>`
    }
  },
  {
    id: "essay-ch3",
    featured: false,
    chapter: "Ch3",
    weight: "High Probability (20–30%)",
    title: {
      en: "3. Uninformed Search: BFS vs. DFS vs. UCS vs. IDS & Avoiding Repeated States",
      zh: "3. 盲目搜尋比較（BFS / DFS / UCS / IDS）與避免重複狀態"
    },
    prompt: {
      en: "a. Compare BFS, UCS, DFS, and IDS in terms of Completeness, Optimality, Time, and Space complexity.<br>b. Why is IDS often preferred over BFS and DFS for large search spaces with unknown depth?",
      zh: "a. 從完備性、最優性、時間與空間複雜度比較 BFS、UCS、DFS 及 IDS。<br>b. 在搜尋空間龐大且解的深度未知時，為甚麼通常優先選擇 IDS 而非 BFS 或 DFS？"
    },
    markingChecklist: [
      { en: "BFS: Complete, Optimal (equal costs), Time & Space O(b^(d+1)) — memory bottleneck", zh: "BFS：完備、等成本最優，時間同空間 O(b^(d+1)) — 爆記憶體" },
      { en: "DFS: Incomplete (loops), Not optimal, Time O(b^m), Space O(bm) — linear memory", zh: "DFS：唔完備（死循環）、唔最優，時間 O(b^m)，空間 O(bm) 線性" },
      { en: "UCS: Complete (step ≥ ε > 0), Optimal (non-negative costs), expands lowest g(n)", zh: "UCS：完備、最優（不可有負成本），每次擴展最細 g(n)" },
      { en: "IDS: Complete, Optimal (step=1), Time O(b^d), Space O(bd) — combines BFS completeness + DFS low memory", zh: "IDS：完備、最優（步長=1），時間 O(b^d)，空間 O(bd) — 集 BFS 同 DFS 優點於一身" }
    ],
    modelAnswer: {
      en: `<h4>Part (a): Comparison</h4>
<ul>
  <li><strong>BFS (FIFO):</strong> Complete (finite <code>b</code>), Optimal (if step costs identical), Time <code>O(b<sup>d+1</sup>)</code>, Space <code>O(b<sup>d+1</sup>)</code>. Major weakness: exponential memory.</li>
  <li><strong>UCS (Priority Queue on g(n)):</strong> Complete (if step costs ≥ ε &gt; 0), Optimal (fails if negative costs exist), Time &amp; Space <code>O(b<sup>⌈C*/ε⌉</sup>)</code>.</li>
  <li><strong>DFS (LIFO Stack):</strong> <em>Not complete</em> (can loop or go down infinite branches), <em>Not optimal</em>, Time <code>O(b<sup>m</sup>)</code>, Space <code>O(bm)</code> (linear!).</li>
  <li><strong>IDS (Iterative Deepening):</strong> Runs DLS with <code>l = 0, 1, 2...</code>. Complete (finite <code>b</code>), Optimal (if step cost = 1), Time <code>O(b<sup>d</sup>)</code>, Space <code>O(bd)</code>.</li>
</ul>
<h4>Part (b): Why IDS is Preferred</h4>
<p>BFS runs out of memory very quickly (e.g., at <code>b=10, d=12</code>, BFS needs 10 petabytes!), while DFS risks getting trapped in infinite branches or finding a deep suboptimal solution. <strong>IDS combines the best of both</strong>: it guarantees completeness and optimality (like BFS) while requiring only <strong>linear memory <code>O(bd)</code></strong> (like DFS). Even though upper-level nodes are regenerated, most nodes sit at the bottom level, so the extra time overhead is small.</p>`,
      zh: `<h4>(a) 四大盲目搜尋比較</h4>
<ul>
  <li><strong>BFS（FIFO）：</strong>完備、等步長最優，但時間同空間都係 <code>O(b<sup>d+1</sup>)</code>，最大死穴係記憶體爆炸。</li>
  <li><strong>UCS（按 g(n) 優先隊列）：</strong>完備（步長 ≥ ε &gt; 0）、最優（唔可以有負成本）。</li>
  <li><strong>DFS（LIFO 堆疊）：</strong><em>唔完備</em>（易入死循環或無限深）、<em>唔最優</em>，但空間只需線性 <code>O(bm)</code>。</li>
  <li><strong>IDS（迭代深化）：</strong>由深度 0, 1, 2... 逐次做受限 DFS。完備、最優（步長=1），時間 <code>O(b<sup>d</sup>)</code>，空間 <code>O(bd)</code>。</li>
</ul>
<h4>(b) 點解大空間首選 IDS？</h4>
<p>BFS 深度一高就會爆 RAM，而 DFS 又可能死循環或搵唔到最淺解。<strong>IDS 結合兩者優點</strong>：有齊 BFS 嘅完備性同最優性，又保留 DFS 嘅<strong>線性記憶體 <code>O(bd)</code></strong>，而且大部分節點都喺最底層，重複展開上層節點嘅時間損耗好細。</p>`
    }
  },
  {
    id: "essay-ch4",
    featured: false,
    chapter: "Ch4",
    weight: "High Probability (20–30%)",
    title: {
      en: "4. A* Search, Admissible Heuristics & Local Search (Hill-Climbing vs. GA)",
      zh: "4. A* 搜尋、可採納啟發函數與局部搜尋（爬山法 vs 遺傳演算法）"
    },
    prompt: {
      en: "a. Explain how A* Search works (f(n) = g(n) + h(n)) and define what an admissible heuristic is. Why does h2 (Manhattan distance) dominate h1 (misplaced tiles) in the 8-puzzle?<br>b. Explain the 3 main drawbacks of Hill-Climbing search and how Random-Restart Hill-Climbing, Local Beam Search, and Genetic Algorithms address local search challenges.",
      zh: "a. 解釋 A* 搜尋原理與可採納啟發函數（Admissible Heuristic）的定義，並說明為何在八數碼中 h2（曼哈頓距離）支配 h1（錯位數）？<br>b. 解釋爬山演算法的 3 大缺點，以及 RRHC、束搜尋與遺傳演算法如何改善局部搜尋？"
    },
    markingChecklist: [
      { en: "A* formula f(n) = g(n) + h(n): actual cost so far + estimated cost to goal (UCS + Greedy)", zh: "A* 公式 f(n)=g(n)+h(n)：已花成本＋估計剩餘成本（結合 UCS＋Greedy）" },
      { en: "Admissible: h(n) NEVER overestimates true cost to goal (h(n) ≤ h*(n))", zh: "可採納性：h(n) 永遠唔高估去目標嘅真實成本" },
      { en: "Dominance: h2(n) ≥ h1(n) for all n without overestimating → smaller effective branching factor b*, fewer nodes expanded", zh: "支配性：所有狀態都有 h2 ≥ h1 且唔高估 → 有效分支因子 b* 更細，展開節點更少" },
      { en: "Hill-Climbing 3 drawbacks: Local maxima, Ridges, Plateaux/Shoulders", zh: "爬山法 3 缺點：局部最大值、山脊、高原/平台" },
      { en: "Solutions: RRHC (random restarts), Beam Search (k collaborating states), GA (population + fitness + selection + crossover + mutation)", zh: "改善方法：RRHC（隨機重啟）、Beam（k 個狀態合作）、GA（種群＋適應度＋選擇＋交叉＋突變）" }
    ],
    modelAnswer: {
      en: `<h4>Part (a): A* Search, Admissibility &amp; Dominance</h4>
<p><strong>A* Search</strong> evaluates each node using <code>f(n) = g(n) + h(n)</code>, where <code>g(n)</code> is the known path cost from start to <code>n</code> (like UCS) and <code>h(n)</code> is the estimated cost from <code>n</code> to the goal (like Greedy). Thus <code>f(n)</code> estimates the cheapest total solution through <code>n</code>.</p>
<p>An <strong>admissible heuristic</strong> <em>never overestimates</em> the true cost to reach the goal (<code>h(n) ≤ h*(n)</code>). When <code>h(n)</code> is admissible, A* is guaranteed to be <strong>complete and optimal</strong>.</p>
<p><strong>Dominance (<code>h<sub>2</sub></code> vs. <code>h<sub>1</sub></code>):</strong> Every misplaced tile must move at least 1 step, so Manhattan distance <code>h<sub>2</sub>(n) ≥ h<sub>1</sub>(n)</code> for every state <code>n</code> while still remaining admissible. Because <code>h<sub>2</sub></code> dominates <code>h<sub>1</sub></code>, it yields a smaller <strong>effective branching factor <code>b*</code></strong> and expands far fewer nodes.</p>
<h4>Part (b): Hill-Climbing Drawbacks &amp; Improvements</h4>
<p>Hill-climbing moves greedily to the highest-valued neighbor and suffers from 3 drawbacks: (1) <strong>Local Maxima</strong> (stuck on a peak lower than the global maximum), (2) <strong>Ridges</strong> (oscillating side-to-side along a narrow rising slope), and (3) <strong>Plateaux / Shoulders</strong> (flat areas with no uphill neighbor).</p>
<ul>
  <li><strong>Random-Restart Hill-Climbing (RRHC):</strong> Runs hill-climbing repeatedly from random initial states and keeps the best solution.</li>
  <li><strong>Local Beam Search:</strong> Tracks <code>k</code> states simultaneously and collaboratively selects the best <code>k</code> out of all <code>m×k</code> successors.</li>
  <li><strong>Genetic Algorithms (GA):</strong> Maintains a population of encoded strings, evaluates <em>fitness</em>, selects parents probabilistically, and combines two parents via <strong>crossover</strong> plus random <strong>mutation</strong> to explore diverse regions of the landscape.</li>
</ul>`,
      zh: `<h4>(a) A*、可採納性與支配性</h4>
<p><strong>A* 搜尋</strong>結合 UCS 同 Greedy，用 <code>f(n) = g(n) + h(n)</code> 評估經過節點 n 嘅估計總成本。<strong>可採納啟發函數（Admissible）</strong>指 <code>h(n)</code> 永遠唔高估實際剩餘成本，確保 A* 完備兼最優。</p>
<p>喺八數碼中，每塊錯位方塊最少要郁 1 步，所以曼哈頓距離 <code>h<sub>2</sub></code> 永遠大於等於錯位數 <code>h<sub>1</sub></code> 又唔會高估，即 <strong><code>h<sub>2</sub></code> 支配 <code>h<sub>1</sub></code></strong>，令有效分支因子 <code>b*</code> 更細、搜尋快好多。</p>
<h4>(b) 爬山法三大缺點與改進</h4>
<p>三大缺點：(1) <strong>局部最大值</strong>（卡喺細山頂）、(2) <strong>山脊</strong>（左右擺動難以上升）、(3) <strong>高原/平台</strong>（平地冇路向上）。</p>
<ul>
  <li><strong>RRHC：</strong>由多個隨機起點重啟爬山，保留最佳解。</li>
  <li><strong>Local Beam Search：</strong>同時保留 <code>k</code> 個狀態並<em>合作</em>從 <code>m×k</code> 個後繼中揀最好嘅 <code>k</code> 個。</li>
  <li><strong>遺傳演算法（GA）：</strong>用種群＋適應度評分＋選擇＋<strong>交叉（結合雙親）</strong>＋<strong>突變</strong>跳出局部最優。</li>
</ul>`
    }
  },
  {
    id: "essay-ch5",
    featured: false,
    chapter: "Ch5",
    weight: "High Probability (20–30%)",
    title: {
      en: "5. CSP Heuristics (MRV, DH, LCV) & Forward Checking vs. Arc Consistency",
      zh: "5. CSP 啟發式（MRV / DH / LCV）與前向檢查 vs 弧一致性"
    },
    prompt: {
      en: "a. Explain how MRV, Degree Heuristic, and LCV speed up backtracking search in CSPs.<br>b. Compare Forward Checking (FC) and Arc Consistency (AC), using Australia Map Coloring to show an inconsistency that AC detects but FC misses.",
      zh: "a. 解釋 MRV、度數啟發式（DH）及最少約束值（LCV）如何加速 CSP 回溯搜尋。<br>b. 比較前向檢查（FC）與弧一致性（AC），並用澳洲地圖填色舉例說明一個 AC 捉到但 FC 漏掉嘅衝突。"
    },
    markingChecklist: [
      { en: "MRV (fail-first): picks variable with fewest legal values left", zh: "MRV（先敗原則）：揀剩餘合法值最少嘅變數" },
      { en: "Degree Heuristic: tie-breaker picking variable with most constraints on unassigned neighbors", zh: "DH：打和/第一步時，揀對未賦值鄰居約束最多嘅變數（如 SA 度數=5）" },
      { en: "LCV: picks value that removes fewest choices from neighboring variables", zh: "LCV：揀令鄰居損失最少選擇嘅值" },
      { en: "FC vs AC example: WA=red, Q=green → FC leaves Dom(NT)={B}, Dom(SA)={B} (misses conflict); AC checks arc (SA,NT) and detects Dom(SA)={} immediately!", zh: "FC vs AC 例子：WA=紅, Q=綠 → FC 剩 Dom(NT)={藍}, Dom(SA)={藍} 唔覺有事；AC 查弧 (SA,NT) 即刻捉到衝突！" }
    ],
    modelAnswer: {
      en: `<h4>Part (a): General-Purpose CSP Heuristics</h4>
<ul>
  <li><strong>MRV (Minimum Remaining Values / "Fail-first"):</strong> Chooses the unassigned variable with the <em>fewest legal values</em> left. If a variable has 0 legal values, MRV picks it immediately and prunes hopeless branches early (3–3000× speedup).</li>
  <li><strong>Degree Heuristic (DH):</strong> Used as a tie-breaker (especially at step 1 when all variables have equal domain sizes). Picks the variable involved in the <em>maximum number of constraints on other unassigned variables</em> (e.g., <code>SA</code> has degree 5 in Australia).</li>
  <li><strong>LCV (Least-Constraining Value):</strong> Once a variable is chosen, prefers the value that <em>rules out the fewest choices</em> for neighboring variables, maximizing flexibility for future assignments.</li>
</ul>
<h4>Part (b): Forward Checking (FC) vs. Arc Consistency (AC)</h4>
<p><strong>Forward Checking (FC)</strong> deletes inconsistent values from unassigned neighbors immediately after assigning a variable <code>X</code>. However, FC does <em>not</em> propagate constraints between unassigned variables.</p>
<p><strong>Arc Consistency (AC)</strong> is stronger: a directed arc <code>(X, Y)</code> is consistent iff for every <code>x ∈ Dom(X)</code> there exists some <code>y ∈ Dom(Y)</code> consistent with <code>x</code>.</p>
<p><strong>Australia Example:</strong> After assigning <code>WA = red</code> and <code>Q = green</code>, FC reduces <code>Dom(NT) = {blue}</code> and <code>Dom(SA) = {blue}</code>. Since neither domain is empty, FC fails to notice that <code>NT</code> and <code>SA</code> are adjacent and cannot both be blue! <strong>Arc Consistency</strong> checks the arc <code>(SA, NT)</code>, sees no valid value in <code>NT</code> for <code>SA = blue</code>, deletes <code>blue</code> from <code>SA</code> (leaving <code>{}</code>), and detects the failure immediately.</p>`,
      zh: `<h4>(a) CSP 三大通用啟發式</h4>
<ul>
  <li><strong>MRV（最小剩餘值 / 先敗原則）：</strong>揀剩餘可選值最少嘅變數，最早發現死路並大幅剪枝（快 3–3000 倍）。</li>
  <li><strong>Degree Heuristic（度數啟發式）：</strong>當 MRV 打和（尤其第一步）時做輔助，揀連接最多未賦值鄰居嘅變數（如澳洲地圖 <code>SA</code> 度數最高 = 5）。</li>
  <li><strong>LCV（最少約束值）：</strong>決定填邊個值時，揀令鄰居失去最少選擇嘅值，保留最大靈活性。</li>
</ul>
<h4>(b) FC vs AC 對比與例子</h4>
<p><strong>FC</strong> 每次賦值後只刪相鄰未賦值變數嘅衝突色，唔會檢查「兩個未賦值變數之間」嘅約束。<strong>AC</strong> 更強，要求每條有向弧 <code>(X, Y)</code> 中每個 <code>x</code> 都必須喺 <code>Y</code> 搵到對應唔衝突嘅 <code>y</code>。</p>
<p><strong>澳洲地圖例子：</strong>設 <code>WA = 紅</code>、<code>Q = 綠</code>，FC 得出 <code>Dom(NT) = {藍}</code> 同 <code>Dom(SA) = {藍}</code>，因為兩個都未變空，FC 捉唔到錯；但 <strong>AC</strong> 會檢查弧 <code>(SA, NT)</code>，發現兩者相鄰但只得同一隻色藍，即刻刪空 <code>Dom(SA) = {}</code> 提早回溯！</p>`
    }
  }
];

window.MCQ_QUESTIONS = [
  // ================= CHAPTER 1 (6 MCQs) =================
  {
    id: 1, chapter: "ch1",
    q: { en: "Which problem proved that a single-layer Perceptron cannot solve nonlinearly separable tasks, triggering the 1st Neural Winter (1969)?", zh: "哪一個問題證明了單層感知器（Perceptron）無法解決非線性可分任務，並引發第一次神經網絡寒冬（1969）？" },
    options: [
      { en: "AND problem", zh: "AND 問題" },
      { en: "OR problem", zh: "OR 問題" },
      { en: "XOR problem", zh: "XOR 問題" },
      { en: "8-Queens problem", zh: "八皇后問題" }
    ],
    answer: 2,
    explain: { en: "Minsky & Papert (1969) showed that AND and OR are linearly separable (1 straight line works), whereas XOR is nonlinear and requires a multilayer network.", zh: "Minsky & Papert（1969）證明 AND 同 OR 可用一條直線分開，但 XOR 係非線性問題，單層感知器解決唔到。" }
  },
  {
    id: 2, chapter: "ch1",
    q: { en: "In the 4 categories of AI definitions (Russell & Norvig), the Turing Test corresponds to which category?", zh: "在 AI 四大定義矩陣中，圖靈測試（Turing Test）屬於哪一類？" },
    options: [
      { en: "Systems that think like humans", zh: "像人類一樣思考的系統" },
      { en: "Systems that act like humans", zh: "像人類一樣行動的系統" },
      { en: "Systems that think rationally", zh: "理性地思考的系統" },
      { en: "Systems that act rationally", zh: "理性地行動的系統" }
    ],
    answer: 1,
    explain: { en: "The Turing Test judges whether a computer can behave/act indistinguishably from a human via teletype ('Acting Humanly').", zh: "圖靈測試只觀察電腦透過文字對話嘅外在行為似唔似人，所以係「像人類一樣行動（Acting Humanly）」。" }
  },
  {
    id: 3, chapter: "ch1",
    q: { en: "Which TWO additional capabilities are required for the Total Turing Test beyond the standard Turing Test?", zh: "相比標準圖靈測試，「完全圖靈測試（Total Turing Test）」額外需要哪兩項能力？" },
    options: [
      { en: "NLP and Machine Learning", zh: "自然語言處理與機器學習" },
      { en: "Knowledge Representation and Automated Reasoning", zh: "知識表示與自動推理" },
      { en: "Computer Vision and Robotics", zh: "電腦視覺與機械人技術" },
      { en: "Big Data and Prompt Engineering", zh: "大數據與提示工程" }
    ],
    answer: 2,
    explain: { en: "Standard Turing Test covers 4 cognitive tasks (NLP, KR, Automated Reasoning, ML). Total Turing Test adds Computer Vision (seeing) and Robotics (acting/moving).", zh: "標準圖靈測試涵蓋 4 項認知能力（NLP、知識表示、自動推理、機器學習）；完全圖靈測試額外加上「電腦視覺」同「機械人技術」。" }
  },
  {
    id: 4, chapter: "ch1",
    q: { en: "According to Chapter 1, why is building AI systems 'humanly' considered impossible at the current moment?", zh: "根據第 1 章，為甚麼目前建立「類人（Humanly）」AI 系統被認為是不可能的？" },
    options: [
      { en: "Computers cannot do arithmetic fast enough", zh: "電腦算術速度不夠快" },
      { en: "We lack a precise theory of mind, and humans often act irrationally", zh: "我們缺乏精確的心智理論，而且人類經常非理性行事" },
      { en: "Human languages have no grammar", zh: "人類語言沒有文法" },
      { en: "GPUs are too expensive", zh: "GPU 太貴" }
    ],
    answer: 1,
    explain: { en: "We barely understand the exact algorithms inside our own brains (no precise theory of mind), and humans are unreliable/irrational—so AI focuses on Rational Agents instead.", zh: "我哋冇精確嘅心智理論（唔完全知道人腦邏輯），加上人類經常唔理性，所以 AI 轉向建立「理性代理」。" }
  },
  {
    id: 5, chapter: "ch1",
    q: { en: "What is the key difference between a traditional computer algorithm and an AI program (Chapter 1 Summary)?", zh: "傳統演算法程式與 AI 程式的核心分別是甚麼？（第 1 章總結）" },
    options: [
      { en: "AI programs never use computers", zh: "AI 程式不用電腦運行" },
      { en: "Traditional algorithms require human understanding of the solution; AI can learn directly from data without human understanding", zh: "傳統演算法必須人類自己懂得解法才能寫出；AI 只要有數據就能直接從數據學習" },
      { en: "Traditional algorithms always use neural networks", zh: "傳統演算法總是使用神經網絡" },
      { en: "AI programs are guaranteed 100% immune to adversarial attacks", zh: "AI 程式保證 100% 不會被對抗攻擊欺騙" }
    ],
    answer: 1,
    explain: { en: "Traditional algorithms = logic designed by humans (if humans can't solve it, neither can the algorithm). AI learns from data directly (rules/trees or neural nets).", zh: "傳統演算法由人類寫規則，人類唔識解就寫唔出；AI 只要有數據，就可以直接從數據學出規則或神經網絡。" }
  },
  {
    id: 6, chapter: "ch1",
    q: { en: "In the programming evolution slide (Assembler → Compiler → AI LLM Agent), an AI LLM Agent translates:", zh: "在編程演化（組譯器 → 編譯器 → AI LLM 代理）中，AI LLM 代理負責將甚麼轉換為機器碼？" },
    options: [
      { en: "Assembly language → machine code", zh: "組合語言 → 機器碼" },
      { en: "High-level language → machine code", zh: "高階語言 → 機器碼" },
      { en: "Natural language → machine code", zh: "自然語言 → 機器碼" },
      { en: "Machine code → binary", zh: "機器碼 → 二進制" }
    ],
    answer: 2,
    explain: { en: "Assembler: Assembly → machine code; Compiler: High-level → machine code; AI LLM Agent: Natural language (English/Chinese) → machine code.", zh: "Assembler 轉組合語言、Compiler 轉高階語言、AI LLM Agent 則將自然語言（中/英文）轉成機器碼。" }
  },

  // ================= CHAPTER 2 (6 MCQs) =================
  {
    id: 7, chapter: "ch2",
    q: { en: "Why is a simple lookup table infeasible for implementing an agent's processing ('?')?", zh: "為甚麼不能只用一個查表（Lookup Table）來實現代理的決策處理（'?'）？" },
    options: [
      { en: "Lookup tables cannot store text", zh: "查表無法儲存文字" },
      { en: "The percept sequence can be infinitely long, so the table never ends", zh: "感知序列可以無限長，查表永遠寫不完" },
      { en: "Lookup tables only work in continuous environments", zh: "查表只適用於連續環境" },
      { en: "Actuators cannot read tables", zh: "執行器無法讀取表格" }
    ],
    answer: 1,
    explain: { en: "Any possible combination of percept histories has infinite length, making a lookup table impossible to construct. Practically, we use an Agent Program.", zh: "歷史感知序列嘅組合係無限長嘅，根本無可能建構完整查表，所以要用 Agent Program。" }
  },
  {
    id: 8, chapter: "ch2",
    q: { en: "Which of the following is NOT one of the 4 items that an agent's rationality depends on?", zh: "以下哪一項「不是」決定代理理性（Rationality）的 4 個因素之一？" },
    options: [
      { en: "The performance measure P", zh: "效能評估函數 P" },
      { en: "The agent's prior knowledge of the environment", zh: "代理對環境的先驗知識" },
      { en: "The actions the agent can perform", zh: "代理可以執行的行動" },
      { en: "The programming language used to write the agent", zh: "編寫代理所用的程式語言" }
    ],
    answer: 3,
    explain: { en: "The 4 items are: (1) Performance measure, (2) Prior knowledge, (3) Available actions, (4) Percept sequence up to now.", zh: "決定理性嘅 4 個因素係：效能評估、先驗知識、可行行動、歷史感知序列，同用咩程式語言無關。" }
  },
  {
    id: 9, chapter: "ch2",
    q: { en: "In the PEAS description of an Automated Taxi Driver, GPS, cameras, and speedometer belong to:", zh: "在自動駕駛的士的 PEAS 描述中，GPS、鏡頭同車速表屬於哪一項？" },
    options: [
      { en: "Performance measure", zh: "效能標準（P）" },
      { en: "Environment", zh: "環境（E）" },
      { en: "Actuators", zh: "執行器（A）" },
      { en: "Sensors", zh: "感應器（S）" }
    ],
    answer: 3,
    explain: { en: "Sensors provide inputs (percepts) from the environment. Steering, accelerator, and brakes are Actuators (outputs).", zh: "GPS、鏡頭同車速表負責接收外界輸入，屬於感應器（Sensors）；軚盤、油門、煞車先係執行器（Actuators）。" }
  },
  {
    id: 10, chapter: "ch2",
    q: { en: "How is 'Taxi driving' classified under the 6 environment properties (Figure 2.6)?", zh: "根據第 2 章 Figure 2.6，「的士駕駛（Taxi driving）」的環境屬性是甚麼？" },
    options: [
      { en: "Fully observable, Deterministic, Episodic, Static, Discrete, Single", zh: "完全可觀察、確定性、獨立事件、靜態、離散、單代理" },
      { en: "Partially observable, Stochastic, Sequential, Dynamic, Continuous, Multi-agent", zh: "部分可觀察、隨機、序列化、動態、連續、多代理" },
      { en: "Partially observable, Strategic, Sequential, Static, Discrete, Multi-agent", zh: "部分可觀察、策略性、序列化、靜態、離散、多代理" },
      { en: "Fully observable, Stochastic, Episodic, Semi-dynamic, Continuous, Single", zh: "完全可觀察、隨機、獨立事件、半動態、連續、單代理" }
    ],
    answer: 1,
    explain: { en: "Taxi driving is the hardest combination: Partially observable, Stochastic, Sequential, Dynamic, Continuous, and Multi-agent!", zh: "自動駕駛的士六項全部都係最難嗰邊：部分可觀察、隨機、序列化、動態、連續、多代理！" }
  },
  {
    id: 11, chapter: "ch2",
    q: { en: "Which type of agent ONLY works if the environment is fully observable?", zh: "哪一種代理「只」能在完全可觀察（Fully Observable）的環境中正常運作？" },
    options: [
      { en: "Simple reflex agent", zh: "簡單反射代理（Simple reflex）" },
      { en: "Model-based reflex agent", zh: "基於模型的反射代理（Model-based）" },
      { en: "Utility-based agent", zh: "基於效用的代理（Utility-based）" },
      { en: "Learning agent", zh: "學習型代理（Learning）" }
    ],
    answer: 0,
    explain: { en: "Simple reflex agents have no internal memory and rely purely on the current percept via condition-action rules, so they fail in partially observable worlds.", zh: "簡單反射代理冇記憶，只靠當下感知配對 if-then 規則，一旦環境部分不可見就會失靈。" }
  },
  {
    id: 12, chapter: "ch2",
    q: { en: "When an agent faces conflicting goals (e.g., cheap/yucky canteen vs. expensive/delicious hotel), which agent type resolves the trade-off best?", zh: "當代理面對互相衝突的目標（如飯堂平但難食 vs 酒店貴但好食）時，哪種代理最適合做權衡取捨？" },
    options: [
      { en: "Simple reflex agent", zh: "簡單反射代理" },
      { en: "Model-based reflex agent", zh: "基於模型的反射代理" },
      { en: "Goal-based agent", zh: "基於目標的代理" },
      { en: "Utility-based agent", zh: "基於效用的代理" }
    ],
    answer: 3,
    explain: { en: "A Utility-based agent uses a utility function mapping states to real numbers (degree of happiness/success) to make rational trade-offs between conflicting or uncertain goals.", zh: "基於效用的代理（Utility-based）用實數分數衡量開心/成功程度，專門處理衝突目標嘅權衡取捨。" }
  },

  // ================= CHAPTER 3 (6 MCQs) =================
  {
    id: 13, chapter: "ch3",
    q: { en: "Which 4 environment properties make a problem suitable for basic search agents (Chapter 3)?", zh: "哪 4 種環境屬性是基本搜尋代理（第 3 章）最適合處理的？" },
    options: [
      { en: "Dynamic, Partially observable, Continuous, Stochastic", zh: "動態、部分可觀察、連續、隨機" },
      { en: "Static, Fully observable, Discrete, Deterministic", zh: "靜態、完全可觀察、離散、確定性" },
      { en: "Static, Partially observable, Continuous, Deterministic", zh: "靜態、部分可觀察、連續、確定性" },
      { en: "Dynamic, Fully observable, Discrete, Stochastic", zh: "動態、完全可觀察、離散、隨機" }
    ],
    answer: 1,
    explain: { en: "Basic problem-solving search assumes the easiest world: Static, Fully observable, Discrete, and Deterministic.", zh: "基本搜尋假設最簡單嘅世界：靜態、完全可觀察、離散、確定性。" }
  },
  {
    id: 14, chapter: "ch3",
    q: { en: "In the 8-Queens problem, comparing Incremental formulation vs. Complete-state formulation shows that:", zh: "在八皇后問題中，比較增量式（Incremental）與完整狀態（Complete-state）定義說明了甚麼？" },
    options: [
      { en: "Both have the exact same state space size", zh: "兩者的狀態空間大小完全相同" },
      { en: "Complete-state formulation dramatically shrinks the search space (from ~2^48 down to ~5040)", zh: "完整狀態定義能大幅縮小搜尋空間（由約 2^48 降至約 5040）" },
      { en: "Incremental formulation is always smaller", zh: "增量式定義永遠較小" },
      { en: "Path cost is the most important part of 8-Queens", zh: "路徑成本是八皇后最重要的部分" }
    ],
    answer: 1,
    explain: { en: "Good problem formulation makes an enormous difference: Incremental has ~2^48 states while Complete-state has at most 7! = 5040 states.", zh: "問題形式化寫得好唔好影響極大：增量式有 2^48 個狀態，完整狀態法只需最多 7! = 5040 個狀態！" }
  },
  {
    id: 15, chapter: "ch3",
    q: { en: "Which uninformed search strategy is Complete and Optimal (when step cost = 1) while using ONLY linear space O(bd)?", zh: "哪一種盲目搜尋既完備又最優（步長=1），同時只需線性空間 O(bd)？" },
    options: [
      { en: "Breadth-First Search (BFS)", zh: "廣度優先搜尋（BFS）" },
      { en: "Depth-First Search (DFS)", zh: "深度優先搜尋（DFS）" },
      { en: "Uniform-Cost Search (UCS)", zh: "一致成本搜尋（UCS）" },
      { en: "Iterative Deepening Search (IDS)", zh: "迭代深化搜尋（IDS）" }
    ],
    answer: 3,
    explain: { en: "IDS combines BFS's completeness & optimality with DFS's linear memory O(bd).", zh: "IDS 結合了 BFS 嘅完備性/最優性，以及 DFS 嘅線性空間複雜度 O(bd)。" }
  },
  {
    id: 16, chapter: "ch3",
    q: { en: "Uniform-Cost Search (UCS) expands the node with the lowest g(n). When is UCS UNSUITABLE?", zh: "一致成本搜尋（UCS）總是擴展路徑成本 g(n) 最低的節點。它在甚麼情況下「不適用」？" },
    options: [
      { en: "When step costs are all equal to 1", zh: "當所有步長成本都等於 1" },
      { en: "When there are operators with negative step costs", zh: "當存在負數步長成本的操作時" },
      { en: "When the environment is static", zh: "當環境是靜態時" },
      { en: "When the goal is at depth 3", zh: "當目標在深度 3 時" }
    ],
    answer: 1,
    explain: { en: "UCS requires non-decreasing path costs (step costs ≥ ε > 0). Negative costs break its optimality guarantee.", zh: "UCS 要求路徑成本「非遞減」，一旦有負數步長成本，UCS 就唔再保證最優。" }
  },
  {
    id: 17, chapter: "ch3",
    q: { en: "What data structure is added in GRAPH-SEARCH to avoid expanding repeated states?", zh: "在 GRAPH-SEARCH 中加入了哪一個資料結構來避免重複擴展相同狀態？" },
    options: [
      { en: "Lookup table", zh: "查表（Lookup table）" },
      { en: "Closed list", zh: "已探索清單（Closed list）" },
      { en: "Truth table", zh: "真值表（Truth table）" },
      { en: "Hypergraph", zh: "超圖（Hypergraph）" }
    ],
    answer: 1,
    explain: { en: "A closed list is a set storing every expanded node so far; if a popped node matches the closed list, it is discarded.", zh: "Closed list 用來儲存所有已經擴展過嘅狀態，再遇到就直接丟棄，防止死循環。" }
  },
  {
    id: 18, chapter: "ch3",
    q: { en: "In a Sensorless (Conformant) problem where the agent does not know its initial state, it searches over sets of states called:", zh: "在無感應器（Sensorless）問題中，代理不知道初始狀態，因此它在稱為甚麼的狀態集合上搜尋？" },
    options: [
      { en: "Goal states", zh: "目標狀態（Goal states）" },
      { en: "Belief states", zh: "信念狀態（Belief states）" },
      { en: "Leaf states", zh: "葉狀態（Leaf states）" },
      { en: "Mega-variables", zh: "超級變數（Mega-variables）" }
    ],
    answer: 1,
    explain: { en: "Each set of possible states the agent believes it could be in is called a Belief State.", zh: "代理相信自己可能身處嘅所有可能狀態集合，叫做信念狀態（Belief states）。" }
  },

  // ================= CHAPTER 4 (6 MCQs) =================
  {
    id: 19, chapter: "ch4",
    q: { en: "What is the evaluation function f(n) used by A* Search?", zh: "A* 搜尋使用的評估函數 f(n) 是甚麼？" },
    options: [
      { en: "f(n) = g(n)", zh: "f(n) = g(n)" },
      { en: "f(n) = h(n)", zh: "f(n) = h(n)" },
      { en: "f(n) = g(n) + h(n)", zh: "f(n) = g(n) + h(n)" },
      { en: "f(n) = g(n) - h(n)", zh: "f(n) = g(n) - h(n)" }
    ],
    answer: 2,
    explain: { en: "f(n) = g(n) + h(n) combines actual cost so far g(n) and estimated cost to goal h(n). f=g is UCS; f=h is Greedy.", zh: "A* 結合已花成本 g(n) 同估計剩餘成本 h(n)，即 f(n) = g(n) + h(n)。" }
  },
  {
    id: 20, chapter: "ch4",
    q: { en: "For A* Search to guarantee Optimality, its heuristic h(n) must be 'admissible', meaning:", zh: "要保證 A* 搜尋的最優性，啟發函數 h(n) 必須是「可採納（Admissible）」的，意思係：" },
    options: [
      { en: "h(n) never underestimates the true cost to the goal", zh: "h(n) 永遠不會低估到達目標的真實成本" },
      { en: "h(n) never overestimates the true cost to the goal", zh: "h(n) 永遠不會高估到達目標的真實成本" },
      { en: "h(n) always equals g(n)", zh: "h(n) 永遠等於 g(n)" },
      { en: "h(n) is always greater than 100", zh: "h(n) 永遠大於 100" }
    ],
    answer: 1,
    explain: { en: "Admissible = NEVER overestimates the true remaining cost (h(n) ≤ h*(n)). Underestimating is allowed!", zh: "可採納性＝永遠唔可以高估（可以低估，唔可以高估！）。" }
  },
  {
    id: 21, chapter: "ch4",
    q: { en: "In IDA* (Iterative Deepening A*), what value is used as the cutoff limit for each iteration?", zh: "在迭代深化 A*（IDA*）中，每次迭代使用甚麼數值作為截斷上限（cutoff）？" },
    options: [
      { en: "Depth d", zh: "深度 d" },
      { en: "Path cost g(n) only", zh: "僅路徑成本 g(n)" },
      { en: "f-cost = g(n) + h(n)", zh: "總估計成本 f(n) = g(n) + h(n)" },
      { en: "Branching factor b", zh: "分支因子 b" }
    ],
    answer: 2,
    explain: { en: "IDA* uses f-cost (g+h) as cutoff; the next cutoff is the smallest f-cost of any node that exceeded the previous cutoff.", zh: "IDA* 用 f-cost (g+h) 做上限，下一輪上限係上一輪超出上限嘅節點中最小嘅 f-cost。" }
  },
  {
    id: 22, chapter: "ch4",
    q: { en: "If two admissible heuristics h1 and h2 satisfy h2(n) ≥ h1(n) for every node n, which one should we choose?", zh: "如果兩個可採納啟發函數滿足對所有節點都有 h2(n) ≥ h1(n)，我們應該選哪一個？" },
    options: [
      { en: "h1, because smaller values are faster", zh: "選 h1，因為數值越細越快" },
      { en: "h2, because h2 dominates h1 and expands fewer nodes", zh: "選 h2，因為 h2 支配 h1，展開的節點更少" },
      { en: "Neither, both are identical", zh: "兩者完全一樣" },
      { en: "h1 + h2", zh: "選 h1 + h2（會高估！）" }
    ],
    answer: 1,
    explain: { en: "Always use the admissible heuristic with HIGHER values (closer to true cost without overestimating). Adding h1+h2 could overestimate!", zh: "只要唔高估，數值越高越準（支配性 Dominance），有效分支因子 b* 越細！相加 h1+h2 會導致高估。" }
  },
  {
    id: 23, chapter: "ch4",
    q: { en: "Which of the following is NOT one of the 3 classic drawbacks of Hill-Climbing search?", zh: "以下哪一項「不是」爬山演算法（Hill-Climbing）的三大經典缺點？" },
    options: [
      { en: "Local maxima", zh: "局部最大值（Local maxima）" },
      { en: "Ridges", zh: "山脊（Ridges）" },
      { en: "Plateaux / Shoulders", zh: "高原/平台（Plateaux / Shoulders）" },
      { en: "Exponential memory requirement", zh: "指數級記憶體需求" }
    ],
    answer: 3,
    explain: { en: "Hill-climbing uses ONLY constant memory O(1) (keeps only the current state). Its 3 drawbacks are Local maxima, Ridges, and Plateaux.", zh: "爬山法只記住當前一個狀態，記憶體係常數 O(1)！佢嘅三大缺點係局部最大值、山脊、高原。" }
  },
  {
    id: 24, chapter: "ch4",
    q: { en: "How does a Genetic Algorithm (GA) differ from Local Beam Search in generating successor states?", zh: "遺傳演算法（GA）在產生後繼狀態時，與局部束搜尋（Local Beam Search）有甚麼核心不同？" },
    options: [
      { en: "GA generates offspring by combining TWO parent states (crossover), rather than modifying a single state", zh: "GA 透過結合「兩個」父代狀態（交叉）產生後代，而不只是修改單一狀態" },
      { en: "GA uses a FIFO queue", zh: "GA 使用 FIFO 隊列" },
      { en: "GA guarantees finding the global optimum", zh: "GA 保證找到全域最優解" },
      { en: "GA only keeps 1 state at a time", zh: "GA 每次只保留 1 個狀態" }
    ],
    answer: 0,
    explain: { en: "GA is a variant of stochastic beam search where successor states ('offspring') are produced by combining two parent states via crossover + mutation.", zh: "GA 係隨機束搜尋嘅變體，最大特點係將兩個父代交叉（Crossover）結合再突變（Mutation）產生後代。" }
  },

  // ================= CHAPTER 5 (6 MCQs) =================
  {
    id: 25, chapter: "ch5",
    q: { en: "A solution to a Constraint Satisfaction Problem (CSP) must be:", zh: "約束滿足問題（CSP）的一個「解（Solution）」必須滿足甚麼條件？" },
    options: [
      { en: "Partial and consistent", zh: "部分且一致" },
      { en: "Complete and consistent", zh: "完整且一致（Complete & Consistent）" },
      { en: "Complete only", zh: "只要完整即可" },
      { en: "Consistent only", zh: "只要一致即可" }
    ],
    answer: 1,
    explain: { en: "A CSP solution must assign values to ALL variables (complete) without violating ANY constraint (consistent).", zh: "CSP 嘅解必須所有變數都賦咗值（完整 Complete）且無違反任何約束（一致 Consistent）。" }
  },
  {
    id: 26, chapter: "ch5",
    q: { en: "In Australia Map Coloring, all 7 regions initially have 3 colors {R, G, B}. Which heuristic selects South Australia (SA, degree 5) first?", zh: "在澳洲地圖填色一開始，7 個區域都有 {R, G, B} 三色可選。哪個啟發式會優先選擇南澳（SA，度數 5）？" },
    options: [
      { en: "MRV (Minimum Remaining Values)", zh: "最小剩餘值（MRV）" },
      { en: "Degree Heuristic (DH)", zh: "度數啟發式（Degree Heuristic）" },
      { en: "Least-Constraining Value (LCV)", zh: "最少約束值（LCV）" },
      { en: "Min-Conflicts", zh: "最小衝突法（Min-Conflicts）" }
    ],
    answer: 1,
    explain: { en: "At the start, MRV ties because all domains have size 3. Degree Heuristic breaks ties by picking the variable with the most constraints on unassigned neighbors (SA = 5).", zh: "一開始全部都係 3 隻色，MRV 分唔出高低；Degree Heuristic 會揀連接最多未賦值鄰居嘅 SA（度數 5）。" }
  },
  {
    id: 27, chapter: "ch5",
    q: { en: "Why is MRV (Minimum Remaining Values) also called the 'fail-first' heuristic?", zh: "為甚麼 MRV（最小剩餘值）又被稱為「先敗原則（fail-first）」？" },
    options: [
      { en: "It tries to make the algorithm fail on purpose", zh: "它故意令演算法失敗" },
      { en: "It picks the variable most likely to cause failure soon, detecting dead ends early and pruning the search tree", zh: "它優先揀最容易失敗的變數，提早發現死路並剪掉無用的搜尋分支" },
      { en: "It always chooses the wrong color first", zh: "它總是先選錯的顏色" },
      { en: "It stops after 1 failure", zh: "失敗一次就停止" }
    ],
    answer: 1,
    explain: { en: "If a variable has 0 legal values left, MRV picks it immediately instead of wasting time assigning other variables first.", zh: "如果有個變數已經得返 0 個合法值，MRV 會即刻揀佢並即時回溯，唔會浪費時間去試其他變數。" }
  },
  {
    id: 28, chapter: "ch5",
    q: { en: "In Australia Map Coloring, given WA = red and Q = green, Forward Checking leaves Dom(NT) = {blue} and Dom(SA) = {blue}. Which method detects this hidden conflict immediately?", zh: "在澳洲地圖填色中，設 WA=紅、Q=綠，前向檢查（FC）後剩 Dom(NT)={藍} 及 Dom(SA)={藍}。哪種方法能即時發現兩者相鄰的隱藏衝突？" },
    options: [
      { en: "Plain Backtracking", zh: "普通回溯法" },
      { en: "Forward Checking (FC)", zh: "前向檢查（FC）" },
      { en: "Arc Consistency (AC)", zh: "弧一致性（Arc Consistency）" },
      { en: "Unary preprocessing", zh: "一元預處理" }
    ],
    answer: 2,
    explain: { en: "FC doesn't propagate between unassigned neighbors (NT and SA). Arc Consistency checks the directed arc (SA, NT) and detects Dom(SA) = {} immediately!", zh: "FC 唔會檢查未賦值鄰居（NT 同 SA）之間嘅約束；弧一致性（AC）檢查弧 (SA, NT) 即刻捉到衝突！" }
  },
  {
    id: 29, chapter: "ch5",
    q: { en: "Which CSP algorithm uses complete-state formulation and can solve even the 1,000,000-Queens problem in an average of ~50 steps?", zh: "哪種 CSP 演算法採用完整狀態定義，甚至能在平均約 50 步內解決「100 萬皇后」問題？" },
    options: [
      { en: "Min-Conflicts (Local Search)", zh: "最小衝突法（Min-Conflicts）" },
      { en: "Breadth-First Search", zh: "廣度優先搜尋" },
      { en: "Plain Backtracking", zh: "普通回溯法" },
      { en: "Tree Decomposition", zh: "樹分解" }
    ],
    answer: 0,
    explain: { en: "Min-Conflicts runtime is remarkably independent of problem size (~50 steps for million-queens) and works well in dynamic environments.", zh: "最小衝突法（Min-Conflicts）運行步數同問題規模幾乎無關，平均 50 步搞掂百萬皇后！" }
  },
  {
    id: 30, chapter: "ch5",
    q: { en: "What are the TWO ways to reduce a general CSP constraint graph into a tree (which can be solved in linear time)?", zh: "將一般 CSP 約束圖化簡為樹（可線性時間求解）的兩種方法是甚麼？" },
    options: [
      { en: "BFS and DFS", zh: "BFS 與 DFS" },
      { en: "Removing nodes (fixing variables) and Combining nodes (Tree Decomposition)", zh: "移除節點（固定變數）與合併節點（樹分解 Tree Decomposition）" },
      { en: "Crossover and Mutation", zh: "交叉與突變" },
      { en: "TELL and ASK", zh: "TELL 與 ASK" }
    ],
    answer: 1,
    explain: { en: "1) Removing nodes (e.g., fix SA so the rest of Australia becomes a tree); 2) Combining nodes into mega-variables (Tree Decomposition).", zh: "兩種方法：(1) 移除關鍵節點（如固定 SA）；(2) 合併節點成超級變數（Tree Decomposition）。" }
  },

  // ================= CHAPTER 6 (6 MCQs) =================
  {
    id: 31, chapter: "ch6",
    q: { en: "What are the TWO standard interface procedures used to interact with a Knowledge Base (KB)?", zh: "與知識庫（KB）互動的兩個標準操作程序是甚麼？" },
    options: [
      { en: "PUSH and POP", zh: "PUSH 與 POP" },
      { en: "TELL and ASK", zh: "TELL 與 ASK" },
      { en: "READ and DELETE", zh: "READ 與 DELETE" },
      { en: "OPEN and CLOSE", zh: "OPEN 與 CLOSE" }
    ],
    answer: 1,
    explain: { en: "TELL adds new percepts/sentences to the KB; ASK queries the KB (answered by the Inference Engine).", zh: "TELL 用來加入新事實到知識庫；ASK 用來向知識庫提問（由推理引擎回答）。" }
  },
  {
    id: 32, chapter: "ch6",
    q: { en: "Why is truth-table inference infeasible for large Propositional Logic knowledge bases with n symbols?", zh: "為甚麼真值表推理對於有 n 個符號的大型命題邏輯知識庫不可行？" },
    options: [
      { en: "It takes O(n) time", zh: "它需要 O(n) 時間" },
      { en: "It requires 2^n rows — O(2^n) exponential memory and time", zh: "它需要 2^n 行，時間與記憶體都是指數級 O(2^n)" },
      { en: "Truth tables cannot handle negation ¬", zh: "真值表無法處理否定符號 ¬" },
      { en: "Truth tables only work in Prolog", zh: "真值表只能在 Prolog 運行" }
    ],
    answer: 1,
    explain: { en: "With n propositional symbols, a truth table has 2^n rows (O(2^n)), which explodes in both memory and time.", zh: "n 個符號嘅真值表有 2^n 行，屬指數級 O(2^n)，符號一多記憶體同時間都會爆。" }
  },
  {
    id: 33, chapter: "ch6",
    q: { en: "Which inference rule allows us to conclude β given (α ⇒ β) and α?", zh: "已知 (α ⇒ β) 與 α，推論出 β 的推理規則叫甚麼？" },
    options: [
      { en: "And-Elimination", zh: "合取消去（And-Elimination）" },
      { en: "Modus Ponens (Implication-Elimination)", zh: "肯定前件律（Modus Ponens）" },
      { en: "De Morgan's Law", zh: "德摩根定律（De Morgan）" },
      { en: "Double Negation", zh: "雙重否定" }
    ],
    answer: 1,
    explain: { en: "Modus Ponens (Implication-Elimination): From an implication α ⇒ β and its premise α, infer conclusion β.", zh: "由 α ⇒ β 同前件 α 推出結論 β，就係最經典嘅 Modus Ponens（肯定前件律）。" }
  },
  {
    id: 34, chapter: "ch6",
    q: { en: "What is the main weakness of Propositional Logic (PL) in the Wumpus World?", zh: "命題邏輯（PL）在怪獸世界（Wumpus World）中的主要弱點是甚麼？" },
    options: [
      { en: "It cannot represent True or False", zh: "它無法表示 True 或 False" },
      { en: "Lack of expressiveness — every square/object must be listed individually, causing huge rule explosion", zh: "表達能力不足 —— 每格、每個物件都要逐一列出，導致規則數量大爆炸" },
      { en: "It has too many quantifiers", zh: "它有太多量詞" },
      { en: "It cannot use Modus Ponens", zh: "它不能使用 Modus Ponens" }
    ],
    answer: 1,
    explain: { en: "PL cannot generalize over groups of similar objects; even a 4×4 Wumpus world needs 120–1000+ rules, and 100×100 is impossible.", zh: "PL 缺乏表達能力，唔識用變數概括同類物件，4×4 已經要寫上百至上千條規則。" }
  },
  {
    id: 35, chapter: "ch6",
    q: { en: "Which First-Order Logic sentence correctly translates 'All kings are persons'?", zh: "以下哪一句一階邏輯（FOL）正確表達「所有國王都是人（All kings are persons）」？" },
    options: [
      { en: "∀x King(x) ∧ Person(x)", zh: "∀x King(x) ∧ Person(x)" },
      { en: "∀x King(x) ⇒ Person(x)", zh: "∀x King(x) ⇒ Person(x)" },
      { en: "∃x King(x) ⇒ Person(x)", zh: "∃x King(x) ⇒ Person(x)" },
      { en: "∃x King(x) ∧ Person(x)", zh: "∃x King(x) ∧ Person(x)" }
    ],
    answer: 1,
    explain: { en: "⇒ is the natural connective with ∀! Using ∧ with ∀ is TOO STRONG (says everything in the world, even the crown, is a king and a person).", zh: "∀ 必定配 ⇒！如果用 ∀x King(x) ∧ Person(x) 會太強，變成連皇冠同左腳都係國王！" }
  },
  {
    id: 36, chapter: "ch6",
    q: { en: "Are '∀x ∃y Loves(x, y)' and '∃y ∀x Loves(x, y)' logically equivalent?", zh: "「∀x ∃y Loves(x, y)」與「∃y ∀x Loves(x, y)」在邏輯上是否等價？" },
    options: [
      { en: "Yes, quantifiers are always commutative", zh: "是，量詞次序可以隨便對調" },
      { en: "No! The first means 'everybody loves somebody'; the second means 'there is ONE person loved by everybody'", zh: "否！第一句是「每個人都愛某人」；第二句是「存在一個被所有人愛的人」" },
      { en: "Yes, by De Morgan's Law", zh: "是，根據德摩根定律" },
      { en: "No, because Loves is a function", zh: "否，因為 Loves 是函數" }
    ],
    answer: 1,
    explain: { en: "Nested quantifiers of different types (∀ and ∃) are NOT commutative — swapping their order completely changes the meaning!", zh: "不同量詞（∀ 同 ∃）嵌套時絕對唔可以對調次序，對調後意思完全唔同！" }
  },

  // ================= REAL MIDTERM PAST PAPER (Q1–Q14, 5-Option Style!) =================
  {
    id: 101, chapter: "past",
    q: { en: "[Midterm Q1] Which of the following is NOT a way to implement AI?", zh: "[上次 Midterm 真題 Q1] 以下哪一項「不是」實現 AI 的方式？" },
    options: [
      { en: "Model-based", zh: "基於模型（Model-based）" },
      { en: "Data-based", zh: "基於數據（Data-based）" },
      { en: "Intuition-based", zh: "基於直覺（Intuition-based）" },
      { en: "All Above", zh: "以上皆是" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 2,
    explain: { en: "Ch1 Slide 5 lists two ways to implement AI: Model-based and Data-based (Statistics). Intuition-based is NOT one of them.", zh: "Ch1 第 5 頁明確列出實現 AI 嘅兩種方法：Model-based 同 Data-based，無 Intuition-based。" }
  },
  {
    id: 102, chapter: "past",
    q: { en: "[Midterm Q2] What is the main limitation of AI compared to humans?", zh: "[上次 Midterm 真題 Q2] 與人類相比，AI 的主要局限是甚麼？" },
    options: [
      { en: "Speed", zh: "速度" },
      { en: "Creativity", zh: "創造力（Creativity）" },
      { en: "Automation", zh: "自動化" },
      { en: "All Above", zh: "以上皆是" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 1,
    explain: { en: "Ch1 Slide 6 & 42: AI excels at speed & automation (labor-intensive tasks), while humans excel at intelligence-intensive work & creativity/ideas.", zh: "Ch1 第 6 同 42 頁：AI 擅長速度同自動化（勞力重複工作），但創造力（Creativity）同高智能工作仍然係人類強項。" }
  },
  {
    id: 103, chapter: "past",
    q: { en: "[Midterm Q3] Which AI achievement is associated with Google DeepMind?", zh: "[上次 Midterm 真題 Q3] 哪一項 AI 成就與 Google DeepMind 相關？" },
    options: [
      { en: "Chess champion", zh: "國際象棋冠軍" },
      { en: "Go champion", zh: "圍棋冠軍（Go champion）" },
      { en: "Poker champion", zh: "撲克冠軍" },
      { en: "All Above", zh: "以上皆是" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 1,
    explain: { en: "Ch1 Slide 8: Google DeepMind (AlphaGo) — for playing Go, even better than the human champion.", zh: "Ch1 第 8 頁直接寫明：Google DeepMind for playing Go（圍棋），超越人類冠軍。" }
  },
  {
    id: 104, chapter: "past",
    q: { en: "[Midterm Q4] The Turing Test evaluates:", zh: "[上次 Midterm 真題 Q4] 圖靈測試（Turing Test）評估的是：" },
    options: [
      { en: "Rationality", zh: "理性" },
      { en: "Efficiency", zh: "效率" },
      { en: "Human-like behavior", zh: "類人行為（Human-like behavior）" },
      { en: "All Above", zh: "以上皆是" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 2,
    explain: { en: "Ch1 Slide 26: The Turing Test is the standard to judge if a system can act/behave humanly.", zh: "Ch1 第 26 頁：圖靈測試用來判斷電腦能否展現「像人類一樣的行為（act humanly）」。" }
  },
  {
    id: 105, chapter: "past",
    q: { en: "[Midterm Q5] Which cognitive task involves converting English ↔ Data Structure?", zh: "[上次 Midterm 真題 Q5] 哪一項認知任務涉及「英文 ↔ 資料結構」的轉換？" },
    options: [
      { en: "Natural language processing", zh: "自然語言處理（NLP）" },
      { en: "Knowledge representation", zh: "知識表示" },
      { en: "Automated reasoning", zh: "自動推理" },
      { en: "All Above", zh: "以上皆是" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 0,
    explain: { en: "Ch1 Slide 27 exact quote: 'Natural language processing • English ↔ Data Structure'. (Knowledge representation is 'Data ↔ knowledge'.)", zh: "Ch1 第 27 頁原文：Natural language processing = English ↔ Data Structure（記住：Knowledge representation 係 Data ↔ knowledge！）。" }
  },
  {
    id: 106, chapter: "past",
    q: { en: "[Midterm Q6] The Total Turing Test adds:", zh: "[上次 Midterm 真題 Q6] 完全圖靈測試（Total Turing Test）額外增加了：" },
    options: [
      { en: "Robotics & Computer vision", zh: "機械人技術與電腦視覺" },
      { en: "Knowledge & Reasoning", zh: "知識與推理" },
      { en: "Translation & Creativity", zh: "翻譯與創造力" },
      { en: "All Above", zh: "以上皆是" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 0,
    explain: { en: "Ch1 Slide 28: Total Turing Test includes two more issues — Computer vision (seeing) and Robotics (acting).", zh: "Ch1 第 28 頁：完全圖靈測試額外加上 Computer vision（視覺）同 Robotics（機械人行動）。" }
  },
  {
    id: 107, chapter: "past",
    q: { en: "[Midterm Q7] Rational systems focus on:", zh: "[上次 Midterm 真題 Q7] 理性系統（Rational systems）著重於：" },
    options: [
      { en: "Human-like behavior", zh: "類人行為" },
      { en: "Correct results", zh: "正確結果（Correct results）" },
      { en: "Emotions", zh: "情感" },
      { en: "All Above", zh: "以上皆是" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 1,
    explain: { en: "Ch1 Slide 25 & 30: Rational systems don't care about mimicking human methods—they only care about correctness of the outcome (Correct results).", zh: "Ch1 第 25 & 30 頁：理性系統唔理係咪似人，只重視結果正確（Correct results）。" }
  },
  {
    id: 108, chapter: "past",
    q: { en: "[Midterm Q8] Which job type is most likely replaced by AI?", zh: "[上次 Midterm 真題 Q8] 哪種工作類型最有可能被 AI 取代？（注意 All Above 陷阱！）" },
    options: [
      { en: "Programmer", zh: "程式員（Programmer）" },
      { en: "Taxi driver", zh: "的士司機（Taxi driver）" },
      { en: "Catering assistants", zh: "餐飲助理（Catering assistants）" },
      { en: "All Above", zh: "以上皆是（All Above）" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 3,
    explain: { en: "Ch1 Slide 9 shows Autonomous Driver, and Slide 38 explicitly lists Catering assistants (69%) AND Programmer inside the 'Labor intensive' high-risk box → All Above!", zh: "Ch1 第 9 頁講自動駕駛，第 38 頁圖表同時列出 Catering assistants (69%) 同 Labor intensive 框入面嘅 Programmer，全部都屬於高風險被取代 → 選 All Above！" }
  },
  {
    id: 109, chapter: "past",
    q: { en: "[Midterm Q9] AI programs differ from traditional algorithms because they:", zh: "[上次 Midterm 真題 Q9] AI 程式與傳統演算法的分別在於它們：" },
    options: [
      { en: "Are designed by humans", zh: "由人類設計" },
      { en: "Ignore logic", zh: "忽略邏輯" },
      { en: "Learn from data", zh: "從數據中學習（Learn from data）" },
      { en: "All Above", zh: "以上皆是" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 2,
    explain: { en: "Ch1 Slide 40: Traditional algorithms are designed by humans; AI programs learn / are created from data directly.", zh: "Ch1 第 40 頁：傳統演算法由人類設計，AI 程式則直接從數據學習（Learn from data）。" }
  },
  {
    id: 110, chapter: "past",
    q: { en: "[Midterm Q10] AI prompt engineering mainly involves:", zh: "[上次 Midterm 真題 Q10] AI 提示工程（Prompt Engineering）主要涉及：" },
    options: [
      { en: "Writing code", zh: "編寫程式碼" },
      { en: "Giving natural language instructions", zh: "給予自然語言指令" },
      { en: "Debugging", zh: "除錯" },
      { en: "All Above", zh: "以上皆是" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 1,
    explain: { en: "Ch1 Slide 21: 'No more programming but use our natural language (English / Chinese). Tell the LLM what to generate with constraints.'", zh: "Ch1 第 21 頁：唔再直接寫 code，而係用自然語言（中/英文）向 LLM 下指令同限制條件。" }
  },
  {
    id: 111, chapter: "past",
    q: { en: "[Midterm Q11] An agent perceives its environment through:", zh: "[上次 Midterm 真題 Q11] 代理透過甚麼感知環境？" },
    options: [
      { en: "Sensors", zh: "感應器（Sensors）" },
      { en: "Actuators", zh: "執行器（Actuators）" },
      { en: "Programs", zh: "程式" },
      { en: "All Above", zh: "以上皆是" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 0,
    explain: { en: "Ch2 Slide 1: An agent perceives its environment through Sensors (Input) and acts upon it through Actuators (Output).", zh: "Ch2 第 1 頁：透過 Sensors（感應器）感知環境，透過 Actuators（執行器）採取行動。" }
  },
  {
    id: 112, chapter: "past",
    q: { en: "[Midterm Q12] In the vacuum-cleaner world, which is NOT an action?", zh: "[上次 Midterm 真題 Q12] 在吸塵機世界中，哪一項「不是」行動？（★ 經典 None Above 陷阱！）" },
    options: [
      { en: "Move left", zh: "向左移" },
      { en: "Move right", zh: "向右移" },
      { en: "Suck", zh: "吸塵" },
      { en: "All Above", zh: "以上皆是" },
      { en: "None Above", zh: "以上皆非（None Above）" }
    ],
    answer: 4,
    explain: { en: "TRAP! Ch2 Slide 3 lists Actions: Move left, Move right, Suck, Do nothing. All three (a, b, c) ARE valid actions, so the answer to 'which is NOT' is e) None Above!", zh: "老師經典陷阱！Move left、Move right、Suck 全部都係合法行動，所以問「邊個唔係」答案係 <strong>e) None Above</strong>！" }
  },
  {
    id: 113, chapter: "past",
    q: { en: "[Midterm Q13] Rationality of an agent is measured by:", zh: "[上次 Midterm 真題 Q13] 代理的理性是由甚麼來衡量的？" },
    options: [
      { en: "Path cost", zh: "路徑成本" },
      { en: "Performance measure", zh: "效能評估（Performance measure）" },
      { en: "Depth", zh: "深度" },
      { en: "All Above", zh: "以上皆是" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 1,
    explain: { en: "Ch2 Slide 6–7: We need a Performance measure P (Score = P(Result)) to judge whether the agent's outputs are rational.", zh: "Ch2 第 6–7 頁：代理係咪理性，係透過 Performance measure（效能評估 P）去評分判斷。" }
  },
  {
    id: 114, chapter: "past",
    q: { en: "[Midterm Q14] Which is NOT part of rationality items?", zh: "[上次 Midterm 真題 Q14] 以下哪一項「不是」決定理性的項目？（★ 經典 None Above 陷阱！）" },
    options: [
      { en: "Performance measure", zh: "效能評估" },
      { en: "Prior knowledge", zh: "先驗知識" },
      { en: "Percept sequence", zh: "感知序列" },
      { en: "All Above", zh: "以上皆是" },
      { en: "None Above", zh: "以上皆非（None Above）" }
    ],
    answer: 4,
    explain: { en: "TRAP! Ch2 Slide 9 lists 4 rationality items: Performance measure, Prior knowledge, Available actions, and Percept sequence. All three (a, b, c) ARE rationality items → e) None Above!", zh: "又係老師招牌陷阱！a、b、c 全部都係決定理性嘅 4 大要素之一，所以問「邊個唔係」答案係 <strong>e) None Above</strong>！" }
  },

  // ================= PROFESSOR-STYLE 5-OPTION PREDICTIONS FOR CH4–CH6 (12 MCQs) =================
  {
    id: 201, chapter: "predict",
    q: { en: "[Ch4 5-Opt Prediction] Which of the following is a drawback of Hill-Climbing search?", zh: "[Ch4 老師同款預測] 以下哪一項是爬山演算法（Hill-Climbing）的缺點？" },
    options: [
      { en: "Local maxima", zh: "局部最大值" },
      { en: "Ridges", zh: "山脊" },
      { en: "Plateaux / Shoulders", zh: "高原 / 平台" },
      { en: "All Above", zh: "以上皆是（All Above）" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 3,
    explain: { en: "Ch4 Slides 33–35 list all three (Local maxima, Ridges, Plateaux/Shoulders) as drawbacks of Hill-Climbing → d) All Above!", zh: "Ch4 第 33–35 頁列出爬山法三大缺點正正就係 Local maxima、Ridges 同 Plateaux → 選 d) All Above！" }
  },
  {
    id: 202, chapter: "predict",
    q: { en: "[Ch4 5-Opt Prediction] Which of the following is NOT true about A* search with an admissible heuristic?", zh: "[Ch4 老師同款預測] 關於使用可採納啟發函數的 A* 搜尋，以下哪項「不正確」？" },
    options: [
      { en: "It uses f(n) = g(n) + h(n)", zh: "它使用 f(n) = g(n) + h(n)" },
      { en: "It is complete and optimal", zh: "它是完備且最優的" },
      { en: "h(n) never overestimates the cost to the goal", zh: "h(n) 永遠不會高估到目標的成本" },
      { en: "All Above", zh: "以上皆是" },
      { en: "None Above", zh: "以上皆非（None Above）" }
    ],
    answer: 4,
    explain: { en: "All three statements (a, b, c) ARE true about A* with an admissible heuristic! So 'which is NOT true' → e) None Above!", zh: "陷阱題！a、b、c 全部都係啱嘅，所以問「邊句唔啱」→ 選 <strong>e) None Above</strong>！" }
  },
  {
    id: 203, chapter: "predict",
    q: { en: "[Ch4 5-Opt Prediction] In the 8-puzzle, h2 (Manhattan distance) is better than h1 (misplaced tiles) because:", zh: "[Ch4 老師同款預測] 在八數碼中，h2（曼哈頓距離）比 h1（錯位數）更好，因為：" },
    options: [
      { en: "h2 dominates h1 (h2(n) ≥ h1(n) without overestimating)", zh: "h2 支配 h1（h2 ≥ h1 且不高估）" },
      { en: "h2 gives a smaller effective branching factor b*", zh: "h2 帶來更小的有效分支因子 b*" },
      { en: "h2 expands fewer nodes in A*", zh: "h2 在 A* 中展開更少節點" },
      { en: "All Above", zh: "以上皆是（All Above）" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 3,
    explain: { en: "Ch4 Slides 18–20: h2 dominates h1, has smaller b*(h2) < b*(h1), and expands far fewer nodes → d) All Above!", zh: "Ch4 第 18–20 頁：a、b、c 全部正確 → 選 d) All Above！" }
  },
  {
    id: 204, chapter: "predict",
    q: { en: "[Ch4 5-Opt Prediction] Which operator is used in Genetic Algorithms (GA) to reproduce offspring?", zh: "[Ch4 老師同款預測] 遺傳演算法（GA）使用哪種操作來產生後代？" },
    options: [
      { en: "Crossover", zh: "交叉（Crossover）" },
      { en: "Mutation", zh: "突變（Mutation）" },
      { en: "Selection based on fitness", zh: "按適應度選擇（Selection）" },
      { en: "All Above", zh: "以上皆是（All Above）" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 3,
    explain: { en: "Ch4 Slides 43–45: GA uses Selection (by fitness), Crossover (combining two parents), and Mutation → d) All Above!", zh: "Ch4 第 43–45 頁：GA 包含 Selection、Crossover 同 Mutation → 選 d) All Above！" }
  },
  {
    id: 205, chapter: "predict",
    q: { en: "[Ch5 5-Opt Prediction] Which of the following is NOT a general-purpose heuristic used to speed up CSP backtracking?", zh: "[Ch5 老師同款預測] 以下哪一項「不是」用來加速 CSP 回溯搜尋的通用啟發式？" },
    options: [
      { en: "Minimum Remaining Values (MRV)", zh: "最小剩餘值（MRV）" },
      { en: "Degree Heuristic (DH)", zh: "度數啟發式（DH）" },
      { en: "Least-Constraining Value (LCV)", zh: "最少約束值（LCV）" },
      { en: "All Above", zh: "以上皆是" },
      { en: "None Above", zh: "以上皆非（None Above）" }
    ],
    answer: 4,
    explain: { en: "TRAP! MRV, Degree Heuristic, and LCV are ALL general-purpose CSP heuristics → e) None Above!", zh: "陷阱題！MRV、DH 同 LCV 全部都係 Ch5 教嘅 CSP 通用啟發式 → 選 <strong>e) None Above</strong>！" }
  },
  {
    id: 206, chapter: "predict",
    q: { en: "[Ch5 5-Opt Prediction] How can a unary constraint (e.g., SA ≠ green) be handled in a CSP?", zh: "[Ch5 老師同款預測] 在 CSP 中，一元約束（例如 SA ≠ green）如何處理？" },
    options: [
      { en: "Preprocessed by deleting the constrained value from the variable's domain", zh: "預處理：直接從變數值域中刪除受限的值" },
      { en: "Converted into a hypergraph", zh: "轉換成超圖" },
      { en: "Ignored during search", zh: "搜尋時忽略" },
      { en: "All Above", zh: "以上皆是" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 0,
    explain: { en: "Ch5 Slide 12: Every unary constraint can be preprocessed by deleting the forbidden value from the variable's domain, reducing O(d^n).", zh: "Ch5 第 12 頁：所有一元約束都可以預處理（直接喺值域刪走），順便縮小 O(d^n)。" }
  },
  {
    id: 207, chapter: "predict",
    q: { en: "[Ch5 5-Opt Prediction] Which property is TRUE about the Min-Conflicts heuristic for CSPs?", zh: "[Ch5 老師同款預測] 關於 CSP 的最小衝突法（Min-Conflicts），哪項描述正確？" },
    options: [
      { en: "Uses complete-state formulation", zh: "使用完整狀態定義" },
      { en: "Runtime is independent of problem size (~50 steps for million-queens)", zh: "運行時間與問題規模無關（百萬皇后平均約 50 步）" },
      { en: "Works well in dynamic environments", zh: "在動態環境中表現良好" },
      { en: "All Above", zh: "以上皆是（All Above）" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 3,
    explain: { en: "Ch5 Slides 32–34 explicitly state all three properties of Min-Conflicts → d) All Above!", zh: "Ch5 第 32–34 頁全部三點都有明確講到 → 選 d) All Above！" }
  },
  {
    id: 208, chapter: "predict",
    q: { en: "[Ch5 5-Opt Prediction] In a Tree Decomposition of a CSP, which condition must be satisfied?", zh: "[Ch5 老師同款預測] 在 CSP 的樹分解（Tree Decomposition）中，必須滿足哪個條件？" },
    options: [
      { en: "Every variable appears in at least one sub-problem", zh: "每個變數至少出現在一個子問題中" },
      { en: "Every constrained pair of variables appears together in at least one sub-problem", zh: "每對有約束的變數必須一同出現在至少一個子問題中" },
      { en: "If a variable appears in two sub-problems, it must appear in every sub-problem along the path connecting them", zh: "若同一變數出現在兩個子問題，必須出現在連接它們路徑上的每個子問題中" },
      { en: "All Above", zh: "以上皆是（All Above）" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 3,
    explain: { en: "Ch5 Slide 41 lists these exact 3 conditions for a valid Tree Decomposition → d) All Above!", zh: "Ch5 第 41 頁原文列出呢 3 個樹分解必備條件 → 選 d) All Above！" }
  },
  {
    id: 209, chapter: "predict",
    q: { en: "[Ch6 5-Opt Prediction] In the Wumpus World, which of the following is NOT one of the 5 percept elements [St, Bz, Gtr, Bp, Scr]?", zh: "[Ch6 老師同款預測] 在怪獸世界中，以下哪一項「不是」5 個感知元素之一？" },
    options: [
      { en: "Stench", zh: "臭味（Stench）" },
      { en: "Breeze", zh: "微風（Breeze）" },
      { en: "Glitter", zh: "閃光（Glitter）" },
      { en: "All Above", zh: "以上皆是" },
      { en: "None Above", zh: "以上皆非（None Above）" }
    ],
    answer: 4,
    explain: { en: "TRAP! The 5 percepts are Stench, Breeze, Glitter, Bump, Scream. All three (a, b, c) ARE percepts → e) None Above!", zh: "陷阱題！5 個感知係 Stench、Breeze、Glitter、Bump、Scream，a/b/c 全部都係 → 選 <strong>e) None Above</strong>！" }
  },
  {
    id: 210, chapter: "predict",
    q: { en: "[Ch6 5-Opt Prediction] Which of the following is a mechanism that First-Order Logic (FOL) STILL lacks?", zh: "[Ch6 老師同款預測] 以下哪一項是一階邏輯（FOL）仍然缺乏的機制？（Ch6 PPT 細節題！）" },
    options: [
      { en: "Categories / Classification", zh: "分類（Categories / Classification）" },
      { en: "Time (Temporal Logic)", zh: "時間（時序邏輯）" },
      { en: "Events", zh: "事件（Events）" },
      { en: "All Above", zh: "以上皆是（All Above）" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 3,
    explain: { en: "Ch6 'Why FOL?' slide explicitly lists 3 drawbacks of FOL: Categories/Classification, Time (Temporal Logic), and Events → d) All Above!", zh: "Ch6「Why FOL?」果頁明確寫咗 FOL 仲未內置 Categories、Time 同 Events 三樣嘢 → 選 d) All Above！" }
  },
  {
    id: 211, chapter: "predict",
    q: { en: "[Ch6 5-Opt Prediction] In First-Order Logic, which symbols are considered 'Terms'?", zh: "[Ch6 老師同款預測] 在一階邏輯（FOL）中，哪些符號屬於「項（Terms）」？" },
    options: [
      { en: "Constant symbols (e.g., peter, 1)", zh: "常數符號" },
      { en: "Variable symbols (e.g., X, Y)", zh: "變數符號" },
      { en: "Function symbols (e.g., fatherof(peter))", zh: "函數符號" },
      { en: "All Above", zh: "以上皆是（All Above）" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 3,
    explain: { en: "Ch6 'Syntax of FOL': Terms = Constant symbols, Variables, and Function symbols → d) All Above!", zh: "Ch6「Syntax of FOL」頁：Terms 包括常數、變數同函數符號 → 選 d) All Above！" }
  },
  {
    id: 212, chapter: "predict",
    q: { en: "[Ch6 5-Opt Prediction] Why does PROLOG only need the Universal quantifier (∀) and not Existential (∃)?", zh: "[Ch6 老師同款預測] 為甚麼 PROLOG 只需要全稱量詞（∀）而不需要存在量詞（∃）？" },
    options: [
      { en: "Because ∀ and ∃ are equivalent via De Morgan's rules (e.g., ∃x P ≡ ¬∀x ¬P)", zh: "因為透過德摩根定律 ∀ 同 ∃ 可以互相轉換（等價）" },
      { en: "Because ∃ cannot be written in computers", zh: "因為電腦寫不到 ∃" },
      { en: "Because PROLOG uses Propositional Logic only", zh: "因為 PROLOG 只用命題邏輯" },
      { en: "All Above", zh: "以上皆是" },
      { en: "None Above", zh: "以上皆非" }
    ],
    answer: 0,
    explain: { en: "Ch6 'Connections between ∀ and ∃': By De Morgan's rules (∀x ¬P ≡ ¬∃x P, ∃x P ≡ ¬∀x ¬P), they are equivalent, so only one quantifier is necessary (PROLOG uses ∀).", zh: "Ch6「Connections between ∀ and ∃」頁：根據德摩根定律，∀ 同 ∃ 可互相轉換，所以只需要其中一個（PROLOG 揀咗用 ∀）。" }
  }
];
