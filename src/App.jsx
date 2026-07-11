const xiaohongshuUrl = "https://xhslink.com/m/5y3LHhUI6d";
const linkedinUrl = "https://www.linkedin.com/in/tomwang111";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        跳到主要内容
      </a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="返回首页顶部">
          <span className="brand-name">Tom Wang</span>
          <span className="brand-alias">野蛮人Tom</span>
        </a>
        <nav className="site-nav" aria-label="主导航">
          <a href="#now">现在</a>
          <a href="#investing">投资</a>
          <a href="#building">项目</a>
          <a href="#community">社区</a>
          <a href="#about">关于</a>
        </nav>
        <details className="mobile-nav">
          <summary>目录</summary>
          <nav aria-label="移动端主导航">
            <a href="#now">现在</a>
            <a href="#investing">投资</a>
            <a href="#building">项目</a>
            <a href="#community">社区</a>
            <a href="#about">关于</a>
          </nav>
        </details>
        <a className="header-cta" href="#contact">
          Coffee Chat <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main id="main-content">
      <section className="hero section-shell" id="top">
        <div className="hero-copy reveal">
          <div className="kicker">
            <span className="signal-dot" aria-hidden="true" />
            Currently / New York ↔ Shanghai
          </div>
          <h1>
            我做早期投资，也亲手做<span className="hero-coral">产品</span>和
            <span className="hero-blue">创业者社区</span>。
          </h1>
          <p className="hero-intro">
            目前在复星旗下早期基金关注 AI、前沿硬件与全球化机会，同时担任 CEC
            纽约创投组织主理人。此前在厚*资本与 Etna Labs
            有过投资学习经历，也曾从0到1做过并退出 AI 投行面试产品与线下社交平台项目。
          </p>
          <div className="identity-row" aria-label="当前身份">
            <span>Fosun · Venture Investor</span>
            <span>CEC President</span>
            <span>NYU Economics</span>
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href="#now">
              先认识一下我 <span aria-hidden="true">↓</span>
            </a>
            <a
              className="button button-ghost"
              href={xiaohongshuUrl}
              target="_blank"
              rel="noreferrer"
            >
              小红书 · 野蛮人Tom <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <figure className="hero-visual reveal reveal-delay">
          <div className="contact-sheet-head" aria-hidden="true">
            <span>CONTACT SHEET / ROLL 06</span>
            <span>SELECTED FRAMES</span>
          </div>
          <div className="hero-photo-main">
            <img
              src="/images/tom-event-conversation.jpg"
              alt="Tom 在上海 AI 青年超级交流会现场与嘉宾交流"
              width="1066"
              height="1600"
              fetchPriority="high"
            />
          </div>
          <div className="hero-photo-secondary">
            <img
              src="/images/shanghai-ai-audience.jpg"
              alt="上海 AI 青年超级交流会现场观众"
              width="1440"
              height="959"
              decoding="async"
            />
            <span aria-hidden="true">FRAME 06B / ROOM</span>
          </div>
          <figcaption>
            <span>2026.06 · 上海外滩</span>
            <strong>独立发起并组织上海 AI 青年超级交流会</strong>
          </figcaption>
        </figure>
      </section>

      <section className="proof-strip" aria-label="代表性成果">
        <article>
          <span className="proof-index">01 / VENTURE</span>
          <strong>3 段</strong>
          <p>投资相关经历</p>
        </article>
        <article>
          <span className="proof-index">02 / PRODUCT</span>
          <strong>≈ $16K</strong>
          <p>TMTBOT 月经常性收入 · 已退出</p>
        </article>
        <article>
          <span className="proof-index">03 / OPERATOR</span>
          <strong>≈ $192K</strong>
          <p>Utopia 年经常性收入</p>
        </article>
        <article>
          <span className="proof-index">04 / COMMUNITY</span>
          <strong>1,000+</strong>
          <p>CEC 社群成员</p>
        </article>
      </section>

      <section className="section section-shell" id="now">
        <div className="section-heading">
          <span className="section-number">01</span>
          <div>
            <p className="eyebrow">NOW / 现在</p>
            <h2>我现在把时间放在两件事上。</h2>
          </div>
          <p className="section-lede">
            一边在机构里形成对技术和公司的判断，一边在真实的人群里建立连接、促成合作。
          </p>
        </div>

        <div className="now-grid">
          <article className="now-card card-blue">
            <div className="card-topline">
              <span>Venture</span>
              <span className="status-pill">CURRENT</span>
            </div>
            <h3>早期投资机构</h3>
            <p>
              关注 AI 软件与硬件、AR 眼镜产业链、AI
              可穿戴及全球化科技机会。比起追逐热词，我更关心技术什么时候能跨过成本、量产和真实需求的门槛。
            </p>
            <div className="tag-row">
              <span>AI Software</span>
              <span>AI Hardware</span>
              <span>AR / XR</span>
              <span>Global Expansion</span>
            </div>
          </article>

          <article className="now-card card-lime">
            <div className="card-topline">
              <span>Community</span>
              <span className="status-pill">CURRENT</span>
            </div>
            <h3>CEC President</h3>
            <p>
              CEC（Chinese Entrepreneur Community）是一个以纽约为核心的创业者网络，连接学生
              Builder、Founder、Operator 与投资人。目前社群成员超过 1,000 人。
            </p>
            <div className="tag-row">
              <span>New York</span>
              <span>Founder Network</span>
              <span>Demo Day</span>
            </div>
          </article>
        </div>
      </section>

      <section className="section section-ink" id="investing">
        <div className="section-shell">
          <div className="section-heading light-heading">
            <span className="section-number">02</span>
            <div>
              <p className="eyebrow">VENTURE / 投资</p>
              <h2>从上海到纽约，再回到更全球的视角。</h2>
            </div>
            <p className="section-lede">
              三段经历都围绕同一个问题：新技术如何从实验室和 Demo，走到真正可部署的商业系统。
            </p>
          </div>

          <div className="venture-layout">
            <div className="timeline" aria-label="投资经历时间线">
              <article className="timeline-item">
                <div className="timeline-date">2025.09 — 2026.01</div>
                <div>
                  <p className="timeline-role">Investment Analyst</p>
                  <h3>厚*资本</h3>
                  <p>
                    参与项目搜寻、商业与技术尽调、专家访谈及自下而上的行业研究，重点覆盖 AR
                    硬件、MicroLED、光波导、eVTOL 与 AI Infra。采访过30+行业专家，形成80+页行业深度研究报告，并持续迭代行业动态关系图谱
                  </p>
                  <p className="timeline-proof">
                    参与两笔 AR 上游技术相关项目的投资工作，协助并完成了全流程，因保密要求不披露项目名称。
                  </p>
                </div>
              </article>
              <article className="timeline-item">
                <div className="timeline-date">2026.03 — 2026.05</div>
                <div>
                  <p className="timeline-role">Investor</p>
                  <h3>Etna Labs</h3>
                  <p>
                    在 纽约&硅谷 围绕 AI 原生公司、前沿研究及跨市场机会进行投资研究，进一步建立对全球 AI
                    创业与资本市场的观察框架。主要研究对象为YC W26 Batch 全体公司
                  </p>
                </div>
              </article>
              <article className="timeline-item current-item">
                <div className="timeline-date">2026.05 — 至今</div>
                <div>
                  <p className="timeline-role">Venture Investor</p>
                  <h3>复星旗下风投基金</h3>
                  <p>
                    覆盖 AI 软件与硬件、AR 眼镜供应链及全球化机会，把技术判断放回产业、成本和商业落地中验证。
                  </p>
                </div>
              </article>
            </div>

            <aside className="ar-card">
              <p className="eyebrow">SIGNATURE FOCUS</p>
              <h3>我对 AR 眼镜的兴趣，不只在终端。</h3>
              <p>
                我更关心一条技术路线什么时候能从 Demo 走向量产：成本怎么降、良率怎么爬、供应链谁占据价值，以及用户是否真的需要它。
              </p>
              <div className="ar-stack" aria-label="AR 研究方向">
                <span>MicroLED / MicroOLED</span>
                <span>光波导</span>
                <span>光机与封装</span>
                <span>量产良率</span>
                <span>AI Wearables</span>
              </div>
              <div className="ar-note">
                <span>AR STACK</span>
                <strong>从显示、光学到量产与应用生态</strong>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section-shell" id="building">
        <div className="section-heading">
          <span className="section-number">03</span>
          <div>
            <p className="eyebrow">BUILDING / 项目</p>
            <h2>我也喜欢亲自下场，把判断变成产品。</h2>
          </div>
          <p className="section-lede">
            项目不一定要宏大，但必须接触真实用户、真实分发和真实收入。
          </p>
        </div>

        <div className="project-grid">
          <article className="project-card">
            <div className="project-image project-ui">
              <img
                src="/images/tmtbot-ui.png"
                alt="TMT Bot 产品界面"
                width="2048"
                height="1403"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="project-content">
              <div className="project-meta">
                <span>2025.08 — 2026.01</span>
                <span>Cofounder / CEO</span>
              </div>
              <h3>TMT Bot</h3>
              <p>
                面向学生和早期职业人群的 AI 金融市场学习与研究平台，把市场信息转化为更清晰的技术分析、表达框架与高频学习输入。AI 投行面试辅导工具。
              </p>
              <div className="project-outcomes">
                <strong>上线后短时间内 500+ 种子用户</strong>
                <strong>已完成退出</strong>
              </div>
            </div>
          </article>

          <article className="project-card project-card-alt">
            <div className="project-image">
              <img
                src="/images/utopia-group.jpg"
                alt="Utopia Network 线下活动合影"
                width="1792"
                height="1280"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="project-content">
              <div className="project-meta">
                <span>2025.01 — 2025.12</span>
                <span>Founder</span>
              </div>
              <h3>Utopia Network</h3>
              <p>
                在美中地区三个城市运营区域线下社交网络，识别非一线城市大学生的社交需求，通过活动策划、本地 Operator 和社群分发，把分散的社交需求组织成可复购的产品。
              </p>
              <div className="project-outcomes">
                <strong>≈ $192K ARR</strong>
                <strong>覆盖中部地区 3 个城市，已退出</strong>
              </div>
            </div>
          </article>
        </div>

        <div className="experiment-row">
          <span className="experiment-label">我还做过一些有意思的小东西</span>
          <span>WhipSignal · 美股异动解释器</span>
          <span>Connection Desk · 关系管理原型</span>
          <span>Date Tonight · 城市 Dating Loc 决策工具</span>
        </div>
      </section>

      <section className="section community-section" id="community">
        <div className="section-shell">
          <div className="community-hero">
            <div className="community-copy">
              <p className="eyebrow">INDEPENDENT EVENT · 2026.06.05</p>
              <h2>上海 AI 青年超级交流会</h2>
              <p className="community-intro">
                我在上海外滩独立策划并组织了一场面向青年 Founder、投资人和 AI
                从业者的交流会。目标不是把人塞进一个会场，而是让分享、Demo 和真实对接发生在同一个晚上。
              </p>
              <div className="event-stats">
                <div><strong>200+</strong><span>现场参与者</span></div>
                <div><strong>14</strong><span>Demo Pitch</span></div>
                <div><strong>2</strong><span>项目获得后续投资对接</span></div>
              </div>
            </div>
            <figure className="community-main-figure">
              <img
                className="community-main-photo"
                src="/images/shanghai-ai-audience.jpg"
                alt="上海 AI 青年超级交流会现场观众"
                width="1440"
                height="959"
                loading="lazy"
                decoding="async"
              />
              <figcaption>FRAME 01 / 200+ PEOPLE / THE BUND, SHANGHAI</figcaption>
            </figure>
          </div>

          <div className="community-details">
            <div className="event-story">
              <h3>把分享、Pitch 和合作放在同一晚。</h3>
              <p>
                活动邀请 Koji 杨远骋（十字路口创始人、真格基金投资合伙人）、许蔚然（复容投资合伙人）等嘉宾分享。14
                个项目登台 Demo，其中两个由我从纽约带回上海的学生创业者项目获得了投资人的进一步对接。
              </p>
              <p>
                活动联合北美多所高校的创业与创投组织发起，并得到友邦、JE Labs、阶跃 AI 等合作伙伴支持。
              </p>
              <div className="event-principle">
                <span>我的活动原则</span>
                <strong>少一点“认识更多人”，多一点真实的上下文与 next steps。</strong>
              </div>
            </div>
            <div className="event-gallery">
              <figure>
                <img
                  src="/images/tom-panel-host.jpg"
                  alt="Tom 在活动现场主持嘉宾对谈"
                  width="1440"
                  height="959"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>FRAME 02 / HOST</figcaption>
              </figure>
              <figure>
                <img
                  src="/images/shanghai-ai-group.jpg"
                  alt="上海 AI 青年超级交流会现场合影"
                  width="1440"
                  height="956"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>FRAME 03 / COMMUNITY</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-shell" id="about">
        <div className="section-heading">
          <span className="section-number">05</span>
          <div>
            <p className="eyebrow">PERSONAL ARC / 关于</p>
            <h2>为什么我会同时做投资、产品和社区？</h2>
          </div>
          <p className="section-lede">
            因为这三件事都在训练同一种能力：发现真实需求、组织资源，并把模糊信号变成可以验证的行动。
          </p>
        </div>

        <div className="about-grid">
          <div className="arc-list">
            <article>
              <span>初中</span>
              <div><h3>球鞋转售</h3><p>识别纽约和上海市场的供需不对等，第一次理解信息差、定价和点对点分发。</p></div>
            </article>
            <article>
              <span>高中</span>
              <div><h3>校园 Instant Bite 项目</h3><p>峰值单日全年级近 1/3 同学下单，学习供应、信任和高频复购。</p></div>
            </article>
            <article>
              <span>大学</span>
              <div><h3>Utopia 与 TMT Bot</h3><p>把需求做成真正有人使用、有人付费的产品。</p></div>
            </article>
            <article>
              <span>现在</span>
              <div><h3>投资 + CEC 创业者网络</h3><p>用行业研究形成判断，也在创业者网络里保持一线体感。</p></div>
            </article>
          </div>

          <div className="about-photo-card">
            <img
              src="/images/tom-portrait-old.jpg"
              alt="Tom Wang"
              width="960"
              height="1282"
              loading="lazy"
              decoding="async"
            />
            <div className="about-photo-note">
              <p>工作之外</p>
              <div className="interest-list">
                <span>Cars</span><span>Skiing</span><span>Golf</span><span>Rugby</span><span>Poker</span><span>Restaurants</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-inner section-shell">
          <p className="eyebrow">LET&apos;S KEEP TALKING</p>
          <h2>如果我们刚认识，欢迎把这里当作我们的下一杯咖啡。</h2>
          <p>
            可以聊 AI、AR 眼镜、早期项目、纽约创业生态，也可以聊车、滑雪和最近吃到的好餐厅。
          </p>
          <div className="contact-links">
            <a href={xiaohongshuUrl} target="_blank" rel="noreferrer">
              小红书 · 野蛮人Tom <span>↗</span>
            </a>
            <a href={linkedinUrl} target="_blank" rel="noreferrer">
              LinkedIn <span>↗</span>
            </a>
            <a href="mailto:tomwang1129@163.com">
              Email <span>↗</span>
            </a>
          </div>
        </div>
      </section>
      </main>

      <footer>
        <span>© 2026 Tom Wang</span>
        <span>投资 · 产品 · 社区</span>
        <a href="#top">回到顶部 ↑</a>
      </footer>
    </>
  );
}
