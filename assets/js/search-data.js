// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-technical-articles",
          title: "Technical Articles",
          description: "Long-form breakdowns of the papers and ideas I&#39;m thinking about.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/articles/";
          },
        },{id: "nav-project-pages",
          title: "Project Pages",
          description: "Explore selected papers via their project page! :D",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "news-peptune-de-novo-generation-of-therapeutic-peptides-with-multi-objective-guided-discrete-diffusion-accepted-at-icml-2025-come-by-us-at-poster-session-4-to-chat-free-peptune-stickers",
          title: 'PepTune: De Novo Generation of Therapeutic Peptides with Multi-Objective-Guided Discrete Diffusion accepted at...',
          description: "",
          section: "News",},{id: "news-tr2-d2-is-out-read-our-paper-on-off-policy-rl-for-discrete-diffusion-fine-tuning-with-multi-objective-rewards",
          title: 'TR2-D2 is out! Read our paper on off-policy RL for discrete diffusion fine-tuning...',
          description: "",
          section: "News",},{id: "news-entangledsbm-is-out-read-our-paper-on-simulating-interacting-multi-particle-systems-with-a-novel-schrödinger-bridge-matching-framework",
          title: 'EntangledSBM is out! Read our paper on simulating interacting multi-particle systems with a...',
          description: "",
          section: "News",},{id: "news-awarded-the-cra-outstanding-undergraduate-researcher-award-1-of-8-across-north-america-read-the-news-article-here",
          title: 'Awarded the CRA Outstanding Undergraduate Researcher Award (1 of 8 across North America)!...',
          description: "",
          section: "News",},{id: "news-branched-schrödinger-bridge-matching-is-accepted-at-iclr-2026-main-looking-forward-to-presenting-in-rio",
          title: 'Branched Schrödinger Bridge Matching is accepted at ICLR 2026 main! 🌳🧫 Looking forward...',
          description: "",
          section: "News",},{id: "news-new-tutorial-paper-on-the-foundations-of-schrödinger-bridges-for-generative-modeling-220-pages-24-figures-is-out-on-arxiv",
          title: 'New tutorial paper on the Foundations of Schrödinger Bridges for Generative Modeling (220...',
          description: "",
          section: "News",},{id: "news-a2d2-and-mrnautilus-are-out-a-new-framework-for-reward-alignment-of-any-length-discrete-diffusion-with-adaptive-decoding-and-an-experimentally-validated-multi-objective-mrna-generative-model",
          title: 'A2D2 🃏 and mRNAutilus 🧬 are out! A new framework for reward-alignment of...',
          description: "",
          section: "News",},{id: "news-expanding-flow-maps-is-out-we-develop-a-generalizable-framework-for-learning-generative-flows-with-dynamically-increasing-dimensionality",
          title: 'Expanding Flow Maps 🌊 is out! We develop a generalizable framework for learning...',
          description: "",
          section: "News",},{id: "news-i-am-co-organizing-the-beyond-next-token-prediction-bento-workshop-at-neurips-2026-in-sydney-submit-your-newest-work-in-generative-modeling-via-openreview-by-august-29th",
          title: 'I am co-organizing the Beyond Next Token Prediction (BeNTo) 🍱 workshop at NeurIPS 2026...',
          description: "",
          section: "News",},{id: "news-discrete-beckmann-transport-models-is-out-we-introduce-a-framework-for-discrete-generation-that-learns-an-autonomous-transport-map-for-one-and-few-step-language-modeling-and-reasoning-also-be-sure-to-check-out-beckmann-transport-models",
          title: 'Discrete Beckmann Transport Models 🛸 is out! We introduce a framework for discrete...',
          description: "",
          section: "News",},{id: "news-four-papers-accepted-at-neurips-2026-main-expanding-flow-maps-entangledsbm-️-actflow-and-beckmann-transport-models-see-you-in-sydney",
          title: 'Four papers accepted at NeurIPS 2026 main: Expanding Flow Maps 🌊, EntangledSBM ⚛️,...',
          description: "",
          section: "News",},{id: "news-our-survey-on-continuous-diffusion-and-flow-language-models-is-out-along-with-our-interactive-map-️-and-github-paper-collection",
          title: 'Our Survey on Continuous Diffusion and Flow Language Models is out, along with...',
          description: "",
          section: "News",},{id: "news-two-papers-accepted-at-iclr-2027-main-discrete-beckmann-transport-models-and-llm-to-flow-distillation-our-beyond-next-token-prediction-bento-is-also-returning-looking-forward-to-seeing-everyone-in-sf",
          title: 'Two papers accepted at ICLR 2027 main: Discrete Beckmann Transport Models 🛸 and...',
          description: "",
          section: "News",},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
