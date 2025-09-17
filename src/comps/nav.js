"use client";
import Image from "next/image";
import Link from "next/link";
import Dropdown from "rc-dropdown";
import 'rc-dropdown/assets/index.css';

export default function Nav() {
    return (
        <header className="sc-ed41a841-0 bgKQdO">
            <div className="h-[0.5rem] brown-gradient" />
            <nav className="sc-11b09c17-1 sc-11b09c17-2 ksALhD kUkioo mds-px-at-0-4 mds-px-at-576-5 px-16 py-4 
            max-desktop-sm:px-10
            ">
                <div className="flex justify-between items-center mt-2">
                    <a href="/">
                        <Image src="/images/logo-header.png" alt="logo" width={400} height={300} />
                    </a>
                    {/* <button className="bg-primary-bg rounded-cta-primary-border-radius px-3.5 py-1.5 mt-3 text-white hover:bg-dark-bg cursor-pointer max-tablet:opacity-0 max-tablet:cursor-default">Sign In</button> */}
                </div>
                <div className="flex items-center gap-x-6 mt-6 max-desktop:gap-x-8 max-tablet:hidden">
                    <Dropdown
                        trigger={['click']}
                        overlay={
                            <ul className="bg-white dropdown-box-shadow dropdown-menu-border px-6 py-2" role="menu">
                                <li key={5} className="drop-down-links-2" role="none"><Link href="/business-services" className="hover:text-primary-bg hover:border-b border-b-primary-bg" role="menuitem" data-pt-name="hd_sm_bb_bus-svcs" rel="noopener" aria-current="false" aria-hidden="false"><span>Business services</span></Link></li>
                                <li key={3} className="drop-down-links-2" role="none"><Link href="/retirement" className="hover:text-primary-bg hover:border-b border-b-primary-bg" role="menuitem" data-pt-name="hd_sm_bb_retirement" rel="noopener" aria-current="false" aria-hidden="false"><span>Retirement</span></Link></li>
                                <li key={1} className="drop-down-links-2" role="none"><a href="https://www.chase.com/business/banking/checking" className="hover:text-primary-bg hover:border-b border-b-primary-bg" role="menuitem" data-pt-name="hd_sm_bb_checking" rel="noopener" aria-current="false" aria-hidden="false"><span>Checking</span></a></li>
                                <li key={2} className="drop-down-links-2" role="none"><a href="https://www.chase.com/business/banking/savings" className="hover:text-primary-bg hover:border-b border-b-primary-bg" role="menuitem" data-pt-name="hd_sm_bb_savings" rel="noopener" aria-current="false" aria-hidden="false"><span>Savings</span></a></li>
                                <li key={6} className="drop-down-links-2" role="none"><a href="https://www.chase.com/personal/investments/business" className="hover:text-primary-bg hover:border-b border-b-primary-bg" role="menuitem" data-pt-name="hd_sm_bb_investing-jpm" rel="noopener" aria-current="false" aria-hidden="false"><span>Investing with J.P. Morgan</span></a></li>
                            </ul>
                        }>
                        <button className="text-sm cursor-pointer border-b-4 border-b-transparent hover:text-primary-bg hover:border-b-4 hover:border-b-primary-bg">Checking & more</button>
                    </Dropdown>
                    <Dropdown
                        trigger={['click']}
                        overlay={
                            <ul className="bg-white dropdown-box-shadow dropdown-menu-border px-6 py-2" role="menu">
                                <li key={1} className="drop-down-links-2" role="none"><a href="https://www.chase.com/business/banking/loans" className="hover:text-primary-bg hover:border-b border-b-primary-bg" role="menuitem" data-pt-name="hd_sm_bb_checking" rel="noopener" aria-current="false" aria-hidden="false"><span>Loans overview</span></a></li>
                                <li key={2} className="drop-down-links-2" role="none"><a href="https://www.chase.com/business/banking/loans/business-line-of-credit" className="hover:text-primary-bg hover:border-b border-b-primary-bg" role="menuitem" data-pt-name="hd_sm_bb_savings" rel="noopener" aria-current="false" aria-hidden="false"><span>Business line of credit</span></a></li>
                                <li key={3} className="drop-down-links-2" role="none"><a href="https://www.chase.com/business/banking/loans/term-loans" className="hover:text-primary-bg hover:border-b border-b-primary-bg" role="menuitem" data-pt-name="hd_sm_bb_retirement" rel="noopener" aria-current="false" aria-hidden="false"><span>Small business loans</span></a></li>
                                <li key={4} className="drop-down-links-2" role="none"><a href="https://www.chase.com/business/banking/loans/commercial-real-estate" className="hover:text-primary-bg hover:border-b border-b-primary-bg" role="menuitem" data-pt-name="hd_sm_bb_bank-solution" rel="noopener" aria-current="false" aria-hidden="false"><span>Commercial real estate financing</span></a></li>
                            </ul>
                        }>
                        <button className="text-sm cursor-pointer border-b-4 border-b-transparent hover:text-primary-bg hover:border-b-4 hover:border-b-primary-bg">Loans & financing</button>
                    </Dropdown>
                    <Dropdown
                        trigger={['click']}
                        overlay={
                            <ul className="bg-white dropdown-box-shadow dropdown-menu-border px-6 py-2" role="menu">
                                <hr key={2} className="bg-foreground w-[3.125rem] h-0.5" />
                                <li key={3} className="drop-down-links-2" role="none"><a href="https://creditcards.chase.com/business-credit-cards?CELL=6HK5" className="hover:text-primary-bg hover:border-b border-b-primary-bg" role="menuitem" data-pt-name="hd_sm_bb_savings" rel="noopener" aria-current="false" aria-hidden="false"><span>View all business cards</span></a></li>
                            </ul>
                        }>
                        <button className="text-sm cursor-pointer border-b-4 border-b-transparent hover:text-primary-bg hover:border-b-4 hover:border-b-primary-bg">Business credit cards</button>
                    </Dropdown>
                    <Dropdown
                        trigger={['click']}
                        overlay={
                            <ul className="bg-white dropdown-box-shadow dropdown-menu-border px-6 py-2" role="menu">
                                <li key={1} className="drop-down-links-2" role="none"><a href="https://www.chase.com/business/contact-us" className="hover:text-primary-bg hover:border-b border-b-primary-bg" role="menuitem" data-pt-name="hd_sm_bb_checking" rel="noopener" aria-current="false" aria-hidden="false"><span>See all options</span></a></li>
                                <hr key={2} className="bg-foreground w-[3.125rem] h-0.5" />
                                <li key={3} className="drop-down-links-2" role="none"><a href="https://www.chase.com/business/support/banking/fraud-protection" className="hover:text-primary-bg hover:border-b border-b-primary-bg" role="menuitem" data-pt-name="hd_sm_bb_savings" rel="noopener" aria-current="false" aria-hidden="false"><span>Protect your business</span></a></li>
                                <li key={4} className="drop-down-links-2" role="none"><a href="https://merchantservices.chase.com/support" className="hover:text-primary-bg hover:border-b border-b-primary-bg" role="menuitem" data-pt-name="hd_sm_bb_retirement" rel="noopener" aria-current="false" aria-hidden="false"><span>Payment solutions support</span></a></li>
                                <li key={5} className="drop-down-links-2" role="none"><a href="https://www.chase.com/business/banking/services/ppp/loan-forgiveness" className="hover:text-primary-bg hover:border-b border-b-primary-bg" role="menuitem" data-pt-name="hd_sm_bb_retirement" rel="noopener" aria-current="false" aria-hidden="false"><span>PPP Loan Forgiveness</span></a></li>
                            </ul>
                        }>
                        <button className="text-sm cursor-pointer border-b-4 border-b-transparent hover:text-primary-bg hover:border-b-4 hover:border-b-primary-bg">Help & support</button>
                    </Dropdown>
                    <Dropdown
                        trigger={['click']}
                        overlay={
                            <ul className="bg-white dropdown-box-shadow dropdown-menu-border px-8 py-2" role="menu">
                                <li key={1} className="drop-down-links-2" role="none"><a href="https://www.chase.com/business/resource-center" className="hover:text-primary-bg hover:border-b border-b-primary-bg" role="menuitem" data-pt-name="hd_sm_bb_checking" rel="noopener" aria-current="false" aria-hidden="false"><span>See all resources</span></a></li>
                            </ul>
                        }>
                        <button className="text-sm cursor-pointer border-b-4 border-b-transparent hover:text-primary-bg hover:border-b-4 hover:border-b-primary-bg">Resource center</button>
                    </Dropdown>
                </div>
            </nav>
        </header>
    )
}