import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return(
        <footer className="px-16 mt-10 max-desktop:px-24 max-desktop-sm:px-10">
            <Link href="/" className="inline-block mb-7">
                <Image src="/images/logo-footer.png" alt="logo" width={250} height={250} />
            </Link>
            <div className="grid grid-cols-4 gap-x-7 gap-y-10">
                <div className="">
                    <h3 className="text-foreground">Business Checking</h3>
                    <hr className="text-dark-bg w-[2.5rem] my-3" />
                    <p className="text-xs">
                        Chase offers a variety of 
                        {` `}<a href="https://www.chase.com/business/banking/checking" className="underline text-primary-bg">business checking accounts</a> for small, mid-sized and large businesses. Compare our 
                        {` `}<a href="https://www.chase.com/business/banking/checking" className="underline text-primary-bg">business checking solutions</a> to help you find the right checking account for you.
                    </p>
                </div>
                <div className="">
                    <h3 className="text-foreground">Business Loans</h3>
                    <hr className="text-dark-bg w-[2.5rem] my-3" />
                    <p className="text-xs">
                        Finance your small business with
                        {` `}<a href="https://www.chase.com/business/banking/loans" className="underline text-primary-bg">business loans</a> from Chase. Find a variety of financing options including
                        {` `}<a href="https://www.chase.com/business/banking/loans/sba-financing" className="underline text-primary-bg">SBA loans</a> commercial financing and a 
                        {` `}<a href="https://www.chase.com/business/banking/loans/business-line-of-credit" className="underline text-primary-bg">business line of credit</a> to invest in the future of your business.
                    </p>
                </div>
                <div className="">
                    <h3 className="text-foreground">Business Credit Cards</h3>
                    <hr className="text-dark-bg w-[2.5rem] my-3" />
                    <p className="text-xs">
                        Find and apply for the Chase for Business credit card best suited for your business. Compare the benefits of
                        {` `}<a href="https://creditcards.chase.com/business-credit-cards" className="underline text-primary-bg">Chase for Business credit cards.</a>
                    </p>
                </div>
                <div className="">
                    <h3 className="text-foreground">Payment Solutions</h3>
                    <hr className="text-dark-bg w-[2.5rem] my-3" />
                    <p className="text-xs">
                        Accept debit and credit cards with convenient
                        {` `}<a href="https://www.chase.com/business/payments" className="underline text-primary-bg">payment solutions</a> wherever you do business: in-store, online, and on-the-go. Explore our
                        {` `}<a href="https://www.chase.com/business/payments/pos-system" className="underline text-primary-bg">point-of-sale systems,</a> credit card terminals, invoicing solution and
                        {` `}<a href="https://www.chase.com/business/payments/authorize-net" className="underline text-primary-bg">payment gateway</a> 
                    </p>
                </div>
                <div className="">
                    <h3 className="text-foreground">Business Savings</h3>
                    <hr className="text-dark-bg w-[2.5rem] my-3" />
                    <p className="text-xs">
                        Chase offers a variety of
                        {` `}<a href="https://www.chase.com/business/banking/savings" className="underline text-primary-bg">business savings accounts</a> including Total Savings, Premier Savings and a  
                        {` `}<a href="https://www.chase.com/business/banking/savings/business-cd" className="underline text-primary-bg">business CD.</a> 
                        {` `}<a href="https://www.chase.com/business/banking/savings/business-savings" className="underline text-primary-bg">Compare savings account</a> to help you find the right business savings account for you.
                    </p>
                </div>
                <div className="">
                    <h3 className="text-foreground">Business Debit Cards</h3>
                    <hr className="text-dark-bg w-[2.5rem] my-3" />
                    <p className="text-xs">
                        A convenient way to pay and access ATMs – money is deducted right from your
                        {` `}<a href="https://www.chase.com/business/banking/checking" className="underline text-primary-bg">business checking account.</a> Make deposits and withdrawals at the ATM with your   
                        {` `}<a href="https://www.chase.com/business/banking/services/account-management/business-debit-cards" className="underline text-primary-bg">business debit card</a>
                    </p>
                </div>
                <div className="">
                    <h3 className="text-foreground">Commercial Banking</h3>
                    <hr className="text-dark-bg w-[2.5rem] my-3" />
                    <p className="text-xs">
                        <a href="https://www.jpmorgan.com/commercial-banking" className="underline text-primary-bg">Commercial Banking</a>  provides businesses with annual revenues ranging from $20 million to more than $2 billion with a range of domestic and international solutions including  
                        {` `}<a href="https://www.jpmorgan.com/global/cib/investment-banking" className="underline text-primary-bg">investment banking</a> and
                        {` `}<a href="https://am.jpmorgan.com/us/asset-management/welcome/" className="underline text-primary-bg">asset management</a>  — designed to help you achieve your business goals.
                    </p>
                </div>
                <div className="">
                    <h3 className="text-foreground">Business Services</h3>
                    <hr className="text-dark-bg w-[2.5rem] my-3" />
                    <p className="text-xs">
                        We’re here to help with your
                        {` `}<a href="https://www.chase.com/business/banking/services" className="underline text-primary-bg">business banking needs</a> from 
                        {` `}<a href="https://www.chase.com/business/banking/services/pay-and-transfer" className="underline text-primary-bg">payment processing</a> to
                        {` `}<a href="https://www.chase.com/business/banking/services/collect-and-deposit/wire-transfers" className="underline text-primary-bg">foreign exchange</a> Chase Business Banking has solutions and services that work for you.
                    </p>
                </div>
                <div className="">
                    <h3 className="text-foreground">Retirement Plans</h3>
                    <hr className="text-dark-bg w-[2.5rem] my-3" />
                    <p className="text-xs">
                        Help your employees plan, save, and invest for their future with
                        {` `}<a href="https://www.chase.com/business/banking/retirement" className="underline text-primary-bg">401(k) plan</a> solutions. J.P. Morgan’s low cost retirement plans are built for you and your employees.
                    </p>
                </div>
            </div>
            <div className="my-10 flex items-center gap-x-4">
                <a href="https://www.facebook.com/chase">
                    <img src="/images/icons/fb.png" alt="facebook icon" />
                </a>
                <a href="https://instagram.com/chase">
                    <img src="/images/icons/ig.png" alt="instagram icon" />
                </a>
                <a href="https://twitter.com/Chase">
                    <img src="/images/icons/x.png" alt="twitter/X icon" />
                </a>
                <a href="https://www.youtube.com/chase">
                    <img src="/images/icons/yt.png" alt="youtube icon" />
                </a>
                <a href="https://www.linkedin.com/company/chase?trk=company_logo">
                    <img src="/images/icons/in.png" alt="linkedin icon" />
                </a>
                <a href="https://www.pinterest.com/chase/">
                    <img src="/images/icons/pin.png" alt="pinterest icon" />
                </a>
            </div>
            <div className="grid grid-cols-2 gap-x-6 mb-10">
                <p className="text-[#825a96] text-xs">“Chase,” “JPMorgan,” “JPMorgan Chase,” the JPMorgan Chase logo and the Octagon Symbol are trademarks of JPMorgan Chase Bank, N.A. JPMorgan Chase Bank, N.A. is a wholly-owned subsidiary of JPMorgan Chase & Co.</p>
                <div className="flex flex-wrap gap-x-8 gap-y-5 mb-6">
                    <a href="https://www.chase.com/digital/resources/about-chase" className="text-[#825a96] underline text-sm hover:text-primary-bg">About Chase</a>
                    <a href="https://www.jpmorgan.com/global" className="text-[#825a96] underline text-sm hover:text-primary-bg">J.P Morgan</a>
                    <a href="https://www.jpmorganchase.com/" className="text-[#825a96] underline text-sm hover:text-primary-bg">J.P Morgan Chase & Co</a>
                    <a href="https://media.chase.com/" className="text-[#825a96] underline text-sm hover:text-primary-bg">Media Center</a>
                    <a href="https://careers.jpmorgan.com/US/en/chase" className="text-[#825a96] underline text-sm hover:text-primary-bg">Careers</a>
                    <a href="https://www.chase.com/business/resources/sitemap" className="text-[#825a96] underline text-sm hover:text-primary-bg">Site Map</a>
                    <a href="https://www.chase.com/digital/resources/privacy-security/privacy/online-privacy-policy" className="text-[#825a96] underline text-sm hover:text-primary-bg">Privacy</a>
                    <a href="https://www.chase.com/digital/resources/privacy-security" className="text-[#825a96] underline text-sm hover:text-primary-bg">Security</a>
                    <a href="https://www.chase.com/digital/resources/terms-of-use" className="text-[#825a96] underline text-sm hover:text-primary-bg">Terms-of-use</a>
                    <a href="https://www.chase.com/digital/resources/accessibility" className="text-[#825a96] underline text-sm hover:text-primary-bg">Accessibility</a>
                    <a href="https://optout.aboutads.info/?locale=en-US" className="text-[#825a96] underline text-sm hover:text-primary-bg">AdChoices</a>
                    <a href="https://survey.experience.chase.com/jfe/form/SV_0rBuvmGXX6OhYEJ" className="text-[#825a96] underline text-sm hover:text-primary-bg">Give Feedback</a>
                    <p className="text-[#825a96]">Member FDIC</p>
                    <p className="text-[#825a96]">Equal Housing Opportunity</p>
                </div>
            </div>
            <p className="text-[#825a96] text-sm">© 2025 JPMorgan Chase & Co.</p>
        </footer>
    )
}