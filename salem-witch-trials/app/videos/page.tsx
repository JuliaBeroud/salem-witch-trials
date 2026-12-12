import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Videos | The Salem Witch Trials Archive",
};

export default function VideosPage() {
    return (
        <main>
            <h2>Videos</h2>

            <div className="video-grid">
                <article>
                    <h3>
                        The Salem Witch Hunt (Full Episode) | Witches: Truth Behind
                        the Trials | National Geographic
                    </h3>

                    <iframe
                        width="560"
                        height="315"
                        src="https://www.youtube.com/embed/8gksEuJN04Q"
                        title="The Salem Witch Hunt - National Geographic"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />

                    <p>
                        Using cinematic reconstructions, new analysis and expert
                        interviews this episode reveals how broken politics, complex
                        history and local rivalries result in mass hysteria and the
                        supposed bewitchment of girls from the village, leading to
                        accusations of witchcraft, death and destruction on a
                        petrifying scale.
                    </p>
                </article>

                <article>
                    <h3>
                        What is a Witch &amp; Witchcraft? The Formicarius of Johannes
                        Nider
                    </h3>

                    <iframe
                        width="560"
                        height="315"
                        src="https://www.youtube.com/embed/y0b3sOo4WGQ"
                        title="What is a Witch and Witchcraft? The Formicarius of Johannes Nider"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />

                    <p>
                        Who invented the Witch and Witchcraft? The Early Modern Witch
                        Trials would claim the lives of between 40,000-60,000 people
                        between 1450 and 1700. But, where does the concept of the
                        &quot;witch&quot; actually emerge? 50 years before the Malleus
                        Maleficarum, Johannes Nider would pen the Formicarius in which
                        he amalgamated several disparate heresy narratives into one: a
                        women-led sorcery-heresy marked by demonic pacts which sought
                        to destroy Christendom. In effect, Nider would invent the
                        concept of the &quot;witch&quot; and &quot;witchcraft&quot; as
                        we know it in the Formicarius.
                    </p>
                </article>

                <article>
                    <h3>
                        The Salem Witch Trials – The Real Locations | American History
                        (No AI Documentary)
                    </h3>

                    <iframe
                        width="560"
                        height="315"
                        src="https://www.youtube.com/embed/MiBklu1dXpo"
                        title="The Salem Witch Trials - The Real Locations"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />

                    <p>
                        In this episode of The History Explorer, we go beyond the
                        museums and myths to physically visit the real, long-forgotten
                        sites of Salem Witchcraft, many of which have only recently
                        been rediscovered or correctly identified through modern
                        scholarship, land records, and archaeological research.
                    </p>
                </article>

                <article>
                    <h3>
                        THE WITCH HOUSE TOUR | Salem Witch Trials | Corwin House |
                        Salem, MA
                    </h3>

                    <iframe
                        width="560"
                        height="315"
                        src="https://www.youtube.com/embed/9LGYrm1-RHk"
                        title="The Witch House Tour"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />

                    <p>
                        Tour The Witch House at Salem, Massachusetts — the Jonathan
                        Corwin House — one of the most important surviving historic
                        homes connected to the Salem witch trials of 1692.
                    </p>
                </article>

                <article>
                    <h3>
                        Inside the Witch Trials of 1692 | When the Devil Came to Salem
                        | FULL DOCUMENTARY
                    </h3>

                    <iframe
                        width="560"
                        height="315"
                        src="https://www.youtube.com/embed/bCw6eOvjfZg"
                        title="Inside the Witch Trials of 1692"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />

                    <p>
                        This gripping historical documentary explores the people,
                        beliefs, and circumstances behind the Salem witch trials — and
                        how a frightened community allowed accusations to spiral into
                        tragedy.
                    </p>
                </article>

                <article>
                    <h3>
                        The Most Harrowing Witch Trial In British History | The Pendle
                        Witch Child | Real History
                    </h3>

                    <iframe
                        width="560"
                        height="315"
                        src="https://www.youtube.com/embed/KYYQIntTg1M"
                        title="The Pendle Witch Child"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />

                    <p>
                        In &apos;The Pendle Witch Child&apos; poet Simon Armitage
                        explores the lethal power and influence of one child&apos;s
                        words - a story of fear, magic and demonic pacts retold partly
                        with vivid and innovative hand-drawn animation.
                    </p>
                </article>
            </div>

            <section>
                <h2>Podcasts</h2>

                <div className="resource-grid">
                    <article>
                        <h3>The Thing About Salem</h3>

                        <a
                            href="https://www.youtube.com/@aboutwitchhunts"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Listen to Podcast
                        </a>
                    </article>

                    <article>
                        <h3>The Salem Witch Trials Podcast</h3>

                        <a
                            href="https://gregoryhoule.podbean.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Listen to Podcast
                        </a>
                    </article>
                </div>
            </section>
        </main>
    );
}