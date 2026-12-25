<script setup>
import DefaultTheme, { VPFeatures, VPButton } from "vitepress/theme";

const { Layout } = DefaultTheme;
</script>

<template>
    <Layout>
        <template #home-features-after>
            <div style="width: 100vw; margin-top: 5rem; margin-left: calc(50% - 50vw); border-bottom: 4px solid var(--wave-2);">
                <svg viewBox="0 0 960 171" width="100%" height="171" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1"><g width="100%" transform="translate(0, -369)"><path d="M0 427L22.8 423.2C45.7 419.3 91.3 411.7 137 402.3C182.7 393 228.3 382 274 382C319.7 382 365.3 393 411.2 397.5C457 402 503 400 548.8 394C594.7 388 640.3 378 686 373.2C731.7 368.3 777.3 368.7 823 379.2C868.7 389.7 914.3 410.3 937.2 420.7L960 431L960 541L937.2 541C914.3 541 868.7 541 823 541C777.3 541 731.7 541 686 541C640.3 541 594.7 541 548.8 541C503 541 457 541 411.2 541C365.3 541 319.7 541 274 541C228.3 541 182.7 541 137 541C91.3 541 45.7 541 22.8 541L0 541Z" fill="#76c2af"></path><path d="M0 443L22.8 446C45.7 449 91.3 455 137 451.7C182.7 448.3 228.3 435.7 274 432.8C319.7 430 365.3 437 411.2 434C457 431 503 418 548.8 414.5C594.7 411 640.3 417 686 425.7C731.7 434.3 777.3 445.7 823 447.2C868.7 448.7 914.3 440.3 937.2 436.2L960 432L960 541L937.2 541C914.3 541 868.7 541 823 541C777.3 541 731.7 541 686 541C640.3 541 594.7 541 548.8 541C503 541 457 541 411.2 541C365.3 541 319.7 541 274 541C228.3 541 182.7 541 137 541C91.3 541 45.7 541 22.8 541L0 541Z" fill="var(--wave-2)"></path><path d="M0 441L22.8 443.2C45.7 445.3 91.3 449.7 137 457.8C182.7 466 228.3 478 274 484C319.7 490 365.3 490 411.2 481.8C457 473.7 503 457.3 548.8 450.8C594.7 444.3 640.3 447.7 686 448.7C731.7 449.7 777.3 448.3 823 448.5C868.7 448.7 914.3 450.3 937.2 451.2L960 452L960 541L937.2 541C914.3 541 868.7 541 823 541C777.3 541 731.7 541 686 541C640.3 541 594.7 541 548.8 541C503 541 457 541 411.2 541C365.3 541 319.7 541 274 541C228.3 541 182.7 541 137 541C91.3 541 45.7 541 22.8 541L0 541Z" fill="var(--wave-3)"></path><path d="M0 508L22.8 502.7C45.7 497.3 91.3 486.7 137 483.7C182.7 480.7 228.3 485.3 274 488.7C319.7 492 365.3 494 411.2 496.3C457 498.7 503 501.3 548.8 498.5C594.7 495.7 640.3 487.3 686 486.7C731.7 486 777.3 493 823 497C868.7 501 914.3 502 937.2 502.5L960 503L960 541L937.2 541C914.3 541 868.7 541 823 541C777.3 541 731.7 541 686 541C640.3 541 594.7 541 548.8 541C503 541 457 541 411.2 541C365.3 541 319.7 541 274 541C228.3 541 182.7 541 137 541C91.3 541 45.7 541 22.8 541L0 541Z" fill="var(--wave-4)"></path></g></svg>
            </div>

            <div class="custom-container">
                <div class="wrapper">
                    <div class="feature">
                        <article>
                            <div>
                                <h2><bdi><i>Super</i> Easy to Use</bdi></h2>
                                <p><bdi>Member Count has easy to navigate menus that make setting up a breeze.
                                    There's usually no need to fiddle with complicated slash commands.</bdi></p>
                                <p><bdi>If you're stuck, you can always refer to the guides on this website,
                                    the bot's <code>/help</code> command on Discord, or ask your question in the support server.</bdi></p>
                            </div>
                            <div class="buttons">
                                <VPButton href="/docs/getting-started">Get Started Guide</VPButton>
                                <VPButton href="https://discord.gg/dWMgWWw" theme="alt">Support Server</VPButton>
                            </div>
                        </article>
                    </div>
                    <img class="dark" src="/img/home-1-dark.webp" alt="Image showing a modal in Discord with select options to configure the counter options.">
                    <img class="light" src="/img/home-1-light.webp" alt="Image showing a modal in Discord with select options to configure the counter options.">
                </div>

                <div style="margin-bottom: 1.5rem" class="wrapper">
                    <article>
                        <h2>Many Counters and Options</h2>
                        <p>Counters are <b style="font-weight: 800;">updated every 5 minutes</b> and scheduled updates will be shown as well.
                            Most counters are updated instantly when an event happens, like a new member joining your server.</p>
                        <p>The counters come with a range of options that make them highly customizable and allow you to show useful information.</p>
                        <p style="color: var(--vp-c-text-2); margin-bottom: 1.25rem">Take a look at some highlights here:</p>
                        <VPButton href="/docs/counters/#counter-list">Explore All Counters</VPButton>
                    </article>
                </div>

                <VPFeatures style="padding: 0" :features='[
                    { title: "Roles", link: "/docs/counters/roles", details: "Count total roles or count members in a role. Add multiple roles and select whether members should have all or only one of the roles." },
                    { title: "Threads / Forum posts", link: "/docs/counters/threads", details: "Keep track of the amount of open threads in your server, or posts in a forum channel. Forum posts can be filtered by tag." },
                    { title: "Members, Users, Bots", link: "/docs/counters/members", details: "These classic counters count members, users, and bots in your server." },
                    { title: "Minecraft ⛏", link: "/docs/counters/minecraft", details: "Show how many players are online on your Java or Bedrock server, with a backup text option for when the server is offline. Supports showing max players, server version, and ping." },
                    { title: "Channels", link: "/docs/counters/channels", details: "Count all channels, filter by channel type, or count only channels in a specific category. Similar to the Threads counter, but for channels." },
                    { title: "Member Status", link: "/docs/counters/member-status", details: "Count online or offline members in your server, or count people playing a certain game." }
                ]'/>

                <div class="wrapper">
                    <div class="feature">
                        <article>
                            <div>
                                <h2><bdi>Lots of Customization</bdi></h2>
                                <p><bdi>Change the name of counters for free with the placeholder format system.
                                    Simply put a <code>#</code> sign where you want the count to be displayed.
                                    Some counters have multiple numbered placeholders, letting you put multiple numbers into the same counter.</bdi></p>
                                <p><bdi>You can also switch to text channels per-counter, and disable counters temporarily without losing their configuration.</bdi></p>
                            </div>
                        </article>
                    </div>
                    <img class="dark" src="/img/home-2-dark.webp" alt="Image showing a message by Member Count that lets you do the following counter actions: Edit options, Change name, Switch to text channel, Disable, Delete, and reload the message. There is info about a Minecraft counter, showing the Name format, Scheduled update timestamp, and the configured options.">
                    <img class="light" src="/img/home-2-light.webp" alt="Image showing a message by Member Count that lets you do the following counter actions: Edit options, Change name, Switch to text channel, Disable, Delete, and reload the message. There is info about a Minecraft counter, showing the Name format, Scheduled update timestamp, and the configured options.">
                </div>
                
                <div style="width: 100vw; margin-bottom: 5rem; margin-left: calc(50% - 50vw); border-bottom: 4px solid var(--wave-2); transform: rotate(180deg);">
                    <svg viewBox="0 0 960 171" width="100%" height="171" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1"><g width="100%" transform="translate(0, -369)"><path d="M0 427L22.8 423.2C45.7 419.3 91.3 411.7 137 402.3C182.7 393 228.3 382 274 382C319.7 382 365.3 393 411.2 397.5C457 402 503 400 548.8 394C594.7 388 640.3 378 686 373.2C731.7 368.3 777.3 368.7 823 379.2C868.7 389.7 914.3 410.3 937.2 420.7L960 431L960 541L937.2 541C914.3 541 868.7 541 823 541C777.3 541 731.7 541 686 541C640.3 541 594.7 541 548.8 541C503 541 457 541 411.2 541C365.3 541 319.7 541 274 541C228.3 541 182.7 541 137 541C91.3 541 45.7 541 22.8 541L0 541Z" fill="#76c2af"></path><path d="M0 443L22.8 446C45.7 449 91.3 455 137 451.7C182.7 448.3 228.3 435.7 274 432.8C319.7 430 365.3 437 411.2 434C457 431 503 418 548.8 414.5C594.7 411 640.3 417 686 425.7C731.7 434.3 777.3 445.7 823 447.2C868.7 448.7 914.3 440.3 937.2 436.2L960 432L960 541L937.2 541C914.3 541 868.7 541 823 541C777.3 541 731.7 541 686 541C640.3 541 594.7 541 548.8 541C503 541 457 541 411.2 541C365.3 541 319.7 541 274 541C228.3 541 182.7 541 137 541C91.3 541 45.7 541 22.8 541L0 541Z" fill="var(--wave-2)"></path><path d="M0 441L22.8 443.2C45.7 445.3 91.3 449.7 137 457.8C182.7 466 228.3 478 274 484C319.7 490 365.3 490 411.2 481.8C457 473.7 503 457.3 548.8 450.8C594.7 444.3 640.3 447.7 686 448.7C731.7 449.7 777.3 448.3 823 448.5C868.7 448.7 914.3 450.3 937.2 451.2L960 452L960 541L937.2 541C914.3 541 868.7 541 823 541C777.3 541 731.7 541 686 541C640.3 541 594.7 541 548.8 541C503 541 457 541 411.2 541C365.3 541 319.7 541 274 541C228.3 541 182.7 541 137 541C91.3 541 45.7 541 22.8 541L0 541Z" fill="var(--wave-3)"></path><path d="M0 508L22.8 502.7C45.7 497.3 91.3 486.7 137 483.7C182.7 480.7 228.3 485.3 274 488.7C319.7 492 365.3 494 411.2 496.3C457 498.7 503 501.3 548.8 498.5C594.7 495.7 640.3 487.3 686 486.7C731.7 486 777.3 493 823 497C868.7 501 914.3 502 937.2 502.5L960 503L960 541L937.2 541C914.3 541 868.7 541 823 541C777.3 541 731.7 541 686 541C640.3 541 594.7 541 548.8 541C503 541 457 541 411.2 541C365.3 541 319.7 541 274 541C228.3 541 182.7 541 137 541C91.3 541 45.7 541 22.8 541L0 541Z" fill="var(--wave-4)"></path></g></svg>
                </div>

                <div style="margin-bottom: 0" class="wrapper">
                    <article style="display: flex; flex-direction: column; width: 100%; align-items: center; padding: 0">
                        <h1 style="">Get Started with <span style="color: var(--vp-c-brand)">Member Count</span></h1>
                        <p style="color: var(--vp-c-text-2); margin-bottom: 1.25rem">Or just look around a bit more. 'Get Started' will bring you to the documentation.</p>

                        <div class="buttons">
                            <VPButton href="/docs/getting-started">Get Started</VPButton>
                            <VPButton href="https://discord.com/oauth2/authorize?client_id=432533456807919639&scope=bot&permissions=2150943768" theme="alt">Add to Discord</VPButton>
                            <VPButton href="https://discord.gg/dWMgWWw" theme="alt">Support Server</VPButton>
                        </div>                    </article>
                </div>
            </div>
        </template>
    </Layout>
</template>