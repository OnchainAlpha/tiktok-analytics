# TikTok analytics dashboard by Wirebrain

**[Try the live demo →](https://onchainalpha.github.io/tiktok-analytics/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Use TikTok analytics on a fictional 40-second clip. Change the number of viewers still watching at each checkpoint to find the biggest loss.

![TikTok analytics dashboard showing the sample retention curve](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20tiktok-analytics) and mention `tiktok-analytics`.

## Try the example

The sample clip loses 310 viewers between 10 and 20 seconds. Choose **Early exit** to move the largest loss to the opening ten seconds. Choose **Longer watch** to reach a 67% completion rate.

Completion is the final count divided by the starting count. The first interval wins ties for the largest absolute decline. This simplified example excludes replays and new arrivals.

This independent example uses fictional data and runs entirely in your browser. It never reads an account, publishes content or contacts a live service. The examples describe this simulator’s rules. They do not represent platform requirements.

## Run locally

[Download the source ZIP](https://github.com/OnchainAlpha/tiktok-analytics/archive/refs/heads/main.zip), extract it and open `index.html`. Run `node --test` in the extracted folder with Node.js 22. Try the model on its own with this example.

```js
const { calculate } = require("./model.js");
console.log(calculate("1000,820,510,420,360").completion); // 36
```

[Browse all Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos) · [Onchain Bureau](https://onchainbureau.com/) · [Wirebrain](https://wirebrain.onchainbureau.com/)
