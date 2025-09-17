import Footer from "@/comps/footer";
import Nav from "@/comps/nav";


export default function Retirement() {
    return(
        <>
            <Nav />
            <main className="px-16 py-10">
                <div className="px-12 mb-8">
                    <div className="pl-16">
                        <h1 className="font-semibold text-4xl tracking-wider mb-6">Benefits of Everyday 401(k) by J.P. Morgan:</h1>
                        <p className="font-semibold">Our plans are designed to help build retirement savings for you and your employees</p>
                    </div>
                    <div className="grid grid-cols-3 px-8 mt-8 py-12">
                        <div className="p-8">
                            <div className="mb-4">
                                <img src="/mds_ill_money_linear.svg" alt="money logo" />
                            </div>
                            <h2 className="text-3xl">Low costs and tax credits</h2>
                            <ul className="list-disc mt-4 pl-10">
                                <li>Everyday 401(k) offers multiple low-cost options for small businesses.</li>
                                <li>Business owners with 2 or more employees can enjoy up to $5,000/year in tax credits Footnote1Opens overlay and a tax credit for employer contributions up to $1,000/employee. <sup><a href="https://www.chase.com/content/dam/chaseux-fragments/en/chase-footnotes-and-disclosures/business/banking/retirement/irs-code-45ef" className="text-primary-bg">2</a></sup></li>
                            </ul>
                        </div>
                        <div className="border-black border-l border-r  p-8">
                            <div className="mb-4">
                                <img src="/mds_ill_devices_laptop_linear.svg" alt="laptop logo" />
                            </div>
                            <h2 className="text-3xl">Simple solutions for your business</h2>
                            <ul className="list-disc mt-4 pl-10">
                                <li>Our Solo, Core and Plus plans offer easy set-ups.</li>
                                <li>You can customize our Plus plan to meet your unique business needs.</li>
                            </ul>
                        </div>
                        <div className="p-8">
                            <div className="mb-4">
                                <img src="/mds_ill_support_call_center_linear.svg" alt="call logo" />
                            </div>
                            <h2 className="text-3xl">Dedicated and personal assistance</h2>
                            <ul className="list-disc mt-4 pl-10">
                                <li>First, your onboarding specialist will assess your business needs and discuss your options so you can identify a plan.</li>
                                <li>Then, your client success manager will give you guidance, provide assistance and help manage the day-to-day running of the plan throughout its lifetime.</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="p-12 bg-[#f5f7f7]">
                    <div className="pl-16">
                        <h1 className="font-semibold text-4xl tracking-wider mb-6">Choose from three plan options</h1>
                        <p className="font-semibold">Below are key features of three of our plan options.</p>
                    </div>
                    <div className="grid grid-cols-3 px-8 mt-8">
                        <div className="p-8  flex flex-col justify-between">
                            <div className="mb-4">
                                <img src="/images/mds_ill_nest_egg_linear.webp" alt="solo" />
                            </div>
                            <div>
                                <h2 className="text-3xl tracking-wider">Solo</h2>
                                <p className="my-6">Built specifically for business owners and an optional, eligible spouse.</p>
                                <span className="font-semibold text-lg">Plans start at $45 per month</span>
                            </div>
                            <ul className="list-disc pl-10">
                                <li>Allocate up to $70,000 per year for yourself</li>
                                <li>Allocate up to $70,000 per year for an eligible spouse that earns income from the business</li>
                                <li>Take advantage of pre-tax and Roth options</li>
                                <li>A one-time $350 start-up fee for a new 401(k) is required; .15% asset fee</li>
                            </ul>
                            <a href="https://www.jpmorgansolo401k.com/" className="flex gap-x-3 text-sm hover:text-primary-bg items-end mt-4">
                                <p className="border-b-2 border-b-primary-bg">Solo Plan</p>
                                <span>&rarr;</span>
                            </a>
                        </div>
                        <div className="border-black border-l border-r p-8 flex flex-col justify-between">
                            <div className="mb-4">
                                <img src="/images/mds_ill_shield_linear_gry.avif" alt="core" />
                            </div>
                            <div>
                                <h2 className="text-3xl tracking-wider">Core</h2>
                                <p className="my-6">Built for business owners who want to make employer contributions.</p>
                                <span className="font-semibold text-lg">
                                    $100 per plan per month
                                    <br />
                                    $6 per participant per month <sup><a href="https://www.chase.com/content/dam/chaseux-fragments/en/chase-footnotes-and-disclosures/business/banking/retirement/401k-participant-fee" className="text-primary-bg">3</a></sup>
                                </span>
                            </div>
                            <ul className="list-disc pl-10">
                                <li><a href="https://www.chase.com/business/knowledge-center/manage/401k-plan" className="text-primary-bg">Safe harbor plan</a></li>
                                <li>Easier plan administration</li>
                                <li>Automated recordkeeping and plan testing</li>
                                <li>A one-time $500 start-up fee for a new 401(k) is required</li>
                            </ul>
                            <a href="https://www.chase.com/business/banking/retirement/lead-form" className="flex gap-x-3 text-sm hover:text-primary-bg items-end mt-4">
                                <p className="border-b-2 border-b-primary-bg">Continue</p>
                                <span>&rarr;</span>
                            </a>
                        </div>
                        <div className="p-8 flex flex-col justify-between">
                            <div className="mb-4">
                                <img src="/images/mds_ill_people_employee_add_linear_gry.avif" alt="plus" />
                            </div>
                            <div>
                                <h2 className="text-3xl tracking-wider">Plus</h2>
                                <p className="my-6">Built to help maximize business owners’ savings and provide the most customization of plan features.</p>
                                <span className="font-semibold text-lg">
                                    $100 per plan per month
                                    <br />
                                    $6 per participant per month <sup><a href="https://www.chase.com/content/dam/chaseux-fragments/en/chase-footnotes-and-disclosures/business/banking/retirement/401k-participant-fee" className="text-primary-bg">3</a></sup>
                                </span>
                            </div>
                            <ul className="list-disc pl-10">
                                <li>Most flexibility to customize the plan</li>
                                <li>No required annual contributions</li>
                                <li>Support in conducting additional plan testing</li>
                                <li>A one-time $500 start-up fee for a new 401(k) is required. For existing 401(k) plans converting to Everyday 401(k), there is a $750 conversion fee instead.</li>
                            </ul>
                            <a href="https://www.chase.com/business/banking/retirement/lead-form" className="flex gap-x-3 text-sm hover:text-primary-bg items-end mt-4">
                                <p className="border-b-2 border-b-primary-bg">Continue</p>
                                <span>&rarr;</span>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="my-12 flex flex-col items-center">
                    <h2 className="font-semibold mb-6">Fill out a brief form to see which plan is right for you.</h2>
                    <a href="https://www.chase.com/business/banking/retirement/lead-form" className="inline-block px-4 py-1.5 rounded-lg bg-primary-bg text-white hover:text-white hover:bg-dark-bg">Continue</a>
                </div>
                <div className="px-18">
                    <img src="/images/break-image-2.avif" alt="break image" />
                    <div className="mt-10 w-[70%]">
                        <h2 className="text-3xl font-semibold mb-3">State-mandated legislation</h2>
                        <p>There is a developing trend among states to enact legislation requiring employers without retirement plans to enroll their employees in a payroll deduction individual retirement account (IRA) program run by the state. Employers will be required to automatically enroll their employees in the plan unless they actively opt out.</p>
                        <br />
                        <p>Select one of the four tabs directly below to locate your state. For all those that have passed legislation, you can click on the state in the map (or in the legend) for details.</p>
                        <br />
                        <span className="italic">Last updated: June 2025</span>
                    </div>
                </div>
            </main>
            <div className="px-30 bg-[#f5f7f7] grid grid-cols-2 items-center gap-x-4">
                <div className="px-16">
                    <h1 className="font-semibold text-4xl">Still have some questions?</h1>
                    <p className="font-semibold my-8">One of our dedicated team members will be happy to reach out, once you complete a form, to chat about retirement solutions for your business.</p>
                    <a href="https://www.chase.com/business/banking/retirement/lead-form" className="inline-block px-8 py-1.5 rounded-md bg-primary-bg text-white hover:text-white hover:bg-dark-bg">Contact us</a>
                </div>
                <div>
                    <img src="/images/have-questions.avif" alt="have questions?" />
                </div>
            </div>
            <Footer />
        </>
    )
}