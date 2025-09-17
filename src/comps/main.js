"use client";
import '@splidejs/react-splide/css';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import GetStarted from './get-started';
import { useState } from 'react';

export default function Main() {
    const [getStarted, setGetStarted] = useState(false);

    return (
        <main id="main" className='relative'>
            { getStarted && <GetStarted setGetStarted={setGetStarted} /> }
            <div className="">
                <Splide options={{
                    pauseOnHover: false,
                    autoplay: true,
                    interval: 5000,
                    arrows: false,
                    pagination: false,
                    lazyLoad: true,
                    speed: 1000,
                    rewind: true
                }}>
                    {/* <SplideSlide>
                        <div className="jXAhSc px-24 max-desktop-sm:px-10 pt-12">
                            <div className="mb-1 pl-5">
                                <h1 className="text-4xl font-semibold mb-5 text-white max-desktop:mt-5">Chase for Business</h1>
                                <p className="text-white">From banking to payment acceptance to credit cards and local support, we offer flexible solutions to help you go far.</p>
                            </div>
                            <div className="grid grid-cols-2 gap-x-3 w-full">
                                <div className="flex flex-col justify-between">
                                    <a href="https://www.chase.com/personal/security-tips?jp_aid_a=70d791cf-9566-430f-92c4-25f6bd51f02f&jp_aid_p=bb_home/herotile1">
                                        <img src="/images/fraud-urg-app-hp-hero.avif" alt="earn-up-to-500" />
                                        <div className="sc-bbcd83aa-0 lenjuX text-dark-bg mt-10 flex flex-col gap-y-6 mb-8">
                                            <h2 className="text-xs">FRAUD PROTECTION</h2>
                                            <p className="text-2xl font-semibold">Don’t let a scam fool you</p>
                                        </div>
                                    </a>
                                    <div>
                                        <p className="mb-10">Scammers often try to create a sense of urgency by threatening to lock or close an account unless you give them information.</p>
                                        <a className="inline-block px-8 py-1.5 text-center rounded-lg bg-primary-bg text-white hover:bg-dark-bg" href="https://www.chase.com/personal/security-tips?jp_aid_a=70d791cf-9566-430f-92c4-25f6bd51f02f&jp_aid_p=bb_home/herotile1">Get more tips</a>
                                    </div>
                                </div>
                                <div className="flex flex-col justify-between">
                                    <a href="https://creditcards.chase.com/business-credit-cards/ink/premier?CELL=6G3K&jp_aid_a=T_71574&jp_aid_p=bb_home/herotile2">
                                        <img src="/images/biz-ink-unlim.png" alt="Ink Business Premier card" />
                                        <div className="sc-bbcd83aa-0 lenjuX text-dark-bg mt-10 flex flex-col gap-y-6 mb-8">
                                            <h2 className="text-xs">INK BUSINESS UNLIMITED<sup>®</sup></h2>
                                            <p className="text-2xl font-semibold">$750 bonus cash back</p>
                                        </div>
                                    </a>
                                    <div>
                                        <p className="mb-10">Plus, earn unlimited 1.5% cash back on every purchase made for your business with Ink Business Unlimited®. Terms apply.</p>
                                        <a className="inline-block px-10 py-1.5 text-center rounded-lg bg-primary-bg text-white hover:bg-dark-bg" href="https://creditcards.chase.com/business-credit-cards?CELL=6G3K&jp_aid_a=3c0b765d-8e43-4203-ac8b-96e43cc89df3&jp_aid_p=bb_home/herotile2">Continue</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SplideSlide> */}
                    <SplideSlide>
                        <div className="px-20 max-desktop-sm:px-10 grid grid-cols-2">
                            <div className="bg-dark-bg text-white h-[90%] px-24 py-16">
                                <h3>Small Business Loans</h3>
                                <br />
                                <h1 className="font-semibold text-5xl tracking-wider pr-8 leading-14">Financing for small businesses</h1>
                                <br />
                                <p>Find the ideal small business loan for you.</p>
                                <br />
                                <p>
                                    Joey Rossa
                                    <br />
                                    Owner, JMR Landscaping
                                    <br />
                                    Chase for Business customer
                                    <br />
                                    Participant compensated
                                </p>
                                <br />
                                <button onClick={() => setGetStarted(!getStarted)} className="inline-block cursor-pointer px-4 py-1.5 text-center rounded-lg bg-primary-bg text-white hover:text-dark-bg hover:bg-white">Let's talk</button>
                            </div>
                            <div className="">
                                <img src="/images/lending-hero.avif" alt="lending hero" />
                            </div>
                        </div>
                    </SplideSlide>
                    <SplideSlide>
                        <div className="px-20 max-desktop-sm:px-10 grid grid-cols-2">
                            <div className="bg-dark-bg text-white h-[90%] px-24 py-16">
                                <h1 className="font-semibold text-5xl tracking-wider">Small Business Loans</h1>
                                <br />
                                <p>Find the right business financing from a variety of options to help your business take off.</p>
                                <br />
                                <br />
                                <button onClick={() => setGetStarted(!getStarted)} className="inline-block cursor-pointer px-4 py-1.5 text-center rounded-lg bg-primary-bg text-white hover:text-dark-bg hover:bg-white">Get started</button>
                            </div>
                            <div>
                                <img src="/images/term-loans-hero.webp" alt="line of credit hero" />
                            </div>
                        </div>
                    </SplideSlide>
                    {/* <SplideSlide>
                        <div className="jXAhSc px-24 max-desktop-sm:px-10 pt-12">
                            <div className="mb-1 pl-5">
                                <h1 className="text-4xl font-semibold mb-5 text-white max-desktop:mt-5">Chase for Business</h1>
                                <p className="text-white">From banking to payment acceptance to credit cards and local support, we offer flexible solutions to help you go far.</p>
                            </div>
                            <div className="grid grid-cols-2 gap-x-3 w-full">
                                <div className="flex flex-col justify-between">
                                    <a href="https://account.chase.com/consumer/business/ads?jp_aid_a=T_87763&jp_aid_p=bb_home/herotile1">
                                        <img src="/images/earn-upto-500-arrow-OS-down-ht.jpg" alt="earn-up-to-500" />
                                        <div className="sc-bbcd83aa-0 lenjuX text-dark-bg mt-10 flex flex-col gap-y-6 mb-8">
                                            <h2 className="text-xs">NEW BUSINESS CUSTOMERS</h2>
                                            <p className="text-2xl font-semibold">Keep moving forward with Chase</p>
                                        </div>
                                    </a>
                                    <div>
                                        <p className="mb-10">Open a new Chase Business Complete Checking® account with qualifying activities.</p>
                                        <a className="inline-block px-8 py-1.5 text-center rounded-lg bg-primary-bg text-white hover:bg-dark-bg" href="https://account.chase.com/consumer/business/ads?jp_aid_a=T_87763&jp_aid_p=bb_home/herotile1">Open account</a>
                                    </div>
                                </div>
                                <div className="flex flex-col justify-between">
                                    <a href="https://creditcards.chase.com/business-credit-cards/ink/premier?CELL=6G3K&jp_aid_a=T_71574&jp_aid_p=bb_home/herotile2">
                                        <img src="/images/biz-ink-prem.webp" alt="Ink Business Premier card" />
                                        <div className="sc-bbcd83aa-0 lenjuX text-dark-bg mt-10 flex flex-col gap-y-6 mb-8">
                                            <h2 className="text-xs">INK BUSINESS PREMIER℠</h2>
                                            <p className="text-2xl font-semibold">$1,000 bonus cash back</p>
                                        </div>
                                    </a>
                                    <div>
                                        <p className="mb-10">Plus, earn a total of 2.5% cash back on eligible purchases made for your business with Ink Business Premier℠. Terms apply.</p>
                                        <a className="inline-block px-10 py-1.5 text-center rounded-lg bg-primary-bg text-white hover:bg-dark-bg" href="https://creditcards.chase.com/business-credit-cards/ink/cash?CELL=6G3K&jp_aid_a=T_84380&jp_aid_p=bb_home/herotile2">Continue</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SplideSlide> */}
                    <SplideSlide>
                        <div className="px-20 max-desktop-sm:px-10 grid grid-cols-2 bg-dark-bg py-10">
                            <div className="bg-dark-bg text-white h-[90%] px-20 py-16">
                                <h1 className="font-semibold text-5xl tracking-wider">Commercial Real Estate Financing</h1>
                                <br />
                                <p>Add value to your business, plus eliminate leasing uncertainties by buying, renovating or refinancing owner-occupied real estate.</p>
                                <br />
                                <button onClick={() => setGetStarted(!getStarted)} className="inline-block cursor-pointer px-2 py-1.5 text-center rounded-lg bg-primary-bg text-white hover:text-dark-bg hover:bg-white">Let's talk</button>
                            </div>
                            <div>
                                <img src="/images/re2.webp" alt="real estate hero" />
                            </div>
                        </div>
                    </SplideSlide>
                    <SplideSlide>
                        <div className="px-20 max-desktop-sm:px-10 grid grid-cols-2">
                            <div className="bg-dark-bg text-white h-[90%] px-24 py-16">
                                <h3>EVERYDAY 401(K) BY J.P. MORGAN</h3>
                                <br />
                                <h1 className="font-semibold text-4xl tracking-wider pr-8">Find an Everyday 401(k) plan that's right for your businesses</h1>
                                <br />
                                <p>Setting up a business retirement plan can be much easier and more affordable than you think..</p>
                                <br />
                                <p>Complete a form and a dedicated team member from J.P. Morgan will help you understand your options so you can identify a plan that meets the needs of your business.</p>
                                <br />
                                <button onClick={() => setGetStarted(!getStarted)} className="inline-block cursor-pointer px-4 py-1.5 text-center rounded-lg bg-primary-bg text-white hover:text-dark-bg hover:bg-white">Get started</button>
                            </div>
                            <div>
                                <img src="/images/retirement-hero.avif" alt="retirement hero" />
                            </div>
                        </div>
                    </SplideSlide>
                    <SplideSlide>
                        <div className="px-20 max-desktop-sm:px-10 grid grid-cols-2 bg-dark-bg py-10">
                            <div className="bg-dark-bg text-white h-[90%] px-24 py-16">
                                <h3>LOANS & FINANCING</h3>
                                <br />
                                <h1 className="font-semibold text-5xl tracking-wider pr-8">Chase business line of credit</h1>
                                <br />
                                <p>Access the financing you need when you need it, whether you’re managing cash flow or investing in growth.</p>
                                <br />
                                <button onClick={() => setGetStarted(!getStarted)} className="inline-block cursor-pointer px-4 py-1.5 text-center rounded-lg bg-primary-bg text-white hover:text-dark-bg hover:bg-white">Let's talk</button>
                            </div>
                            <div>
                                <img src="/images/line-of-credit-hero.webp" alt="line of credit hero" />
                            </div>
                        </div>
                    </SplideSlide>
                </Splide>
            </div>
        </main>
    )
}