import { useState } from "react";
import SBA from "./sba";

export default function CRE({ ans, setWaiting, setAns, setStage }) {
    let t = [];
    const [sba, setSba] = useState(false);

    return (
        <div className="">
            <h1 className="text-center">Commercial Real Estate Loan Specifics</h1>
            <div className="mt-5 mb-8">
                <form onSubmit={e => {
                    e.preventDefault();

                    setAns([...ans, ...t]);
                    setWaiting(true);
                    setTimeout(() => {
                        setWaiting(false);
                        setSba(true);
                        setStage(5);
                    }, 2500);
                }}>
                    <div className="mb-6">
                        <label className="rc block msg bg-primary-bg text-white">Property address</label>
                        <textarea cols="30" required className="border border-gray-400" onChange={e => {
                            t[0] = e.target.value;
                        }} />
                    </div>
                    <div className="mb-6">
                        <label className="rc block msg bg-primary-bg text-white">Purpose</label>
                        <textarea cols="30" required className="border border-gray-400" onChange={e => {
                            t[1] = e.target.value;
                        }} />
                    </div>
                    <div className="mb-6">
                        <label className="rc block msg bg-primary-bg text-white">Estimated value & loan amount</label>
                        <input type="number" required placeholder="value in USD"
                        className="outline-none border placeholder:text-sm border-[#555] w-[85%] rounded-[0.3rem]" 
                        onChange={e => {t[2] = e.target.value}}
                        />
                    </div>
                    <div className="mb-6">
                        <label className="rc block msg bg-primary-bg text-white">Owner occupancy (%)</label>
                        <input type="number" required className="outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                        onChange={e => {t[3] = e.target.value}}
                        />
                    </div>
                    <div className="mb-6">
                        <label className="rc block msg bg-primary-bg text-white">NOI (if investment property)</label>
                        <input type="number" className="outline-none placeholder:text-sm border border-[#555] w-[85%] rounded-[0.3rem]"
                        placeholder="value in USD"
                        onChange={e => {t[4] = e.target.value}}
                        />
                    </div>
                    <div className="mb-6">
                        <label className="rc block msg bg-primary-bg text-white">Current debt on property (if applicable)</label>
                        <input type="number" required className="outline-none placeholder:text-sm border border-[#555] w-[85%] rounded-[0.3rem]"
                        placeholder="value in USD"
                        onChange={e => {t[5] = e.target.value}}
                        />
                    </div>
                    <div className="mb-6">
                        <label className="rc block msg bg-primary-bg text-white">Down payment & source (if purchase)</label>
                        <input type="number" required className="outline-none placeholder:text-sm border border-[#555] w-[85%] rounded-[0.3rem]"
                        placeholder="value in USD"
                        onChange={e => {t[6] = e.target.value}}
                        />
                    </div>
                    <div className="mb-6">
                        <label className="rc block msg bg-primary-bg text-white">Rent roll / leases</label>
                        <textarea cols="30" className="border border-gray-400" required onChange={e => {
                            t[7] = e.target.value;
                        }} />
                    </div>
                    {!sba && 
                    <div className="flex justify-end">
                        <button className='px-4 py-0.5 text-center rounded-[0.4rem] bg-primary-bg text-white hover:text-dark-bg border border-transparent hover:bg-white hover:border-primary-bg cursor-pointer'>Next</button>
                    </div>}
                </form>
            </div>
            {sba && 
                <>
                    <SBA ans={ans} setAns={setAns} />
                </>
            }
        </div>
    );
}