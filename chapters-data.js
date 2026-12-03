// Bilingual Study Notes & Worked Examples for Chapters 1-6
// Every item has en (English exam terminology) and zh (Beginner-friendly Traditional Chinese / Cantonese-flavored clear explanation)

window.CHAPTERS_DATA = [
  {
    id: "ch1",
    number: 1,
    badge: "Midterm Scope",
    title: {
      en: "Chapter 1: Introduction to Artificial Intelligence (AI)",
      zh: "第 1 章：人工智能導論"
    },
    subtitle: {
      en: "History, XOR Problem, 4 Definitions of AI, Turing Test, Rational Agents & Risks",
      zh: "AI 歷史、XOR 問題、AI 四大定義、圖靈測試、理性代理與 AI 風險"
    },
    examFocus: {
      en: "High-frequency MCQ: XOR nonlinearity, 4 categories of AI definitions, Turing Test vs Total Turing Test, Rational vs Humanly systems, Traditional algorithm vs AI.",
      zh: "必考重點（MCQ & 簡答）：XOR 非線性問題、AI 四大定義 2×2 表格、圖靈測試 vs 完全圖靈測試、理性系統 vs 類人系統、傳統演算法 vs AI。"
    },
    sections: [
      {
        title: {
          en: "1.1 History of AI & The Famous XOR Problem",
          zh: "1.1 AI 發展史與經典 XOR 問題"
        },
        analogy: {
          en: "Think of a single-layer Perceptron as drawing ONE straight line on paper to separate black dots from white dots. For AND and OR, one line works. For XOR, the dots sit at opposite corners—no single straight line can separate them!",
          zh: "想像單層感知器（Perceptron）就好似喺張紙上面「只可以畫一條直線」去分開黑點同白點。AND 同 OR 用一條直線就切得開；但 XOR 嘅點擺喺對角線，點畫一條直線都分唔開，呢個就係「非線性（Nonlinear）」問題！"
        },
        points: [
          {
            en: "<strong>Beginnings (1940s–1960s):</strong> 1943 Thresholded Logic Unit (McCulloch & Pitts), 1957 <em>Perceptron</em> (Rosenblatt), 1960 <em>Adaline</em> (Widrow & Hoff).",
            zh: "<strong>起步期（1940s–1960s）：</strong>1943 閾值邏輯單元（McCulloch & Pitts）、1957 <em>感知器 Perceptron</em>（Rosenblatt）、1960 <em>Adaline</em>（Widrow & Hoff）。"
          },
          {
            en: "<strong>1st Neural Winter (1969):</strong> Minsky & Papert proved single-layer perceptrons cannot solve the <strong>XOR Problem</strong> (nonlinearly separable).",
            zh: "<strong>第一次神經網絡寒冬（1969）：</strong>Minsky & Papert 證明單層感知器解決唔到 <strong>XOR 問題</strong>（非線性可分問題）。"
          },
          {
            en: "<strong>Revival (1980s–1990s):</strong> Multilayer Backpropagation (1982/1986, Rumelhart, Hinton, Williams), CNNs (1989, LeCun), LSTMs (1997, Schmidhuber).",
            zh: "<strong>復興期（1980s–1990s）：</strong>多層反向傳播 Backprop（1982/1986）、卷積神經網絡 CNN（1989, LeCun）、長短期記憶網絡 LSTM（1997, Schmidhuber）。"
          },
          {
            en: "<strong>2nd Neural Winter (1995–2000s):</strong> Support Vector Machines (<strong>SVMs</strong>, Cortes & Vapnik) became dominant.",
            zh: "<strong>第二次寒冬（1995–2000s）：</strong>支援向量機 <strong>SVM</strong>（Cortes & Vapnik）主導主流。"
          },
          {
            en: "<strong>GPU Era (2006–2012+):</strong> Deep Nets (2006), <strong>AlexNet</strong> (2012, Hinton, Krizhevsky, Sutskever) sparked the Deep Learning boom.",
            zh: "<strong>GPU 時代（2006–2012+）：</strong>深度網絡（2006）、<strong>AlexNet</strong>（2012）引爆現代深度學習浪潮。"
          }
        ],
        example: {
          title: { en: "Worked Example: Why AND/OR work but XOR fails with 1 straight line", zh: "例題解說：點解一條直線分到 AND / OR，但分唔到 XOR？" },
          en: "Plot the 4 inputs (0,0), (0,1), (1,0), (1,1) on a 2D graph:<br>• <strong>AND:</strong> Only (1,1) outputs 1. One diagonal line cleanly isolates (1,1).<br>• <strong>OR:</strong> Only (0,0) outputs 0. One line cleanly isolates (0,0).<br>• <strong>XOR:</strong> (0,1) and (1,0) output 1, while (0,0) and (1,1) output 0. Because 1s and 0s sit on opposite diagonals, you need a <strong>nonlinear boundary</strong> (or multilayer neural network).",
          zh: "將 4 個輸入點 (0,0), (0,1), (1,0), (1,1) 畫喺座標圖上：<br>• <strong>AND：</strong>只有 (1,1) 係 1，畫一條斜線就輕鬆隔開 (1,1)。<br>• <strong>OR：</strong>只有 (0,0) 係 0，畫一條斜線就輕鬆隔開 (0,0)。<br>• <strong>XOR：</strong>(0,1) 同 (1,0) 係 1，(0,0) 同 (1,1) 係 0，兩組交叉擺喺對角，一條直線絕對切唔開，必須用<strong>非線性邊界（多層神經網絡）</strong>先解決到。"
        }
      },
      {
        title: {
          en: "1.2 Two Ways to Implement AI & AI vs. Traditional Algorithms",
          zh: "1.2 實現 AI 的兩種方式 & AI vs 傳統演算法"
        },
        points: [
          {
            en: "<strong>Model-based:</strong> Use explicit mathematical equations (e.g., Gompertz, Logistic, Bertalanffy growth models).",
            zh: "<strong>基於模型（Model-based）：</strong>由人類寫死數學公式去模擬規律（例如 Gompertz、Logistic 方程）。"
          },
          {
            en: "<strong>Data-based (Statistics / Current Practice):</strong> Big Data + Machine Learning (AI) → automatically learns a Model from data.",
            zh: "<strong>基於數據（Data-based / 現代主流）：</strong>大數據（Big Data）+ 機器學習（Machine Learning）→ 直接從數據訓練出模型。"
          },
          {
            en: "<strong>Traditional Algorithm vs. AI:</strong> Traditional programs are designed by humans—<em>if humans don't understand how to solve it, no algorithm can be written</em>. AI programs learn directly from data (logical rules/trees or neural networks) and can solve problems <em>without human understanding</em> as long as data is available.",
            zh: "<strong>傳統演算法 vs AI 程式：</strong>傳統程式由人類寫邏輯，<em>如果人類自己都唔識解，就寫唔出程式</em>；AI 程式可以直接從數據學習（規則樹或神經網絡），只要有足夠數據，就算人類講唔出規則都可以解到。"
          },
          {
            en: "<strong>Programming Evolution:</strong> Assembler (Assembly → machine code) → Compiler (High-level language → machine code) → <strong>AI LLM Agent</strong> (Natural language → machine code). We still need to learn programming, focusing on ideas, creativity, and software properties.",
            zh: "<strong>編程演化（PPT 結尾重點）：</strong>組譯器 Assembler（組合語言 → 機器碼）→ 編譯器 Compiler（高階語言 → 機器碼）→ <strong>AI LLM Agent</strong>（自然語言 → 機器碼）。人類仍需學編程，但重點轉向創意、想法同軟件設計。"
          }
        ]
      },
      {
        title: {
          en: "1.3 The 4 Definitions of AI (Russell & Norvig 2×2 Matrix)",
          zh: "1.3 AI 的四大定義（必考 2×2 矩陣）"
        },
        table: {
          headers: ["", "Humanly (像人類 / Human)", "Rationally (理想理性 / Ideal)"],
          rows: [
            ["<strong>Thought (思考)</strong>", "<strong>Systems that think like humans</strong><br>像人類一樣思考（需要認知模型/腦科學）", "<strong>Systems that think rationally</strong><br>理性地思考（使用數學與邏輯推理）"],
            ["<strong>Behavior (行為)</strong>", "<strong>Systems that act like humans</strong><br>像人類一樣行動（標準：Turing Test 圖靈測試）", "<strong>Systems that act rationally</strong><br>理性地行動（核心：Rational Agent 理性代理）"]
          ]
        },
        points: [
          {
            en: "<strong>Why Humanly Systems are currently impossible:</strong> We don't have a precise <em>theory of mind</em> (we barely know how our own brains work), and humans often act <em>irrationally</em> (unreliable).",
            zh: "<strong>點解「類人系統」目前幾乎不可能：</strong>我哋冇精確嘅「心智理論（theory of mind）」，連人腦點運作都未完全搞清；而且人類經常會<em>唔理性</em>、犯錯，唔夠可靠。"
          },
          {
            en: "<strong>Why Rational Systems (Rational Agents) are preferred:</strong> Don't care whether the method mimics humans—only care about <em>correctness of the outcome</em>, usually using <strong>Maths & Logic</strong>. Reliable = mostly correct and rational.",
            zh: "<strong>點解 AI 課程主打「理性系統（理性代理）」：</strong>唔理佢係咪似人腦，只追求<em>結果正確</em>，通常用<strong>數學同邏輯</strong>去確保輸出最合理嘅行動。"
          }
        ]
      },
      {
        title: {
          en: "1.4 Turing Test vs. Total Turing Test",
          zh: "1.4 圖靈測試 vs 完全圖靈測試（高頻考題）"
        },
        points: [
          {
            en: "<strong>Turing Test (Acting Humanly):</strong> Via teletype (like WhatsApp/WeChat), if a human questioner cannot distinguish whether a computer or a human is answering, the computer passes. Requires <strong>4 Cognitive Tasks</strong>:<br>1. <em>Natural Language Processing (NLP)</em> — communicate in English/human language.<br>2. <em>Knowledge Representation</em> — store/retrieve facts effectively.<br>3. <em>Automated Reasoning</em> — use stored knowledge to deduce new answers.<br>4. <em>Machine Learning</em> — adapt and answer unseen questions.",
            zh: "<strong>圖靈測試（Turing Test）：</strong>透過文字通訊（好似 WhatsApp），如果人類發問者分唔出對面係真人定電腦，電腦就過關。需要 <strong>4 種認知能力</strong>：<br>1. <em>自然語言處理（NLP）</em>：溝通理解人類語言。<br>2. <em>知識表示（Knowledge Representation）</em>：有效儲存同提取知識。<br>3. <em>自動推理（Automated Reasoning）</em>：用已有知識推論出新答案。<br>4. <em>機器學習（Machine Learning）</em>：從對話學習，應對未見過嘅問題。"
          },
          {
            en: "<strong>Total Turing Test:</strong> Adds physical interaction with the real world, requiring <strong>2 extra abilities</strong>:<br>5. <em>Computer Vision</em> — to perceive objects (seeing).<br>6. <em>Robotics</em> — to move objects / act (arms, legs, voices).",
            zh: "<strong>完全圖靈測試（Total Turing Test）：</strong>原本嘅圖靈測試只有「大腦」，完全圖靈測試加上「身體行動」，額外需要 <strong>2 種能力</strong>：<br>5. <em>電腦視覺（Computer Vision）</em>：睇到並感知物件。<br>6. <em>機械人技術（Robotics）</em>：郁動同操作物件（手腳、聲音）。"
          }
        ]
      },
      {
        title: {
          en: "1.5 Capabilities, Risks & Job Automation",
          zh: "1.5 AI 能力限制、風險與就業衝擊"
        },
        points: [
          {
            en: "<strong>Application vs. Capability:</strong> <em>No limitation in application</em> (can replace labor-intensive jobs), but <em>limitation in capability</em> (for intelligence/knowledge-intensive jobs, humans still outperform AI).",
            zh: "<strong>應用 vs 能力：</strong><em>應用領域冇限制</em>（可取代大量勞力密集工作），但<em>能力有局限</em>（喺高智能、知識密集工作上，人類仍然比 AI 叻）。"
          },
          {
            en: "<strong>Risks of AI:</strong> Fake news generation, <strong>Adversarial attacks</strong> (putting stickers on a STOP sign fools a DNN into reading 'Speed limit 45'), <strong>Voice deepfake scams</strong> (\$243,000 CEO scam), firing/replacing workers.",
            zh: "<strong>AI 風險：</strong>自動寫假新聞、<strong>對抗攻擊</strong>（喺 STOP 路牌貼幾張貼紙就呃到深度神經網絡以為係「限速 45」）、<strong>AI 假聲詐騙</strong>（冒充 CEO 呃 24.3 萬美元）、取代人類工作。"
          },
          {
            en: "<strong>Jobs at risk:</strong> High risk = Labor-intensive (Waiters 73%, Shelf fillers 72%, basic Programmers). Low risk = Intelligence/Knowledge-intensive (Medical practitioners 18%, Teachers 20–21%, System analysts).",
            zh: "<strong>自動化風險對比：</strong>高風險＝勞力/重複性密集（侍應 73%、理貨員 72%、純寫碼 Programmer）；低風險＝知識/智能密集（醫生 18%、教師 20–21%、系統分析師 System Analyst）。"
          }
        ]
      }
    ]
  },
  {
    id: "ch2",
    number: 2,
    badge: "Midterm Scope",
    title: {
      en: "Chapter 2: Intelligent Agents",
      zh: "第 2 章：智能代理"
    },
    subtitle: {
      en: "Sensors/Actuators, Rationality, PEAS, 6 Environment Properties & 5 Agent Types",
      zh: "感應器/執行器、理性概念、PEAS、環境六大特性與五種代理架構"
    },
    examFocus: {
      en: "Guaranteed exam topics: 4 factors of rationality, PEAS description, classifying environments using the 6 pairs, and comparing the 5 types of agent programs!",
      zh: "必考王牌章節：決定理性的 4 個因素、寫出某系統的 PEAS、判斷環境屬於哪 6 組性質、比較 5 種 Agent Program 的分別！"
    },
    sections: [
      {
        title: {
          en: "2.1 What is an Agent & Why Lookup Tables Fail",
          zh: "2.1 咩係 Agent？點解唔可以用查表（Lookup Table）？"
        },
        analogy: {
          en: "An agent is a simple loop: Eyes/Ears (Sensors) take in Percepts → Brain ('?' Agent Program) decides → Hands/Wheels (Actuators) perform Actions on the Environment.",
          zh: "Agent 好似一個簡單循環：眼耳（Sensors 感應器）接收環境訊息（Percepts）→ 大腦（'?' Agent Program）思考 → 手腳（Actuators 執行器）做出行動（Actions）影響環境。"
        },
        points: [
          {
            en: "<strong>Sensors (Input / Percepts)</strong> & <strong>Actuators (Output / Actions)</strong>.",
            zh: "<strong>感應器 Sensors</strong> 負責輸入（Percepts 感知）；<strong>執行器 Actuators</strong> 負責輸出（Actions 行動）。"
          },
          {
            en: "<strong>Why a Lookup Table is infeasible:</strong> Mapping every possible percept sequence to an action creates an <em>infinite table</em>. Instead, we implement '?' using an <strong>Agent Program</strong> (algorithm/code).",
            zh: "<strong>點解唔用查表（Lookup Table）：</strong>因為歷史感知序列可以係<em>無限長</em>，張表永遠寫唔完！所以實際上必須用 <strong>Agent Program（演算法程式碼）</strong>去實現大腦 '?'。"
          }
        ]
      },
      {
        title: {
          en: "2.2 Concept of Rationality & Performance Measure",
          zh: "2.2 理性（Rationality）的 4 大要素與效能評估"
        },
        points: [
          {
            en: "<strong>Performance Measure P:</strong> <code>Score = P(Result)</code>, where <code>Result = action(Env)</code>. Designed according to the application objective. An agent is rational if its actions maximize expected performance score.",
            zh: "<strong>效能評估函數 P：</strong><code>分數 = P(結果)</code>，而 <code>結果 = 行動(環境)</code>。佢根據應用目標嚟設計，如果結果分數高，就代表個 Agent 嘅行動係合理/理性嘅。"
          },
          {
            en: "<strong>Rationality depends on 4 items (MEMORIZE!):</strong><br>1. The <strong>performance measure P</strong> defining the criterion of success.<br>2. The agent's <strong>prior knowledge</strong> of the environment.<br>3. The <strong>actions</strong> that the agent can perform.<br>4. The agent's <strong>percept sequence</strong> up to now (memory).",
            zh: "<strong>理性取決於以下 4 個要素（必背！）：</strong><br>1. 定義成功標準的<strong>效能評估 P（Performance measure）</strong><br>2. 代理對環境的<strong>先驗知識（Prior knowledge）</strong><br>3. 代理能夠執行的<strong>行動（Actions）</strong><br>4. 代理至今收到的<strong>感知序列（Percept sequence / 記憶）</strong>"
          }
        ],
        example: {
          title: { en: "Worked Example: Vacuum-Cleaner World Rationality", zh: "例題：吸塵機械人嘅理性定義" },
          en: "• <strong>P (Performance):</strong> Run 10,000 time steps; +1 point per clean square at each step → max score = 10,000 × 2 = 20,000.<br>• <strong>Prior knowledge:</strong> Geography has only 2 squares (A, B); percepts are (Location, Clean/Dirty).<br>• <strong>Actions:</strong> Left, Right, Suck, NoOp.<br>• <strong>Memory:</strong> Once both A and B are clean, perform NoOp to avoid useless moves.",
          zh: "• <strong>效能 P：</strong>行 10,000 步，每一步每有一格乾淨就加 1 分 → 滿分 = 10,000 × 2 = 20,000 分。<br>• <strong>先驗知識：</strong>地圖得 A、B 兩格；感知係（位置，乾淨/污糟）。<br>• <strong>行動：</strong>左（Left）、右（Right）、吸塵（Suck）、唔郁（NoOp）。<br>• <strong>記憶：</strong>記住兩格都吸乾淨晒就執行 NoOp。"
        }
      },
      {
        title: {
          en: "2.3 PEAS Description (Task Environment)",
          zh: "2.3 PEAS 描述法（任務環境）"
        },
        table: {
          headers: ["PEAS Component", "Meaning (中英解釋)", "Example: Automated Taxi Driver (自動駕駛的士)"],
          rows: [
            ["<strong>P</strong>erformance Measure", "Objective / scoring criteria (效能標準)", "Safe, fast, legal, comfortable trip, maximize profits, minimize fuel"],
            ["<strong>E</strong>nvironment", "External world / domain (外部環境)", "Roads, other traffic, pedestrians, stray animals, road works, customers"],
            ["<strong>A</strong>ctuators", "Output mechanisms (執行器/輸出)", "Steering, accelerator, brake, signal, horn, display"],
            ["<strong>S</strong>ensors", "Input devices (感應器/輸入)", "Cameras, sonar, speedometer, GPS, odometer, accelerometer, engine sensors, keyboard"]
          ]
        }
      },
      {
        title: {
          en: "2.4 The 6 Pairs (12 Types) of Environment Properties",
          zh: "2.4 環境的 6 對（12 種）屬性（MCQ 必考！）"
        },
        table: {
          headers: ["Property Pair (屬性對)", "Easy Side (簡單)", "Hard Side (困難)", "Quick Example (秒懂例子)"],
          rows: [
            ["<strong>1. Observable (可觀察性)</strong>", "<strong>Fully Observable:</strong> Sensors see complete state (全盤睇清)", "<strong>Partially Observable:</strong> Missing info / noise (睇唔晒)", "Chess = Fully; Poker / Taxi / Local Vacuum = Partially"],
            ["<strong>2. Deterministic (確定性)</strong>", "<strong>Deterministic:</strong> Next state 100% determined by current state + action (結果必定確定)", "<strong>Stochastic:</strong> Randomness/uncertainty; <strong>Strategic</strong> = deterministic except other agents (隨機/策略性)", "Crossword = Deterministic; Taxi/Backgammon = Stochastic; Chess/Poker = Strategic"],
            ["<strong>3. Episodic (獨立事件性)</strong>", "<strong>Episodic:</strong> Each percept-action pair is independent (今次唔影響下次)", "<strong>Sequential:</strong> Current action affects all future decisions (步步相扣)", "Part-picking robot / Image analysis = Episodic; Chess / Taxi = Sequential"],
            ["<strong>4. Static (靜態性)</strong>", "<strong>Static:</strong> World doesn't change while agent thinks (諗緊時世界唔會變)", "<strong>Dynamic:</strong> World keeps changing over time; <strong>Semi</strong> = world static, score/clock changes", "Crossword = Static; Chess with clock = Semi; Taxi = Dynamic"],
            ["<strong>5. Discrete (離散性)</strong>", "<strong>Discrete:</strong> Finite, distinct percepts & actions (有限格數/選項)", "<strong>Continuous:</strong> Real numbers, smooth range (連續數值 0~1)", "Chess / Vacuum = Discrete; Taxi / Medical diagnosis = Continuous"],
            ["<strong>6. Agents (代理數量)</strong>", "<strong>Single-agent:</strong> Only 1 agent (單人)", "<strong>Multi-agent:</strong> Competitive (競爭 e.g. Chess) or Cooperative (合作 e.g. Taxi avoiding collision)", "Crossword = Single; Chess = Competitive Multi; Taxi = Cooperative Multi"]
          ]
        }
      },
      {
        title: {
          en: "2.5 The 5 Types of Agent Programs (From Simplest to Smartest)",
          zh: "2.5 五種代理程式架構（由淺入深必背比較！）"
        },
        points: [
          {
            en: "<strong>1. Simple Reflex Agents (簡單反射代理):</strong> Uses only <em>condition-action rules</em> ('if...then...'). Fast, but narrow applications—works <strong>ONLY if the environment is fully observable</strong>.",
            zh: "<strong>1. 簡單反射代理（Simple Reflex）：</strong>只用 <em>條件-行動規則</em>（if...then...）。反應快但冇記憶，<strong>只有喺完全可觀察（Fully observable）環境先用到</strong>。"
          },
          {
            en: "<strong>2. Model-based Reflex Agents (基於模型的反射代理):</strong> Designed for <strong>partially observable</strong> worlds. Maintains an <strong>internal state (memory)</strong> using two types of knowledge: (a) <em>how the world evolves independently</em>, and (b) <em>how the agent's actions affect the world</em>.",
            zh: "<strong>2. 基於模型的反射代理（Model-based Reflex）：</strong>為<strong>部分可觀察（Partially observable）</strong>環境而設！透過維持<strong>內部狀態（記憶）</strong>追蹤睇唔到嘅部分，需要兩種知識：(a) 世界自己點演變；(b) 我嘅行動點影響世界。"
          },
          {
            en: "<strong>3. Goal-based Agents (基於目標的代理):</strong> Chooses actions by asking <em>'What will it be like if I do action A?'</em> and checking if it leads to the <strong>Goal</strong>. More flexible, but <em>less efficient</em> (many states to check).",
            zh: "<strong>3. 基於目標的代理（Goal-based）：</strong>唔只睇依家，會向前諗「如果我做 A 會點？」去達成<strong>目標（Goal）</strong>。靈活好多，但要檢查好多狀態，效率較低。"
          },
          {
            en: "<strong>4. Utility-based Agents (基於效用的代理):</strong> Goals alone only say 'success or fail'—they can't judge <em>quality</em>. A <strong>Utility function</strong> maps a state to a <em>real number</em> (degree of happiness/success). Essential when there are <strong>conflicting goals</strong> (trade-offs, e.g., Canteen: cheap but yucky vs. Hotel: expensive but delicious) or <strong>uncertain goals</strong>.",
            zh: "<strong>4. 基於效用的代理（Utility-based）：</strong>淨係「達標」唔夠（例如「食飽」係目標，但飯堂平但難食 vs 酒店好食但貴）。<strong>效用函數（Utility）</strong>將每個狀態評為一個<em>實數分數（開心程度）</em>，專門處理<strong>目標衝突（權衡取捨）</strong>同<strong>不確定性</strong>。"
          },
          {
            en: "<strong>5. Learning Agents (學習型代理):</strong> Doesn't have to be perfect immediately. Uses a <strong>Critic</strong> + <strong>Performance Standard</strong> to get feedback from the environment and adjust future decisions via machine learning.",
            zh: "<strong>5. 學習型代理（Learning Agents）：</strong>出廠時唔使即刻完美，透過 <strong>評分者（Critic）</strong>對照效能標準收集環境回饋，用機器學習不斷改進以後嘅決策。"
          }
        ]
      }
    ]
  },
  {
    id: "ch3",
    number: 3,
    badge: "Midterm Scope",
    title: {
      en: "Chapter 3: Rational Agent by Searching",
      zh: "第 3 章：透過搜尋實現理性代理"
    },
    subtitle: {
      en: "Problem Formulation, 8-Puzzle/8-Queens, Uninformed Search (BFS, UCS, DFS, DLS, IDS, Bidirectional), Repeated States & Partial Info",
      zh: "問題形式化、八數碼/八皇后、盲目搜尋演算法全比較、避免重複狀態與部分資訊搜尋"
    },
    examFocus: {
      en: "Core exam skills: 4 components of problem formulation, 5 components of a node, memorizing the Uninformed Search comparison table (Complete/Optimal/Time/Space), tracing BFS/UCS/DFS/IDS queues!",
      zh: "核心考點：問題形式化 4 要素、Node 嘅 5 個欄位、背熟 6 種盲目搜尋比較表（完備/最優/時間/空間）、手寫追蹤 BFS/UCS/DFS/IDS 隊列變化！"
    },
    sections: [
      {
        title: {
          en: "3.1 Formal Problem Formulation (4 Components) & Suitable Environments",
          zh: "3.1 正式問題形式化（4 大要素）與適用環境"
        },
        points: [
          {
            en: "<strong>4 Components of a Well-Defined Problem:</strong><br>1. <strong>Initial state</strong> (where the agent starts).<br>2. <strong>Successor functions</strong> (all possible actions; together with initial state defines the <em>state space</em>).<br>3. <strong>Goal test</strong> (checks if current state is a goal—used instead of listing states when goal is defined by a property, e.g., Chess checkmate).<br>4. <strong>Path cost function g</strong> (sum of step costs). <em>Optimal solution</em> = lowest path cost.",
            zh: "<strong>定義一個完整搜尋問題必須有 4 樣嘢（必背）：</strong><br>1. <strong>初始狀態（Initial state）</strong>：起點。<br>2. <strong>後繼函數（Successor functions）</strong>：所有可行行動，連同起點組成整個<em>狀態空間（State space）</em>。<br>3. <strong>目標測試（Goal test）</strong>：測試是否達標（點解用 test 唔列晒所有目標？好似象棋「將死對手」有太多次可能棋局，只能用性質測試）。<br>4. <strong>路徑成本函數 g（Path cost）</strong>：每步成本加總。成本最低嘅解就係<em>最優解（Optimal solution）</em>。"
          },
          {
            en: "<strong>Suitable Environments for Basic Search (Easiest type):</strong> <strong>Static, Fully observable, Discrete, Deterministic</strong>.",
            zh: "<strong>基本搜尋代理適用嘅環境（最簡單嗰種）：</strong><strong>靜態（Static）、完全可觀察（Fully observable）、離散（Discrete）、確定性（Deterministic）</strong>。"
          }
        ],
        example: {
          title: { en: "Worked Example: Why Problem Formulation Matters (8-Queens)", zh: "例題：八皇后問題 — 定義得好唔好，搜尋空間差幾百億倍！" },
          en: "• <strong>(1) Incremental Formulation:</strong> Start with empty board, add 1 queen to any empty square → State space = <code>64×63×...×57 ≈ 2<sup>48</sup> = 256 Tera</code> states (huge!).<br>• <strong>(2) Complete-State Formulation:</strong> Put 1 queen per column, move an attacked queen to a safe row → At most <code>7! = 5040 ≈ 2<sup>12</sup></code> states!<br><strong>Takeaway:</strong> Correct formulation makes a massive difference to the search space size.",
          zh: "• <strong>(1) 增量式定義（Incremental）：</strong>空棋盤開始，每次放一隻皇后去任何空格 → 狀態數 = <code>64×63×...×57 ≈ 2<sup>48</sup> = 256 萬億</code>（爆機！）。<br>• <strong>(2) 完整狀態定義（Complete-State）：</strong>每行放一隻，只移動受攻擊嘅皇后 → 最多得 <code>7! = 5040 ≈ 2<sup>12</sup></code> 個狀態！<br><strong>結論：</strong>問題形式化（Formulation）設計得好，可以大幅縮細搜尋空間。"
        }
      },
      {
        title: {
          en: "3.2 Search Tree Terms, Node Structure & 4 Evaluation Criteria",
          zh: "3.2 搜尋樹術語、節點結構與 4 大評估標準"
        },
        points: [
          {
            en: "<strong>Fringe (Frontier):</strong> The set of all <em>unexpanded leaf nodes</em>, organized in a <strong>Queue</strong>.",
            zh: "<strong>Fringe（邊界/待擴展集合）：</strong>所有「未擴展嘅葉節點」，全部搜尋演算法都係用 <strong>Queue（隊列）</strong>嚟管理 Fringe。"
          },
          {
            en: "<strong>5 Components of a Node:</strong> <code>STATE</code>, <code>PARENT-NODE</code>, <code>ACTION</code>, <code>PATH-COST g(n)</code>, <code>DEPTH</code>.",
            zh: "<strong>一個節點（Node）嘅 5 個組成部分：</strong>狀態 <code>STATE</code>、父節點 <code>PARENT-NODE</code>、行動 <code>ACTION</code>、路徑成本 <code>g(n)</code>、深度 <code>DEPTH</code>。"
          },
          {
            en: "<strong>4 Evaluation Criteria:</strong> <strong>Completeness</strong> (guaranteed to find a solution if one exists?), <strong>Optimality</strong> (finds the lowest-cost solution?), <strong>Time complexity</strong> (nodes generated), <strong>Space complexity</strong> (max nodes in memory). Symbols: <code>b</code> = branching factor, <code>d</code> = depth of shallowest goal, <code>m</code> = max depth of tree, <code>l</code> = depth limit.",
            zh: "<strong>評估搜尋策略 4 大指標：</strong><strong>完備性（Completeness）</strong>（保證搵到解？）、<strong>最優性（Optimality）</strong>（保證最平/最好？）、<strong>時間複雜度</strong>、<strong>空間複雜度（記憶體）</strong>。符號：<code>b</code>＝分支因子、<code>d</code>＝最淺解深度、<code>m</code>＝樹最大深度、<code>l</code>＝深度限制。"
          }
        ]
      },
      {
        title: {
          en: "3.3 Uninformed (Blind) Search Strategies — Master Comparison Table",
          zh: "3.3 盲目搜尋（無資訊搜尋）全比較表（必背！）"
        },
        analogy: {
          en: "Uninformed search searches blindly—it has NO clue how close a node is to the goal! BFS expands layer by layer (uses tons of RAM); DFS dives deep down one branch (low RAM, might loop forever); IDS is the best of both worlds!",
          zh: "盲目搜尋（Uninformed Search）完全唔知目標仲有幾遠。BFS 逐層掃（保證最短但爆 RAM）；DFS 一條路衝到底（慳 RAM 但可能死循環搵唔到）；IDS 每次加一層深度做 DFS，兼得兩者優點！"
        },
        table: {
          headers: ["Strategy (策略)", "Queue Type", "Complete? (完備)", "Optimal? (最優)", "Time (時間)", "Space (空間)"],
          rows: [
            ["<strong>BFS</strong> (廣度優先)", "FIFO", "Yes (if b finite)", "Yes (if step costs equal)", "O(b<sup>d+1</sup>)", "O(b<sup>d+1</sup>) — Huge!"],
            ["<strong>UCS</strong> (一致成本)", "Priority (min g)", "Yes (if step ≥ ε > 0)", "<strong>Yes</strong> (no negative cost!)", "O(b<sup>⌈C*/ε⌉</sup>)", "O(b<sup>⌈C*/ε⌉</sup>)"],
            ["<strong>DFS</strong> (深度優先)", "LIFO (Stack)", "<strong>No</strong> (loops/infinite)", "<strong>No</strong>", "O(b<sup>m</sup>)", "<strong>O(bm)</strong> — Linear!"],
            ["<strong>DLS</strong> (深度受限)", "LIFO + limit l", "No (if l < d)", "No", "O(b<sup>l</sup>)", "O(bl)"],
            ["<strong>IDS</strong> (迭代深化)", "DLS l=0,1,2...", "<strong>Yes</strong> (if b finite)", "<strong>Yes</strong> (if step cost=1)", "O(b<sup>d</sup>)", "<strong>O(bd)</strong> — Linear!"],
            ["<strong>Bidirectional</strong> (雙向)", "2 queues (Start & Goal)", "Yes (if both BFS)", "Yes (if both BFS & equal cost)", "<strong>O(b<sup>d/2</sup>)</strong>", "<strong>O(b<sup>d/2</sup>)</strong>"]
          ]
        },
        points: [
          {
            en: "<strong>Iterative Lengthening Search (ILS):</strong> Iterative version of UCS using <em>path cost p</em> as the cutoff instead of depth d. Saves memory compared to UCS, but incurs substantial extra computation.",
            zh: "<strong>迭代增長搜尋（ILS）：</strong>UCS 嘅迭代版本，用<em>路徑成本 p</em> 做限制而唔係深度 d。比 UCS 慳記憶體，但重複計算成本較高。"
          },
          {
            en: "<strong>Why Bidirectional Search can be hard:</strong> Computing backward from the goal is difficult if there are huge numbers of goal states, or if actions are not reversible (inverse function <code>f<sup>-1</sup></code> doesn't exist).",
            zh: "<strong>雙向搜尋（Bidirectional）嘅難處：</strong>如果目標狀態太多，或者動作唔可逆（搵唔到逆函數 <code>f<sup>-1</sup></code>），就好難由終點反推返去。"
          }
        ],
        example: {
          title: { en: "Worked Example: Why BFS is NOT Optimal when Step Costs Differ (UCS wins)", zh: "例題：步長成本唔同時，點解 BFS 唔係最優，而 UCS 先係？" },
          en: "Suppose Start <code>S</code> has 3 paths to Goal <code>G</code>:<br>• S → A (cost 1) → G (cost 10) ⇒ total <strong>11</strong><br>• S → B (cost 5) → G (cost 5) ⇒ total <strong>10</strong><br>• S → C (cost 15) ⇒ 15<br><strong>UCS Trace:</strong> Expand S(0) → fringe {A:1, B:5, C:15} → expand lowest A(1) → fringe {B:5, G:11, C:15} → expand lowest B(5) → fringe {G:10, G:11, C:15} → expand <strong>G(10)</strong>! Even though G(11) was generated first, UCS waits and expands G(10) first! (Note: UCS fails with <em>negative</em> step costs.)",
          zh: "假設起點 <code>S</code> 去終點 <code>G</code>：<br>• S → A (1) → G (10)，總成本 <strong>11</strong><br>• S → B (5) → G (5)，總成本 <strong>10</strong><br><strong>UCS 追蹤：</strong>先擴展 S(0) → 隊列 {A:1, B:5, C:15} → 揀最平 A(1) → 生成 G(11)，隊列 {B:5, G:11, C:15} → 揀最平 B(5) → 生成 G(10)，隊列 {G:10, G:11, C:15} → 最後揀中 <strong>G(10)</strong>！雖然 G(11) 早生成，但 UCS 確保第一個「擴展」到嘅目標一定係最平。（注意：UCS 唔適用於負成本！）"
        }
      },
      {
        title: {
          en: "3.4 Avoiding Repeated States & Searching with Partial Information",
          zh: "3.4 避免重複狀態 & 部分資訊搜尋（3 大類型）"
        },
        points: [
          {
            en: "<strong>3 Ways to Avoid Repeated States (increasing difficulty):</strong><br>1. Don't return to the state you just came from (parent).<br>2. Don't create paths with cycles (check all ancestors).<br>3. Don't generate any already-generated state → use a <strong>Closed List</strong> (set storing every expanded node in <code>GRAPH-SEARCH</code>).",
            zh: "<strong>避免重複狀態 3 種方法（難度遞增）：</strong><br>1. 唔好行返上一步（拒絕同父節點相同）。<br>2. 唔好形成循環（拒絕同祖先節點相同）。<br>3. 唔好生成任何曾經生成過嘅狀態 → 用 <strong>Closed List（已探索集合）</strong>記低所有擴展過嘅節點（<code>GRAPH-SEARCH</code>）。"
          },
          {
            en: "<strong>3 Partial Information Problem Types:</strong><br>• <strong>Sensorless (Conformant):</strong> No sensors → doesn't know initial state → searches over sets of states called <strong>Belief States (信念狀態)</strong>.<br>• <strong>Contingency (Nondeterministic):</strong> Action effects are uncertain → must interleave <em>search, execute, search, execute...</em><br>• <strong>Exploration:</strong> Both states AND action effects are unknown → agent must experiment and learn (involves danger!).",
            zh: "<strong>資訊不完整嘅 3 種搜尋問題：</strong><br>• <strong>無感應器問題（Sensorless / Conformant）：</strong>唔知起點喺邊，每個動作都係將一組可能狀態變成另一組，叫做 <strong>信念狀態（Belief States）</strong>。<br>• <strong>偶發/非確定問題（Contingency）：</strong>動作結果唔確定，要「搜尋→執行→睇結果→再搜尋→再執行」交替進行。<br>• <strong>探索問題（Exploration）：</strong>狀態同動作效果都未知，要親身做實驗去學（可能有危險）。"
          }
        ]
      }
    ]
  },
  {
    id: "ch4",
    number: 4,
    badge: "Final Focus",
    title: {
      en: "Chapter 4: Informed (Heuristic) Search & Local Search",
      zh: "第 4 章：啟發式搜尋與局部搜尋"
    },
    subtitle: {
      en: "Greedy Search, A* Search, Admissibility, IDA*, 8-Puzzle Heuristics (h1/h2, Dominance), Hill-Climbing, Beam Search & Genetic Algorithms",
      zh: "貪心搜尋、A* 搜尋、可採納性、IDA*、八數碼啟發函數、爬山演算法、束搜尋與遺傳演算法"
    },
    examFocus: {
      en: "Very high exam weight! Expect A* step-by-step calculation (f=g+h), proving admissibility, h1 vs h2 Manhattan distance, Hill-Climbing 3 drawbacks, and Genetic Algorithm steps!",
      zh: "期末超高比重！必考：手算 A* 搜尋（f=g+h）、解釋咩係 Admissible、計 h1/h2 曼哈頓距離同 Dominance、爬山法三大缺點、遺傳演算法（Selection/Crossover/Mutation）！"
    },
    sections: [
      {
        title: {
          en: "4.1 Best-First Search, Greedy Search & A* Search",
          zh: "4.1 最佳優先搜尋、貪心搜尋與 A* 搜尋"
        },
        analogy: {
          en: "Imagine driving to Bucharest: UCS only looks at how far you've ALREADY driven g(n). Greedy only looks at the straight-line distance LEFT h(n) (can get trapped in dead-end roads!). A* adds BOTH: f(n) = g(n) + h(n) — balancing past cost and estimated future cost!",
          zh: "想像你揸車去目的地：UCS 只計「已經行咗幾多公里」g(n)；貪心搜尋（Greedy）只睇「直線望過去仲有幾遠」h(n)（容易衝咗入掘頭路！）；A* 將兩者相加 <strong>f(n) = g(n) + h(n)</strong>，既計已花成本又估計剩餘路程，所以又快又最優！"
        },
        table: {
          headers: ["Algorithm", "Evaluation f(n)", "Complete?", "Optimal?", "Key Idea (核心概念)"],
          rows: [
            ["<strong>Uniform-Cost (UCS)</strong>", "f(n) = g(n)", "Yes", "Yes", "Only past cost; blind to goal direction (inefficient)"],
            ["<strong>Greedy Best-First</strong>", "f(n) = h(n)", "<strong>No</strong> (can loop)", "<strong>No</strong>", "Only estimated future cost; fast ideally, POOR practically"],
            ["<strong>A* Search</strong>", "<strong>f(n) = g(n) + h(n)</strong>", "<strong>Yes</strong>", "<strong>Yes</strong> (if h is admissible)", "Combines UCS + Greedy; minimizes estimated total path cost"],
            ["<strong>IDA*</strong>", "f(n) = g(n) + h(n) cutoff", "<strong>Yes</strong>", "<strong>Yes</strong>", "Iterative Deepening + A*; solves A*'s memory problem using f-cost cutoff"]
          ]
        },
        points: [
          {
            en: "<strong>Admissible Heuristic (可採納啟發函數):</strong> <code>h(n)</code> <strong>NEVER overestimates</strong> the true cost to reach the goal (<code>h(n) ≤ h*(n)</code>). Underestimating is okay! Example: Straight-line distance <code>h<sub>SLD</sub></code> is always admissible because a straight line is the shortest possible path between two places.",
            zh: "<strong>可採納性（Admissible Heuristic）必背定義：</strong><code>h(n)</code> <strong>永遠唔可以高估</strong>由節點 n 去目標嘅真實成本（可以低估，唔可以高估！）。例如兩點間直線距離 <code>h<sub>SLD</sub></code> 一定唔會長過實際馬路，所以必定係 Admissible。"
          }
        ],
        example: {
          title: { en: "Worked Example: Romania Map — Greedy vs. A* (Arad → Bucharest)", zh: "經典例題：羅馬尼亞地圖 — Greedy vs A*（Arad 去 Bucharest）" },
          en: "<strong>Greedy (f = h<sub>SLD</sub>):</strong> Arad(366) → Sibiu(253) → Fagaras(176) → Bucharest(0). Road cost = 140 + 99 + 211 = <strong>450 km</strong> (NOT optimal!).<br><strong>A* (f = g + h<sub>SLD</sub>):</strong><br>1. Expand Arad: Sibiu (140+253=<strong>393</strong>), Timisoara (118+329=447), Zerind (75+374=449) → pick <strong>Sibiu</strong>.<br>2. Expand Sibiu: Rimnicu Vilcea (220+193=<strong>413</strong>), Fagaras (239+176=415), Oradea (291+380=671) → pick <strong>Rimnicu Vilcea</strong>.<br>3. Expand Rimnicu Vilcea: Pitesti (317+100=417), Craiova (366+160=526) → now <strong>Fagaras (415)</strong> is lowest! Expand Fagaras → Bucharest (450+0=450).<br>4. Notice A* does NOT stop at Bucharest(450) yet because <strong>Pitesti (417) &lt; 450</strong>! Expand Pitesti → <strong>Bucharest (418+0=418)</strong>! Optimal path = <strong>418 km</strong>!",
          zh: "<strong>Greedy（只睇 h）：</strong>Arad(366) → Sibiu(253) → Fagaras(176) → Bucharest(0)，實際總路程 = 140+99+211 = <strong>450 km</strong>（唔係最短！）。<br><strong>A*（計 g + h）：</strong><br>1. 擴展 Arad：Sibiu(140+253=<strong>393</strong>) 最細 → 揀 <strong>Sibiu</strong>。<br>2. 擴展 Sibiu：Rimnicu Vilcea(220+193=<strong>413</strong>) 細過 Fagaras(415) → 揀 <strong>Rimnicu Vilcea</strong>。<br>3. 擴展 Rimnicu Vilcea 得到 Pitesti(417)，呢刻隊列最細係 Fagaras(415) → 擴展 Fagaras 得到 Bucharest(450)。<br>4. <strong>關鍵！</strong>A* 唔會即刻停，因為 <strong>Pitesti(417) &lt; 450</strong>！擴展 Pitesti 得到 <strong>Bucharest(418+0=418)</strong>，成功搵出真正最優路線 <strong>418 km</strong>！"
        }
      },
      {
        title: {
          en: "4.2 Designing Good Heuristics (8-Puzzle, Dominance & Relaxed Problems)",
          zh: "4.2 點樣設計好嘅啟發函數？（八數碼、Dominance 與放鬆問題）"
        },
        points: [
          {
            en: "<strong>8-Puzzle Heuristics:</strong><br>• <code>h<sub>1</sub></code> = number of <strong>misplaced tiles</strong> (in slide example: <code>h<sub>1</sub> = 8</code>).<br>• <code>h<sub>2</sub></code> = sum of <strong>Manhattan / City-block distances</strong> (horizontal + vertical steps for each tile to its goal; in slide example: <code>h<sub>2</sub> = 3+1+2+2+2+3+3+2 = 18</code>; true cost = 26).",
            zh: "<strong>八數碼兩種啟發函數：</strong><br>• <code>h<sub>1</sub></code> = 放錯位置嘅方塊數量（PPT 例題：<code>h<sub>1</sub> = 8</code>）。<br>• <code>h<sub>2</sub></code> = <strong>曼哈頓距離（Manhattan / City-block distance）</strong>總和，即每塊拼圖橫行+直行去目標位嘅步數（PPT 例題：<code>h<sub>2</sub> = 18</code>，真實步數係 26）。"
          },
          {
            en: "<strong>Effective Branching Factor b*:</strong> Defined by <code>N = 1 + b* + (b*)<sup>2</sup> + ... + (b*)<sup>d</sup></code>. Smaller <code>b*</code> (closer to 1) = better heuristic (fewer nodes expanded).",
            zh: "<strong>有效分支因子 b*：</strong>用公式 <code>N = 1 + b* + (b*)<sup>2</sup> + ... + (b*)<sup>d</sup></code> 衡量。<code>b*</code> 越接近 1 代表啟發函數越準、搜尋樹越細。"
          },
          {
            en: "<strong>Dominance (支配性):</strong> <code>h<sub>2</sub></code> dominates <code>h<sub>1</sub></code> if <code>h<sub>2</sub>(n) ≥ h<sub>1</sub>(n)</code> for every node <code>n</code> (and both are admissible). <strong>Rule:</strong> Always choose the higher admissible heuristic! If neither dominates, use <code>h(n) = max(h<sub>1</sub>(n), ..., h<sub>m</sub>(n))</code>.",
            zh: "<strong>支配性（Dominance）：</strong>如果對所有節點都有 <code>h<sub>2</sub>(n) ≥ h<sub>1</sub>(n)</code>（而且都唔高估），就話 <code>h<sub>2</sub></code> 支配 <code>h<sub>1</sub></code>。<strong>黃金法則：</strong>只要唔高估，數值越高嘅 h 越好！唔知邊個好就取 <code>max(h<sub>1</sub>, ..., h<sub>m</sub>)</code>。"
          },
          {
            en: "<strong>Inventing Admissible Heuristics via Relaxed Problems:</strong> Remove restrictions from the original rules! E.g. 8-puzzle original rule: 'move A→B if adjacent AND B is blank'. Drop 'B is blank' → exact solution gives <code>h<sub>2</sub></code> (Manhattan); drop both → gives <code>h<sub>1</sub></code> (Misplaced tiles). Also can use <em>subproblems</em> (e.g., solve only 4 tiles).",
            zh: "<strong>用「放鬆問題（Relaxed Problem）」發明啟發函數：</strong>減少原本規則嘅限制！八數碼原規則「相鄰且目標格係空位」，如果取消「空位」限制 → 最短步數就係 <code>h<sub>2</sub></code>；兩個限制都取消 → 就係 <code>h<sub>1</sub></code>。另外亦可以用<em>子問題（Subproblem）</em>成本做下界。"
          }
        ]
      },
      {
        title: {
          en: "4.3 Local Search: Hill-Climbing, Beam Search & Genetic Algorithms",
          zh: "4.3 局部搜尋：爬山演算法、束搜尋與遺傳演算法"
        },
        analogy: {
          en: "In 8-Queens, nobody cares HOW you moved the queens—only the final board matters! Local search keeps only the current state (constant memory O(1)) and tries to climb uphill on the 'objective landscape' like climbing a mountain in thick fog.",
          zh: "好似八皇后問題，冇人理你點樣一步步擺上去，只要最後個棋盤唔互相攻擊就得！局部搜尋只記住「當前狀態」（極慳記憶體），就好似喺大霧入面行山，淨係向高處爬。"
        },
        points: [
          {
            en: "<strong>Local Search Properties:</strong> Constant memory, good for large/continuous optimization problems. Theoretically <em>incomplete & not optimal</em>, but works well practically.",
            zh: "<strong>局部搜尋特點：</strong>只需常數記憶體，適合超大或連續優化問題。理論上<em>唔完備亦唔最優</em>，但實際效果好好。"
          },
          {
            en: "<strong>Hill-Climbing (Greedy Local Search) — 3 Drawbacks (必考!):</strong><br>1. <strong>Local Maxima (局部最大值):</strong> Gets stuck on a smaller peak lower than the global maximum.<br>2. <strong>Ridges (山脊):</strong> Narrow rising ridge where grid moves oscillate side-to-side, making little progress.<br>3. <strong>Plateaux / Shoulders (高原/平台):</strong> Flat area where all neighbors have equal value, so it gets stuck.<br><em>Fix:</em> <strong>Random-Restart Hill-Climbing (RRHC)</strong> — restart from multiple random initial states and save the best.",
            zh: "<strong>爬山演算法（Hill-Climbing）三大缺點（必考！）：</strong><br>1. <strong>局部最大值（Local Maxima）：</strong>爬咗上個小山丘頂，以為係最高峰就停咗。<br>2. <strong>山脊（Ridges）：</strong>斜上嘅山脊，但移動方向只得上下左右，導致左右搖擺行極都唔上。<br>3. <strong>高原/平台（Plateaux / Shoulder）：</strong>平地周圍高度一樣，唔知行邊面好就卡死。<br><em>解決方法：</em><strong>隨機重啟爬山法（RRHC）</strong>，隨機揀多幾個起點重新爬，保留最好結果。"
          },
          {
            en: "<strong>Local Beam Search vs. RRHC:</strong> Keeps <code>k</code> states simultaneously, generates all <code>m×k</code> successors, and picks the best <code>k</code> <em>collaboratively</em> (unlike RRHC's independent runs). <strong>Stochastic Beam Search</strong> picks <code>k</code> successors randomly (weighted by goodness) to keep diversity.",
            zh: "<strong>局部束搜尋（Local Beam Search）vs RRHC：</strong>同時維持 <code>k</code> 個狀態，生成 <code>m×k</code> 個後繼再<strong>合作</strong>揀最好嘅 <code>k</code> 個（RRHC 係各自獨立跑，唔溝通）。<strong>隨機束搜尋</strong>則按機率隨機揀 <code>k</code> 個。"
          },
          {
            en: "<strong>Genetic Algorithms (GA 遺傳演算法):</strong> Variant of stochastic beam search where offspring combine <em>two</em> parent states!<br>Steps: 1. <strong>Initial Population</strong> (k individuals encoded as strings, e.g., <code>24748552</code>) → 2. <strong>Fitness Function</strong> (score each) → 3. <strong>Selection</strong> (probabilistic by fitness) → 4. <strong>Crossover (交叉)</strong> (split & swap two parents at random point) → 5. <strong>Mutation (突變)</strong> (random small change with low probability).",
            zh: "<strong>遺傳演算法（GA）：</strong>隨機束搜尋嘅變體，透過「結合兩個父代」產生後代！<br>步驟：1. <strong>初始種群</strong>（將狀態編成字串如 <code>24748552</code>）→ 2. <strong>適應度函數（Fitness）</strong>評分 → 3. <strong>選擇（Selection）</strong>（高分有更大機率被選中）→ 4. <strong>交叉（Crossover）</strong>（隨機切點交換基因）→ 5. <strong>突變（Mutation）</strong>（細機率隨機改一位）。"
          }
        ],
        example: {
          title: { en: "Worked Example: Genetic Algorithm Fitness & Crossover (8-Queens Slide)", zh: "例題：遺傳演算法實算（PPT 第 45 頁）" },
          en: "4 individuals have fitness scores (non-attacking queen pairs, max 28): <code>24, 23, 20, 11</code>. Total = <code>78</code>.<br>• Selection probabilities: 24/78 = <strong>31%</strong>, 23/78 = <strong>29%</strong>, 20/78 = <strong>26%</strong>, 11/78 = <strong>14%</strong>.<br>• Parents <code>327|52411</code> and <code>247|48552</code> crossover after position 3 → offspring <code>32748552</code> and <code>24752411</code>.<br>• Mutation randomly changes one digit (e.g., <code>32748552</code> → <code>32748<strong>1</strong>52</code>).",
          zh: "4 個個體嘅適應度分數（互不攻擊皇后對數，滿分 28）係 <code>24, 23, 20, 11</code>，總和 = <code>78</code>。<br>• 被選中機率：24/78 = <strong>31%</strong>、23/78 = <strong>29%</strong>、20/78 = <strong>26%</strong>、11/78 = <strong>14%</strong>。<br>• 父代 <code>327|52411</code> 同 <code>247|48552</code> 喺第 3 位交叉 → 產生子代 <code>32748552</code> 同 <code>24752411</code>。<br>• 突變隨機改其中一個數字（例如 <code>32748552</code> → <code>32748<strong>1</strong>52</code>）。"
        }
      }
    ]
  },
  {
    id: "ch5",
    number: 5,
    badge: "Final Focus",
    title: {
      en: "Chapter 5: Constraint Satisfaction Problems (CSP)",
      zh: "第 5 章：約束滿足問題（CSP）"
    },
    subtitle: {
      en: "Variables/Domains/Constraints, Map Coloring, MRV, Degree Heuristic, LCV, Forward Checking, Arc Consistency, Min-Conflicts & Tree Structure",
      zh: "變數/值域/約束、地圖填色、MRV/DH/LCV 啟發式、前向檢查、弧一致性、最小衝突法與樹狀結構"
    },
    examFocus: {
      en: "Huge exam favorite! Know how to apply MRV, Degree Heuristic, LCV, Forward Checking, and Arc Consistency on Australia Map Coloring, plus why AC catches conflicts FC misses!",
      zh: "期末必出大題/選擇題！一定要識喺澳洲地圖填色上用 MRV、DH、LCV、Forward Checking、Arc Consistency，特別係「點解 AC 捉到 FC 捉唔到嘅衝突」！"
    },
    sections: [
      {
        title: {
          en: "5.1 CSP Basics, Types of Constraints & Complexity",
          zh: "5.1 CSP 基本定義、約束類型與複雜度"
        },
        analogy: {
          en: "In Ch3–4, every problem needed its own custom heuristic (like h_SLD). CSP puts all problems into ONE standard box: Variables X, Domains D, Constraints C—so general-purpose algorithms can solve Sudoku, Map Coloring, and Scheduling automatically!",
          zh: "第 3–4 章每個問題都要度身訂造啟發函數；CSP 將所有問題統一標準化為「變數 X + 可選值域 D + 限制條件 C」，咁通用演算法就可以一次過搞掂地圖填色、數獨、排班表！"
        },
        points: [
          {
            en: "<strong>Formal Definition ⟨X, C⟩:</strong> Variables <code>X<sub>1</sub>...X<sub>n</sub></code>, each with nonempty domain <code>D<sub>i</sub></code>; Constraints <code>C<sub>1</sub>...C<sub>m</sub></code>.<br>• <strong>Consistent assignment:</strong> Violates no constraints.<br>• <strong>Complete assignment:</strong> Every variable has a value.<br>• <strong>Solution:</strong> Complete + Consistent assignment.",
            zh: "<strong>正式定義 ⟨X, C⟩：</strong>一組變數 <code>X<sub>1</sub>...X<sub>n</sub></code>（各有非空值域 <code>D<sub>i</sub></code>）同一組約束 <code>C<sub>1</sub>...C<sub>m</sub></code>。<br>• <strong>一致賦值（Consistent）：</strong>無違反任何約束。<br>• <strong>完整賦值（Complete）：</strong>所有變數都已賦值。<br>• <strong>解（Solution）：</strong>同時滿足「完整 + 一致」。"
          },
          {
            en: "<strong>Complexity:</strong> With <code>n</code> variables and max domain size <code>d</code>, total assignments = <code>O(d<sup>n</sup>)</code> (e.g., Australia Map Coloring: 7 regions, 3 colors → <code>3<sup>7</sup> = 2,187</code>). Because every solution is at depth <code>n</code>, <strong>DFS / Backtracking is complete</strong> for CSP!",
            zh: "<strong>複雜度：</strong>有 <code>n</code> 個變數、每個最多 <code>d</code> 個值，總組合數係 <code>O(d<sup>n</sup>)</code>（澳洲地圖 = <code>3<sup>7</sup></code>）。因為所有解必定喺第 <code>n</code> 層，所以 <strong>DFS（回溯法）喺 CSP 係完備（Complete）嘅</strong>！"
          },
          {
            en: "<strong>3 Types of Constraints:</strong><br>• <strong>Unary (一元):</strong> 1 variable (e.g., <code>SA ≠ green</code>) → <em>preprocess</em> by deleting from domain.<br>• <strong>Binary (二元):</strong> 2 variables (e.g., <code>SA ≠ NSW</code>) → drawn as a <strong>Constraint Graph (N, A)</strong>.<br>• <strong>Higher-order (高階):</strong> 3+ variables → needs a <strong>Hypergraph</strong> (e.g., Cryptarithmetic <code>TWO + TWO = FOUR</code> with <code>Alldiff(F,T,U,W,R,O)</code>).",
            zh: "<strong>3 種約束類型：</strong><br>• <strong>一元約束（Unary）：</strong>涉及 1 個變數（如 <code>SA ≠ green</code>）→ 搜尋前直接<em>預處理</em>喺值域刪走。<br>• <strong>二元約束（Binary）：</strong>涉及 2 個變數（如 <code>SA ≠ NSW</code>）→ 可畫成<strong>約束圖（Constraint Graph）</strong>。<br>• <strong>高階約束（Higher-order）：</strong>涉及 3 個或以上變數 → 要用<strong>超圖（Hypergraph）</strong>（例如字謎 <code>TWO+TWO=FOUR</code> 嘅 <code>Alldiff</code>）。"
          }
        ]
      },
      {
        title: {
          en: "5.2 General-Purpose Heuristics: MRV, Degree Heuristic & LCV",
          zh: "5.2 三大通用啟發式：MRV、Degree Heuristic、LCV（必考！）"
        },
        table: {
          headers: ["Heuristic (啟發式)", "What it picks (揀咩)", "Rule (規則)", "Australia Map Example (澳洲地圖例題)"],
          rows: [
            ["<strong>MRV</strong><br>(Minimum Remaining Values / Fail-first)", "Next <strong>Variable</strong>", "Pick variable with <strong>fewest legal values</strong> left. Detects failure immediately!", "Given WA=red, NT=green: SA has <strong>1</strong> choice {blue}, Q has 2 {red,blue} → pick <strong>SA</strong>!"],
            ["<strong>Degree Heuristic (DH)</strong>", "Next <strong>Variable</strong> (Tie-breaker / 1st step)", "Pick variable with <strong>most constraints on unassigned neighbors</strong>.", "At start all have 3 colors (MRV ties): <strong>SA</strong> has degree 5 (highest), T has 0 → pick <strong>SA</strong>!"],
            ["<strong>LCV</strong><br>(Least-Constraining Value)", "<strong>Value</strong> order for chosen variable", "Pick value that <strong>rules out fewest choices</strong> for neighbors (max flexibility).", "Given WA=red, NT=green, choosing for Q: Q=blue leaves SA with 0 values; Q=red leaves SA={blue} → pick <strong>Q=red</strong>!"]
          ]
        }
      },
      {
        title: {
          en: "5.3 Constraint Propagation: Forward Checking (FC) vs. Arc Consistency (AC)",
          zh: "5.3 約束傳播：前向檢查（FC）vs 弧一致性（AC）"
        },
        points: [
          {
            en: "<strong>Forward Checking (FC):</strong> Whenever variable <code>X</code> is assigned, delete inconsistent values from the domains of all unassigned neighbors <code>Y</code>. If any neighbor's domain becomes empty <code>{}</code>, backtrack immediately! Pairs naturally with MRV.",
            zh: "<strong>前向檢查（FC）：</strong>每當幫 <code>X</code> 填色，即刻喺所有相鄰未填色變數 <code>Y</code> 嘅值域刪走衝突顏色。一旦任何鄰居值域變空 <code>{}</code> 就即刻回溯！同 MRV 係絕配。"
          },
          {
            en: "<strong>Limitation of FC → Why we need Arc Consistency (AC):</strong> FC only checks from assigned variables to their neighbors—it does NOT check constraints <em>between</em> unassigned neighbors!",
            zh: "<strong>FC 嘅盲點 → 點解要弧一致性（AC）：</strong>FC 只向鄰居刪值，唔會檢查「兩個未填色鄰居之間」係咪已經撞死！"
          },
          {
            en: "<strong>Arc Consistency (AC) Definition:</strong> Directed arc <code>(X, Y)</code> is consistent iff for <strong>every</strong> value <code>x ∈ Dom(X)</code>, there exists <strong>some</strong> value <code>y ∈ Dom(Y)</code> consistent with <code>x</code>. Stronger than FC; applied repeatedly until no inconsistencies remain.",
            zh: "<strong>弧一致性（AC）定義：</strong>有向弧 <code>(X, Y)</code> 一致，意思係對於 <code>Dom(X)</code> 入面嘅<strong>每一個</strong>值 <code>x</code>，喺 <code>Dom(Y)</code> 都至少搵到<strong>一個</strong>唔衝突嘅值 <code>y</code>。比 FC 更強，重複執行直到冇衝突。"
          },
          {
            en: "<strong>Higher-order <code>Alldiff</code> Heuristic:</strong> If <code>m</code> variables share only <code>n</code> distinct values and <code>m &gt; n</code>, the constraint is impossible! (E.g., WA=red, NSW=red → NT, SA, Q are 3 variables with only 2 colors {G, B} → instant violation!).",
            zh: "<strong>高階 <code>Alldiff</code> 快速檢查：</strong>如果 <code>m</code> 個變數只剩 <code>n</code> 個唔同嘅可選值，而 <code>m &gt; n</code>，就即刻判死！（例如 WA=紅, NSW=紅 → NT, SA, Q 三個格得返 {綠, 藍} 兩隻色 → 即刻衝突！）。"
          }
        ],
        example: {
          title: { en: "Worked Example: FC Misses What AC Catches!", zh: "經典例題：FC 睇唔到，但 AC 即刻捉到嘅衝突！" },
          en: "Suppose <code>WA = red</code> and <code>Q = green</code>.<br>• <strong>After FC:</strong> <code>Dom(NT) = {blue}</code> and <code>Dom(SA) = {blue}</code>. Both are nonempty, so FC thinks everything is still fine!<br>• <strong>With AC:</strong> Checks arc <code>(SA, NT)</code>. For <code>SA = blue</code>, is there any valid color in <code>Dom(NT) = {blue}</code>? <strong>NO!</strong> AC deletes blue from SA → <code>Dom(SA) = {}</code> → detects failure immediately!",
          zh: "假設填咗 <code>WA = 紅</code> 同 <code>Q = 綠</code>。<br>• <strong>FC 結果：</strong><code>Dom(NT) = {藍}</code>，<code>Dom(SA) = {藍}</code>。兩格都仲有色揀，所以 FC 唔覺有問題！<br>• <strong>AC 檢查：</strong>檢查弧 <code>(SA, NT)</code>，當 SA 揀藍時，NT 得返藍，必然撞色！AC 即刻將藍由 SA 刪走 → <code>Dom(SA) = {}</code> → 提早捉到死路！"
        }
      },
      {
        title: {
          en: "5.4 Local Search (Min-Conflicts) & Problem Structure",
          zh: "5.4 局部搜尋（最小衝突法）與問題結構分解"
        },
        points: [
          {
            en: "<strong>Min-Conflicts Heuristic:</strong> Uses complete-state formulation. Randomly pick a conflicted variable, change its value to the one causing the <strong>minimum number of conflicts</strong>. Amazingly, runtime is <em>independent of problem size</em>—solves even <strong>1,000,000-Queens in ~50 steps on average</strong>! Also great for dynamic environments.",
            zh: "<strong>最小衝突法（Min-Conflicts）：</strong>一開始全部變數亂填，每次隨機揀一個有衝突嘅變數，改做「衝突數最少」嘅值。超神奇：運行時間<em>同問題規模無關</em>，連 <strong>100 萬皇后問題平均都只需 50 步</strong>！而且好適合動態環境。"
          },
          {
            en: "<strong>Divide & Conquer (Independent Subproblems):</strong> In Australia, Tasmania (<code>T</code>) has no links. Splitting a CSP of <code>n</code> variables into subproblems of size <code>c</code> drops complexity from exponential <code>O(d<sup>n</sup>)</code> to linear <code>O(d<sup>c</sup> · n/c)</code>!",
            zh: "<strong>獨立子問題（Divide & Conquer）：</strong>例如澳洲地圖入面塔斯曼尼亞 <code>T</code> 同大陸冇相連，獨立分開解可將複雜度由指數級 <code>O(d<sup>n</sup>)</code> 降到線性 <code>O(d<sup>c</sup> · n/c)</code>！"
          },
          {
            en: "<strong>Tree-Structured CSP & Reducing Graph to Tree:</strong> Any tree-structured CSP can be solved in <em>linear time</em>. Two ways to turn a general graph into a tree:<br>1. <strong>Removing nodes (Cutset):</strong> Fix a variable (e.g., fix <code>SA</code> and delete its value from neighbors) → remaining graph is a tree!<br>2. <strong>Combining nodes (Tree Decomposition):</strong> Group variables into <em>mega-variables</em> (e.g., <code>{WA, SA, NT}</code>) obeying 3 rules: every variable appears in ≥1 bag, every constrained pair appears together in ≥1 bag, and bags containing the same variable form a connected path.",
            zh: "<strong>樹狀 CSP 與將圖化為樹：</strong>樹狀約束圖可以喺<em>線性時間</em>內解完！將普通圖變做樹有兩招：<br>1. <strong>移除節點（Removing nodes）：</strong>先固定某關鍵節點（如固定 <code>SA</code> 並刪走鄰居衝突色），剩低就變樹！<br>2. <strong>合併節點（Tree Decomposition）：</strong>將幾個變數打包做<em>超級變數（Mega-variable）</em>（如 <code>{WA, SA, NT}</code>），滿足 3 條件：每個變數至少出現一次、有約束嘅變數對要一齊出現、同一變數出現嘅包要連成一線。"
          }
        ]
      }
    ]
  },
  {
    id: "ch6",
    number: 6,
    badge: "★ 40% Essay Chapter!",
    title: {
      en: "Chapter 6: Logical Agents (PL vs. FOL)",
      zh: "第 6 章：邏輯代理（必考 40% 大題！）"
    },
    subtitle: {
      en: "KB Agent (TELL/ASK), Wumpus World, Propositional Logic (PL), Inference Rules, First-Order Logic (FOL), Quantifiers & Why FOL Wins",
      zh: "知識庫代理（TELL/ASK）、怪獸世界、命題邏輯（PL）、推理規則、一階邏輯（FOL）、量詞陷阱與點解 FOL 更適合 AI"
    },
    examFocus: {
      en: "★ DIRECT EXAM ESSAY (40% / 15 mins): (a) Differences between Propositional Logic & First-Order Logic (20%); (b) Why FOL is more suitable for building intelligent logical agents (20%). See the Essay Hub tab for the full 40/40 model answer!",
      zh: "★ 必考 40% 大題（限時 15 分鐘）：(a) 解釋命題邏輯同第一階邏輯嘅分別（20%）；(b) 點解一階邏輯更適合建立智能邏輯代理（20%）。記住去「大題滿分攻略」Tab 睇完整滿分範文！"
    },
    sections: [
      {
        title: {
          en: "6.1 Knowledge-Based (KB) Agents & The Wumpus World",
          zh: "6.1 知識庫代理（KB Agent）與怪獸世界（Wumpus World）"
        },
        analogy: {
          en: "Why isn't searching (Ch3–4) enough? In a dark maze (partially observable), your sensors can't see around corners! A Logical Agent acts like Sherlock Holmes: it stores clues in its Knowledge Base (TELL) and deduces hidden dangers (ASK) using an Inference Engine.",
          zh: "點解淨係搜尋（Ch3–4）唔夠？因為喺黑暗迷宮（部分可觀察環境），你睇唔到轉角後面係咩！邏輯代理就好似福爾摩斯：將線索存入知識庫（TELL），再用推理引擎（Inference Engine）推導出睇唔到嘅真相（ASK）。"
        },
        points: [
          {
            en: "<strong>Core Components of a KB Agent:</strong><br>• <strong>Knowledge Base (KB):</strong> Memory storing facts/rules as <em>logical sentences</em>.<br>• <strong>TELL:</strong> Adds new percepts/sentences to KB.<br>• <strong>ASK:</strong> Queries KB to decide what action to take.<br>• <strong>Inference Engine:</strong> Derives new facts/answers from existing sentences in KB.",
            zh: "<strong>知識庫代理核心組件：</strong><br>• <strong>知識庫（KB）：</strong>用<em>邏輯語句（Sentences）</em>儲存關於世界嘅事實同規則。<br>• <strong>TELL：</strong>將新感知到嘅事實加入 KB。<br>• <strong>ASK：</strong>向 KB 提問應該做咩行動。<br>• <strong>推理引擎（Inference Engine）：</strong>根據 KB 已有語句，推導出新結論去回答 ASK。"
          },
          {
            en: "<strong>Wumpus World PEAS:</strong><br>• <strong>P:</strong> +1000 Gold, -1000 Pit/Wumpus, -1 per action, -10 Shoot arrow.<br>• <strong>E:</strong> 4×4 grid, start [1,1] facing right, 1 Wumpus, 1 Gold, Pits with prob 0.2.<br>• <strong>A:</strong> Forward, TurnLeft, TurnRight, Grab, Shoot (1 arrow).<br>• <strong>S:</strong> 5-element vector <code>[Stench, Breeze, Glitter, Bump, Scream]</code>. Partially observable & contingent!",
            zh: "<strong>怪獸世界（Wumpus World）PEAS：</strong><br>• <strong>P：</strong>拎金 +1000、跌落坑/俾怪獸食 -1000、每步 -1、射箭 -10。<br>• <strong>E：</strong>4×4 格，起點 [1,1] 面向右，每格（除 [1,1]）有 0.2 機率係深坑（Pit）。<br>• <strong>A：</strong>前進、左轉、右轉、抓取（Grab）、射箭（Shoot，得 1 支箭）。<br>• <strong>S：</strong>5 維感知向量 <code>[臭味 Stench, 微風 Breeze, 閃光 Glitter, 撞牆 Bump, 尖叫 Scream]</code>。"
          }
        ],
        example: {
          title: { en: "Worked Example: How Sherlock-Agent Solves Wumpus World Logically", zh: "例題：邏輯代理點樣喺 Wumpus World 推理出安全路線？" },
          en: "1. Start at <code>[1,1]</code>: No Stench, No Breeze → <code>[1,2]</code> and <code>[2,1]</code> are <strong>OK (Safe)</strong>.<br>2. Move to <code>[2,1]</code>: Feels <strong>Breeze</strong> → Pit must be in <code>[2,2]</code> OR <code>[3,1]</code> (marks both <code>P?</code>). Too risky, go back to <code>[1,1]</code>.<br>3. Move to <code>[1,2]</code>: Smells <strong>Stench</strong>, but <strong>NO Breeze</strong>! Because no breeze at [1,2], <code>[2,2]</code> CANNOT have a pit! Since [2,1] had a breeze and [2,2] has no pit → <strong><code>[3,1]</code> MUST be a Pit (P!)</strong>. And since [2,1] had no stench, [2,2] has no Wumpus → <strong><code>[1,3]</code> MUST be the Wumpus (W!)</strong>!<br>4. Now <code>[2,2]</code> is proven <strong>OK</strong> → Agent moves safely to <code>[2,2]</code> → <code>[2,3]</code> → sees Glitter → <strong>Grab Gold</strong>!",
          zh: "1. 起點 <code>[1,1]</code>：無風無臭 → 鄰格 <code>[1,2]</code> 同 <code>[2,1]</code> 一定 <strong>安全（OK）</strong>。<br>2. 行去 <code>[2,1]</code>：感覺到<strong>微風（Breeze）</strong>→ <code>[2,2]</code> 或 <code>[3,1]</code> 有坑（標記 <code>P?</code>），唔敢亂行，退返 <code>[1,1]</code>。<br>3. 行去 <code>[1,2]</code>：聞到<strong>臭味（Stench）</strong>，但<strong>無微風</strong>！既然 [1,2] 無風，即係 <code>[2,2]</code> 一定無坑！結合之前 [2,1] 有風 → <strong>推導出 <code>[3,1]</code> 必然係深坑（P!）</strong>！而且 [2,1] 無臭味，即 [2,2] 無怪獸 → <strong>推導出 <code>[1,3]</code> 必然係怪獸（W!）</strong>！<br>4. 證明 <code>[2,2]</code> 完全安全 → 安心行去 <code>[2,2]</code> → <code>[2,3]</code> 見到閃光 → <strong>拎金成功</strong>！"
        }
      },
      {
        title: {
          en: "6.2 Propositional Logic (PL): Syntax, Semantics, Inference & Limitations",
          zh: "6.2 命題邏輯（PL）：語法、語意、推理規則與致命缺點"
        },
        points: [
          {
            en: "<strong>Syntax:</strong> Proposition = a <strong>Boolean variable</strong> (<code>True</code> or <code>False</code>). Atomic sentences (<code>P, Q</code>) combined by 5 connectives: <code>¬</code> (NOT), <code>∧</code> (AND), <code>∨</code> (OR), <code>⇒</code> (IF-THEN), <code>⇔</code> (IFF).",
            zh: "<strong>語法（Syntax）：</strong>每個命題只係一個 <strong>布爾變數（True / False）</strong>。用 5 個連接詞組合：<code>¬</code>（非）、<code>∧</code>（且）、<code>∨</code>（或）、<code>⇒</code>（蘊含/如果則）、<code>⇔</code>（雙向/若且唯若）。"
          },
          {
            en: "<strong>Semantics (Truth Table) Problem:</strong> With <code>n</code> symbols, a truth table has <strong>2<sup>n</sup> rows</strong> → <code>O(2<sup>n</sup>)</code> exponential time & memory! (Even 7 symbols = 128 rows; thousands of symbols is impossible!).",
            zh: "<strong>真值表（Truth Table）嘅問題：</strong>如果有 <code>n</code> 個符號，真值表就有 <strong>2<sup>n</sup> 行</strong>（指數爆炸 <code>O(2<sup>n</sup>)</code>），記憶體同時間都頂唔順！所以要改用「推理規則」。"
          },
          {
            en: "<strong>Key Inference Rules:</strong><br>• <strong>Modus Ponens (Implication-Elimination):</strong> From <code>α ⇒ β</code> and <code>α</code>, infer <code>β</code>.<br>• <strong>And-Elimination:</strong> From <code>α<sub>1</sub> ∧ α<sub>2</sub> ∧ ... ∧ α<sub>n</sub></code>, infer any <code>α<sub>i</sub></code>.<br>• <strong>Logical Equivalences:</strong> De Morgan (<code>¬(α∧β) ≡ ¬α∨¬β</code>), Contraposition (<code>α⇒β ≡ ¬β⇒¬α</code>), Implication elimination (<code>α⇒β ≡ ¬α∨β</code>), Biconditional elimination.",
            zh: "<strong>常用推理規則：</strong><br>• <strong>肯定前件律（Modus Ponens）：</strong>已知 <code>α ⇒ β</code> 同 <code>α</code>，可推論出 <code>β</code>。<br>• <strong>合取消去（And-Elimination）：</strong>已知 <code>α<sub>1</sub> ∧ α<sub>2</sub></code>，可單獨推出 <code>α<sub>1</sub></code>。<br>• <strong>邏輯等價律：</strong>德摩根定律（De Morgan）、逆否命題（Contraposition）、消去箭嘴等。"
          },
          {
            en: "<strong>Fatal Weakness of PL (Lack of Expressiveness 表達能力不足):</strong> PL cannot represent groups of similar objects! Every single square, pit, breeze, orientation, and time step needs its own separate proposition (e.g., <code>B<sub>1,1</sub> ⇔ P<sub>1,2</sub> ∨ P<sub>2,1</sub></code>). Even a tiny 4×4 Wumpus world needs 120–1000+ rules! For 100×100, it explodes completely.",
            zh: "<strong>PL 嘅致命弱點（表達能力不足）：</strong>PL 唔識用變數概括同類物件！每一格、每個方向都要獨立手寫一條規則（例如 <code>B<sub>1,1</sub> ⇔ P<sub>1,2</sub> ∨ P<sub>2,1</sub></code>）。細細個 4×4 格都要寫過百至上千條規則，100×100 格根本寫唔晒！"
          }
        ]
      },
      {
        title: {
          en: "6.3 First-Order Logic (FOL / Predicate Logic) & Quantifier Traps",
          zh: "6.3 一階邏輯（FOL / 謂詞邏輯）與量詞必考陷阱"
        },
        points: [
          {
            en: "<strong>What FOL Adds:</strong> <strong>Objects</strong> (constants like <code>John, Richard</code>), <strong>Relations / Predicates</strong> (<code>Brother(x,y), King(x)</code>), <strong>Functions</strong> (<code>LeftLeg(x), Home(wumpus)</code> — maps input object to unique output object), <strong>Variables</strong> (<code>x, y</code>), and <strong>Quantifiers</strong> (<code>∀</code> For all, <code>∃</code> There exists).",
            zh: "<strong>FOL 新加入嘅強大武器：</strong><strong>物件（Objects）</strong>、<strong>關係/謂詞（Predicates）</strong>（如 <code>Brother(x,y)</code>）、<strong>函數（Functions）</strong>（如 <code>LeftLeg(x)</code>，一對一輸出物件）、<strong>變數</strong>同<strong>量詞（∀ 所有、∃ 存在）</strong>。"
          },
          {
            en: "<strong>Model & Domain in FOL:</strong> Unlike PL (only True/False), an FOL model has a <strong>Domain</strong> (the set of all objects in the world, e.g., {Richard, John, Richard's left leg, John's left leg, Crown}) plus relations and functions.",
            zh: "<strong>FOL 模型與值域（Domain）：</strong>PL 嘅模型只係 True/False 組合；FOL 嘅模型包含一個<strong>物件值域（Domain）</strong>（例如理查、約翰、佢哋隻左腳、皇冠 5 個物件），加上物件之間嘅關係同函數。"
          },
          {
            en: "<strong>★ EXAM TRAP 1 — Quantifier + Connective Pairing:</strong><br>• <code>∀</code> naturally pairs with <code>⇒</code>: <code>∀x King(x) ⇒ Person(x)</code> ('All kings are persons'). Using <code>∧</code> (<code>∀x King(x) ∧ Person(x)</code>) is <strong>TOO STRONG</strong> (claims everything in the universe—even the crown!—is a king and a person).<br>• <code>∃</code> naturally pairs with <code>∧</code>: <code>∃x Crown(x) ∧ OnHead(x, John)</code> ('There is a crown on John's head'). Using <code>⇒</code> is <strong>TOO WEAK</strong> (trivially true if x is Richard's left leg, since False ⇒ anything is True!).",
            zh: "<strong>★ 必考陷阱 1 — 量詞配搭連接詞：</strong><br>• <code>∀</code>（所有）配 <code>⇒</code>：<code>∀x King(x) ⇒ Person(x)</code>（所有國王都係人）。千祈唔好用 <code>∧</code>，否則太強，變成「全宇宙每樣嘢（包括皇冠！）都係國王兼係人」！<br>• <code>∃</code>（存在）配 <code>∧</code>：<code>∃x Crown(x) ∧ OnHead(x, John)</code>（存在一個皇冠喺約翰頭上）。千祈唔好用 <code>⇒</code>，否則太弱，求其代入隻左腳（False ⇒ 任何嘢 = True）都會變真！"
          },
          {
            en: "<strong>★ EXAM TRAP 2 — Nested Quantifiers are NOT Commutative:</strong><br>• <code>∀x ∃y Loves(x, y)</code> = 'Everybody loves somebody' (each person can love a different person).<br>• <code>∃y ∀x Loves(x, y)</code> = 'There is ONE specific person whom everybody loves!' (Completely different meaning!).",
            zh: "<strong>★ 必考陷阱 2 — 嵌套量詞次序唔可以對調：</strong><br>• <code>∀x ∃y Loves(x, y)</code> ＝「每個人都有一個鍾意嘅人」（各有各鍾意）。<br>• <code>∃y ∀x Loves(x, y)</code> ＝「存在一個萬人迷，全天下所有人都鍾意佢！」（意思完全唔同！）。"
          },
          {
            en: "<strong>De Morgan's Laws for Quantifiers:</strong> <code>∀x ¬P ≡ ¬∃x P</code> and <code>∃x P ≡ ¬∀x ¬P</code>. Because they are equivalent, only ONE quantifier is strictly needed (that's why <strong>Prolog</strong> uses only <code>∀</code>).",
            zh: "<strong>量詞德摩根定律：</strong><code>∀x ¬P ≡ ¬∃x P</code>，兩者可互相轉換，所以其實只需要一個量詞（呢個就係點解 <strong>Prolog</strong> 只用 <code>∀</code>）。"
          },
          {
            en: "<strong>Drawbacks of FOL (Good bonus point for essays!):</strong> FOL still lacks built-in mechanisms for <em>Categories/Classification</em>, <em>Time (needs Temporal Logic)</em>, and <em>Events</em>.",
            zh: "<strong>FOL 嘅僅存局限（寫大題加分位！）：</strong>FOL 仍然缺乏內置嘅<em>分類系統（Categories）</em>、<em>時間（需要時序邏輯 Temporal Logic）</em>同<em>事件（Events）</em>機制。"
          }
        ],
        example: {
          title: { en: "Worked Example: Wumpus World Rules — PL vs. FOL", zh: "例題對比：同一條 Wumpus 規則，PL vs FOL 寫法差幾遠！" },
          en: "• <strong>In PL (must repeat for every single square!):</strong><br><code>B<sub>1,1</sub> ⇔ (P<sub>1,2</sub> ∨ P<sub>2,1</sub>)</code>, <code>B<sub>2,1</sub> ⇔ (P<sub>1,1</sub> ∨ P<sub>2,2</sub> ∨ P<sub>3,1</sub>)</code>, ... (16+ rules for 4×4, 10,000 rules for 100×100!)<br>• <strong>In FOL (just ONE general rule for ANY grid size!):</strong><br><code>∀x,y,a,b Adjacent([x,y],[a,b]) ⇔ [a,b] ∈ {[x+1,y],[x-1,y],[x,y+1],[x,y-1]}</code><br><code>∀s,t At(agent, s, t) ∧ Breeze(t) ⇒ Breezy(s)</code><br><code>∀s,t At(agent, s, t) ∧ Stench(t) ⇒ Smelly(s)</code>",
          zh: "• <strong>用 PL 寫（每格都要手寫一條！）：</strong><br><code>B<sub>1,1</sub> ⇔ (P<sub>1,2</sub> ∨ P<sub>2,1</sub>)</code>、<code>B<sub>2,1</sub> ⇔ (P<sub>1,1</sub> ∨ P<sub>2,2</sub> ∨ P<sub>3,1</sub>)</code>……（4×4 要寫幾十上百條，100×100 要寫一萬條！）<br>• <strong>用 FOL 寫（幾大個地圖都只需 1 條通用規則！）：</strong><br><code>∀x,y,a,b Adjacent([x,y],[a,b]) ⇔ [a,b] ∈ {[x+1,y],[x-1,y],[x,y+1],[x,y-1]}</code><br><code>∀s,t At(agent, s, t) ∧ Breeze(t) ⇒ Breezy(s)</code>"
        }
      }
    ]
  }
];
