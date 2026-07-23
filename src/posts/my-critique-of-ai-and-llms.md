---
title: My critique of AI and LLMs
author: devinnturner
date: May 22, 2026
avatar: 
---
# My critique of AI and LLMs

I consider myself AI-critical, especially regarding generative AI. The environmental impacts are completely unsustainable, and LLMs have caused massive waves of layoffs across industries. It often feels like we're being forced to use it; whether under the threat of being fired if we don't, or by it being integrated into every system and service we use. On top of all that, with its hallucinations, encoded biases, and buzzword-jargon; its honestly not even that great.

Beyond AI's obvious harms to our environment and workforce, there are some more covert harms that need to be acknowledged.

## Creative arts are exploited

AI has been extremely detrimental and exploitative to those in the creative space. It is absurd that large AI companies have been allowed to train and recreate copyrighted works without compensation or attribution to the original artists.

> For creators, the impact is direct. Writers, artists, and musicians argue that their work is being used to train systems that can imitate their voice, style, or composition without permission or compensation.
>
> [AI Training and Copyright: The Fight for Creative Consent](https://www.identity.org/ai-training-and-copyright-is-it-fair-use-or-infringement/#Whats_at_Stake_for_Creators_AI_Companies_and_the_Public)

## Online experience feel worse

This may be anecdotal, but online experiences feel significantly worse. Cory Doctorow coined the term *enshittification*, which won the Australian Macquarie Dictionary Word of the Year in 2024.

> The gradual deterioration of a service or product brought about by a reduction in the quality of service provided, especially of an online platform, and as a consequence of profit-seeking.
>
> [Wikipedia - Enshittification](https://en.wikipedia.org/wiki/Enshittification)
> [Macquarte Dictionary WOTY 2024](https://www.macquariedictionary.com.au/woty-2024/)

Generative AI has ramped up the amounts of bloat on the internet. Search engines are less effective, sites are filled with generic and generated content, platform outages are more frequent, and every site has a chat bot that will fill your experience with buzzwords.

## Security risk

As a software developer and data architect, LLMs have made security much more difficult. There are prompt injection attacks, where hackers trick the AI into accepting their prompt regardless of the original user's intent. There is unauthorized data exposure and data leaks. There are models that are trained on private data. 


The amount of data has ballooned in size, making the line between "this traffic is legitimate" and "this is a bot" even more blurred.  Debugging has also become a nightmare, because systems with deterministic goals are being built with probabilistic tools.

> With the rise of LLMs and agentic frameworks, there is increasing pressure to make everything “agentic.” But doing so without architectural clarity creates unnecessary cost, operational risk, and long-term tech debt.
>
> [Deterministic vs Probabilistic Systems](https://medium.com/identity-intelligence/deterministic-vs-probabilistic-systems-when-to-use-agents-and-when-not-to-2cb7104d4656)

## Conclusion

I don't think that blanket rejection of AI is realistic or even the wisest choice. A really great video by [Dr. Fatima](https://www.youtube.com/@dr.fatima) goes into great detail on the subject, and I strongly recommend watching it.

[video](https://youtu.be/y85nqc2zm7M?si=CojWbjkE0Tvsaql0)

She concludes that in order to contend with the harms (and advantages) of AI, we need to be AI literate. This means being smart about when and how its applied, and ensuring that the discussion is being led by people who prioritize humanity over profit.

In my opinion, a great place to start is self-hosting. I run ollama on my laptop along with a small frontend. This ensures that queries stay 100% local, and aren't logged or used to train new models by the large AI conglomerates. I can even run it without internet access.

You can learn more about Ollama here: [https://docs.ollama.com/quickstart](https://docs.ollama.com/quickstart)
Here is a link to the frontend repo if you are interested: [https://github.com/RootedIntelligence/chat-ui
](https://github.com/RootedIntelligence/chat-ui
)
I will freely admit that my local implementation is not as robust or "intelligent" as the cloud models. It is also significantly slower, but these tradeoffs are worth it. I get to treat my LLMs as tools, and not some product by an organization that I don't trust.
