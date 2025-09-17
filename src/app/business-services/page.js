import Footer from "@/comps/footer";
import Nav from "@/comps/nav";


export default function businessServices() {
    return(
        <>
            <Nav />
            <main className="w-[70%] mx-auto pb-10">
                <h1 className="text-4xl font-semibold my-12">We have every detail of your business covered</h1>
                <div className="grid grid-cols-3 gap-x-12 gap-y-20">
                    <div className="flex flex-col justify-between">
                        <div>
                            <img src="/images/fraud-security-2.avif" alt="fraud security" />
                            <h2 className="text-2xl mt-4">Fraud and Security Services</h2>
                        </div>
                        <div>
                            <p className="my-5">Fraud protection services help you safeguard your business by reducing your exposure to check and ACH debit fraud.</p>
                            <a href="https://www.jpmorgansolo401k.com/" className="flex gap-x-3 text-sm hover:text-primary-bg items-end mt-4">
                                <p className="border-b-2 border-b-primary-bg">Continue</p>
                                <span>&rarr;</span>
                            </a>
                        </div>
                    </div>
                    <div className="flex flex-col justify-between">
                        <div>
                            <img src="/images/collect-and-deposit.webp" alt="collect and deposit" />
                            <h2 className="text-2xl mt-4">Collect and Deposit Services</h2>
                        </div>
                        <div>
                            <p className="my-12">Payment-collection solutions to help you manage your revenue.</p>
                            <a href="https://www.chase.com/business/banking/services/collect-and-deposit" className="flex gap-x-3 text-sm hover:text-primary-bg items-end mt-4">
                                <p className="border-b-2 border-b-primary-bg">Continue</p>
                                <span>&rarr;</span>
                            </a>
                        </div>
                    </div>
                    <div className="flex flex-col justify-between">
                        <div>
                            <img src="/images/pay-transfer-services.avif" alt="pay and collect" />
                            <h2 className="text-2xl mt-4">Pay & Transfer Services</h2>
                        </div>
                        <div>
                            <p className="my-5">Pay employees or vendors, or send payments, all from one convenient place.</p>
                            <a href="https://www.chase.com/business/banking/services/pay-and-transfer" className="flex gap-x-3 text-sm hover:text-primary-bg items-end mt-4">
                                <p className="border-b-2 border-b-primary-bg">Continue</p>
                                <span>&rarr;</span>
                            </a>
                        </div>
                    </div>
                    <div className="flex flex-col justify-between">
                        <div>
                            <img src="/images/online-biz-banking.avif" alt="online banking" />
                            <h2 className="text-2xl mt-4">Online Business Banking</h2>
                        </div>
                        <div>
                            <p className="my-5">Easily manage your small business account anytime, from anywhere.</p>
                            <a href="https://www.chase.com/business/banking/services/online-banking" className="flex gap-x-3 text-sm hover:text-primary-bg items-end mt-4">
                                <p className="border-b-2 border-b-primary-bg">Continue</p>
                                <span>&rarr;</span>
                            </a>
                        </div>
                    </div>
                    <div className="flex flex-col justify-between">
                        <div>
                            <img src="/images/account-management-2.avif" alt="account management" />
                            <h2 className="text-2xl mt-4">Account Management</h2>
                        </div>
                        <div>
                            <p className="my-5">Keep track of your finances, while keeping your accounts safe.</p>
                            <a href="https://www.chase.com/business/banking/services/account-management" className="flex gap-x-3 text-sm hover:text-primary-bg items-end mt-4">
                                <p className="border-b-2 border-b-primary-bg">Continue</p>
                                <span>&rarr;</span>
                            </a>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    )
}