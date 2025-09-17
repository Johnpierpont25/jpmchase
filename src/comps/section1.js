"use client";
import { useState } from "react";
import GetStarted from './get-started';

export default function Section1() {
    const [optOne, setOptOne] = useState('');
    const [optTwo, setOptTwo] = useState('');
    const [getStarted, setGetStarted] = useState(false);

    return (
        <section className="relative px-16 py-5 mt-16 flex flex-col items-center max-desktop:px-24 max-desktop-sm:px-10">
            { getStarted && <GetStarted setGetStarted={setGetStarted} /> }
            <div className="flex items-center gap-x-4 w-1/2 max-desktop:w-[60%] max-desktop:gap-x-1 max-desktop-sm:gap-x-8">
                <img src="/images/arrow-icon.png" alt="arrow icon" />
                <div className="text-foreground">
                    <h1 className="text-4xl text-center font-semibold mb-7">Let us help you find what you're looking for</h1>
                    <p className="text-center text-lg">To get started, tell us a little about yourself</p>
                </div>
            </div>
            <div className="flex items-center gap-x-24 max-desktop:gap-x-10 border-b border-dashed border-[#8c8e90] pb-10">
                <div className="flex gap-x-12 items-center max-desktop:w-[80%] max-desktop:gap-x-6 max-desktop-sm:w-[85%]">
                    <div className="flex flex-col gap-y-10 items-end max-desktop:w-[30%]">
                        <p className="text-xl">I am looking for</p>
                        <p className="text-xl">to</p>
                    </div>
                    <div className="flex flex-col gap-y-10 items-start pt-14">
                        <select className="border-b border-b-dark-bg outline-none border-dashed text-lg px-3 text-primary-bg py-3 font-semibold" defaultValue="" onChange={e => setOptOne(e.target.value)}>
                            <option className="drop-down-links cursor-pointer mb-3 text-white text-lg bg-dropdown-border-color" value="">Choose an option</option>
                            <option className="drop-down-links cursor-pointer mb-3 text-white text-lg bg-dropdown-border-color" value="val">Loan or line of credit</option>
                            <option className="drop-down-links cursor-pointer mb-3 text-white text-lg bg-dropdown-border-color" value="val">Business services</option>
                            <option className="drop-down-links cursor-pointer mb-3 text-white text-lg bg-dropdown-border-color" value="val">Banking solutions for high-growth startups</option>
                        </select>
                        <select className="border-b border-b-dark-bg outline-none border-dashed text-lg px-3 text-primary-bg py-3 font-semibold w-full" defaultValue="" onChange={e => setOptTwo(e.target.value)}>
                            <option className="drop-down-links cursor-pointer mb-3 text-white text-lg bg-dropdown-border-color" value="">Choose an option</option>
                            <option className="drop-down-links cursor-pointer mb-3 text-white text-lg bg-dropdown-border-color" value="val">Get my business started</option>
                            <option className="drop-down-links cursor-pointer mb-3 text-white text-lg bg-dropdown-border-color" value="val">Help run or expand my business</option>
                        </select>
                        <button
                        className={`${(optOne && optTwo) ? 'bg-primary-bg' : 'bg-[#8c8e90]'} ${(optOne && optTwo) ? 'cursor-pointer' : 'cursor-default'}
                        ${(optOne && optTwo) ? 'hover:bg-dark-bg' : ''}
                        self-center text-white px-[1rem] py-[0.3rem] rounded-cta-primary-border-radius max-desktop:mt-4`}
                        disabled={(optOne && optTwo) ? false : true}
                        onClick={() => setGetStarted(!getStarted)}
                        >
                            Show me my solutions
                        </button>
                    </div>
                </div>
                <div className="max-desktop:w-[25%]">
                    <img src="/images/solution-finder.jpg" alt="solution finder image" />
                </div>
            </div>
            <p className="text-foreground mt-14 text-center max-desktop-sm:text-sm">Recommendations will show up here once your selections are made. Some or all documents, services, web pages or correspondence may be available in English only.</p>
            <h1 className="text-4xl font-semibold w-[84%] mt-16 max-desktop:w-[94%] max-desktop:leading-11 max-desktop-sm:w-[85%]">Get started with some of our most popular business banking offerings, solutions and resources</h1>
            <div className="grid grid-cols-4 gap-x-5 mt-16">
                <div className="flex flex-col justify-between">
                    <a href="https://www.chase.com/business/checking?jp_aid_a=73c54213-5db6-4680-a67a-c559de862134&amp;jp_aid_p=bb_home/quadtile1"
                    className="border border-dotted border-transparent hover:border-foreground"
                    >
                        <img src="/images/cfb-check-deposit-quad.avif" alt="Business checking accounts" />
                        <span className="block text-sm mt-8">DESIGNED FOR YOUR BUSINESS</span>
                        <h3 className="text-2xl w-[80%] tracking-wider my-7 max-desktop:w-full max-desktop:text-[1.36rem]">Business checking accounts</h3>
                    </a>
                    <p className="text-xs text-foreground">Whatever your business’s size or industry, we offer checking solutions that are built to meet your needs, support your vision and keep you moving forward.</p>
                    <a
                    href="https://www.chase.com/business/checking?jp_aid_a=73c54213-5db6-4680-a67a-c559de862134&amp;jp_aid_p=bb_home/quadtile1"
                    rel="noopener"
                    className="bg-primary-bg text-white rounded-cta-primary-border-radius py-1.5 hover:bg-dark-bg inline-block mt-9 text-center w-[60%] btn-content-driven xpins-click link"
                    aria-hidden="false"
                    >
                        <span className="sc-73a9a8bc-0 eGZKFb btn-primary-button-text btn-not-inverse">Continue</span>
                    </a>
                </div>
                <div className="flex flex-col justify-between">
                    <a href="https://www.chase.com/business/banking/savings?jp_aid_a=f78daba5-d394-46a8-8995-126fb6d78518&jp_aid_p=bb_home/quadtile2"
                    className="border border-dotted border-transparent hover:border-foreground"
                    >
                        <img src="/images/cfb-savings-online-quad.avif" alt="Business savings" />
                        <span className="block text-sm mt-8">FOCUS ON TOMORROW</span>
                        <h3 className="text-2xl w-[80%] tracking-wider my-7 max-desktop:w-full">Business savings</h3>
                    </a>
                    <p className="text-xs text-foreground">With a Chase business savings account, you can help grow your money and bring future goals within reach.</p>
                    <a
                    href="https://www.chase.com/business/banking/savings?jp_aid_a=f78daba5-d394-46a8-8995-126fb6d78518&jp_aid_p=bb_home/quadtile2"
                    rel="noopener"
                    className="bg-primary-bg text-white rounded-cta-primary-border-radius py-1.5 hover:bg-dark-bg inline-block mt-9 text-center w-[60%] btn-content-driven xpins-click link"
                    aria-hidden="false"
                    >
                        <span className="sc-73a9a8bc-0 eGZKFb btn-primary-button-text btn-not-inverse">Continue</span>
                    </a>
                </div>
                <div className="flex flex-col justify-between">
                    <a href="https://www.chase.com/business/knowledge-center?jp_aid_a=T_68909&jp_aid_p=bb_home/quadtile3"
                    className="border border-dotted border-transparent hover:border-foreground"
                    >
                        <img src="/images/biz-couple-tablet.avif" alt="Knowledge center" />
                        <span className="block text-sm mt-8">KNOWLEDGE CENTER</span>
                        <h3 className="text-2xl w-[80%] tracking-wider my-7 max-desktop:w-full">Explore the knowledge center</h3>
                    </a>
                    <p className="text-xs text-foreground">View articles, videos and more to help you start, manage or grow your business.</p>
                    <a
                    href="https://www.chase.com/business/knowledge-center?jp_aid_a=T_68909&jp_aid_p=bb_home/quadtile3"
                    rel="noopener"
                    className="bg-primary-bg text-white rounded-cta-primary-border-radius py-1.5 hover:bg-dark-bg inline-block mt-9 text-center w-[60%] btn-content-driven xpins-click link"
                    aria-hidden="false"
                    >
                        <span className="sc-73a9a8bc-0 eGZKFb btn-primary-button-text btn-not-inverse">Continue</span>
                    </a>
                </div>
                <div className="flex flex-col justify-between">
                    <a href="https://creditcards.chase.com/business-credit-cards?CELL=6G3M&jp_aid_a=7e3fb2b2-25b5-4238-824b-f613623f8dd6&jp_aid_p=bb_home/quadtile4"
                    className="border border-dotted border-transparent hover:border-foreground"
                    >
                        <img src="/images/man-pottery-tile.avif" alt="Business credit card" />
                        <span className="block text-sm mt-8">Business credit card</span>
                        <h3 className="text-2xl tracking-wider my-7 max-desktop:w-full">Find the right credit card for your business.</h3>
                    </a>
                    <p className="text-xs text-foreground">Browse and compare business credit cards with rewards designed for your small business.</p>
                    <a
                    href="https://creditcards.chase.com/business-credit-cards?CELL=6G3M&jp_aid_a=7e3fb2b2-25b5-4238-824b-f613623f8dd6&jp_aid_p=bb_home/quadtile4"
                    rel="noopener"
                    className="bg-primary-bg text-white rounded-cta-primary-border-radius py-1.5 hover:bg-dark-bg inline-block mt-9 text-center w-[60%] btn-content-driven xpins-click link"
                    aria-hidden="false"
                    >
                        <span className="sc-73a9a8bc-0 eGZKFb btn-primary-button-text btn-not-inverse">Continue</span>
                    </a>
                </div>
            </div>
            <div className="mt-30 grid grid-cols-2">
                <div className="pl-4 max-desktop:pl-0">
                    <img src="/images/structured-text-icon.svg" className="pointer-events-none" alt="top-left-icon" />
                    <div className="px-9">
                        <h1 className="text-4xl font-semibold tracking-wide leading-10">Award-winning Innovation, Digital Experience and Overall Satisfaction - all in one bank.</h1>
                        <p className="text-2xl tracking-wide my-7">We're proud to be a Coalition Greenwich 2025 Best Bank for U.S. Small Business Banking award winner.</p>
                        <a href="https://media.chase.com/news/chase-earns-six-coalition-greenwich-awards" className="text-dropdown-border-color text-lg underline hover:text-primary-bg">Learn more</a>
                    </div>
                </div>
                <div className="border-l-2 border-l-primary-bg pl-6 pr-30 max-desktop:pr-16">
                    <div className="mb-10">
                        <h2 className="text-2xl">Business Checking</h2>
                        <p className="my-5 text-foreground">Whatever your business size or industry, we offer checking solutions that are built to meet your needs, support your visions, and keep you moving forward.</p>
                        <a href="https://www.chase.com/business/banking/checking">
                            <span className="border-b-2 border-b-primary-bg pb-1.5">Continue</span>
                            <span>&rarr;</span>
                        </a>
                    </div>
                    <div className="mb-10">
                        <h2 className="text-2xl">Payment Solutions</h2>
                        <p className="my-5 text-foreground">A complete suite of merchant services to accept credit cards, made simple and secure.</p>
                        <a href="https://www.chase.com/business/payments">
                            <span className="border-b-2 border-b-primary-bg pb-1.5">Continue</span>
                            <span>&rarr;</span>
                        </a>
                    </div>
                    <div className="mb-10">
                        <h2 className="text-2xl">Business Credit Cards</h2>
                        <p className="my-5 text-foreground">Find the best business credit card for you. Get rewarded on expenses with new cardmember bonus offers, and by earning cash back rewards, airline miles, or credit card reward points on all your business purchases.</p>
                        <a href="https://creditcards.chase.com/business-credit-cards?CELL=6ZKV">
                            <span className="border-b-2 border-b-primary-bg pb-1.5">Continue</span>
                            <span>&rarr;</span>
                        </a>
                    </div>
                </div>
            </div>
            <div className="mt-10">
                <h1 className="font-semibold text-4xl text-center my-12 w-[90%] mx-auto max-desktop:my-2">See how business owners are benefiting from Chase for Business</h1>
                <div className="flex items-center justify-between px-24 max-desktop:px-8 max-desktop-sm:px-4">
                    <div className="border border-black w-[34rem] relative max-desktop:w-[28rem] max-desktop-sm:w-[22rem]">
                        <img src="/images/image.jpg" alt="Chase for Business customers" />
                        {/* <div className="absolute left-0 bottom-0 w-[4rem]">
                            <img src="/images/play-video.png" alt="play-video" title="Plays video, Fredric Alexander business owners testimonal" />
                        </div> */}
                    </div>
                    <div className="w-[30rem] px-8 pt-15 max-desktop:mt-0">
                        <h3 className="text-[1.06rem]">
                            Chase for Business customers
                            <a href="https://www.chase.com/content/dam/chaseux-fragments/en/chase-footnotes-and-disclosures/business/testimonials" className="text-primary-bg text-base">1</a>
                        </h3>
                        <br />
                        <p className="font-semibold text-2xl max-desktop-sm:w-[82%]">"Through Chase we became certified through the National Gay and Lesbian Chamber of Commerce and are now officially an LGBTQIA+ owned business."</p>
                        <br />
                        <br />
                        <p className="text-[1.06rem]">
                            Freddy Godinez and Alexander Stabler, Co-founders, Fredric Alexander
                            <br />
                            <br />
                            Real business owners compensated
                        </p>
                    </div>
                </div>
                <br />
                <br />
                <br />
                <div className="mt-20 max-desktop:mt-10">
                    <p className="text-sm">
                        <span>1</span>
                        The testimonials on this page or provided via linked videos are the sole opinions, findings or experiences of our customer and not those of JPMorgan Chase Bank, N.A. or any of its affiliates. These opinions, findings, or experiences may not be representative of what all customers may achieve. JPMorgan Chase Bank, N.A. or any of its affiliates are not liable for decisions made or actions taken in reliance on any of the testimonial information provided. Real customers compensated.
                        <br />
                        <br />
                        Deposit, credit card and lending products provided by JPMorgan Chase Bank, N.A. Member FDIC
                        <br />
                        <br />
                        Merchant services are provided by Chase Payment Solutions, a service trademark of Paymentech, LLC, a subsidiary of JPMorgan Chase Bank, N.A.
                    </p>
                </div>
            </div>
        </section>
    );
}