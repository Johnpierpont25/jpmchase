import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";
import { useState } from "react";
import PD from "./pd";

export default function RE({ ans, setWaiting, setAns, setStage }) {
    let t = [];
    const [submitted, setsubmitted] = useState(false);

    return (
        <div className="">
            <h1 className="text-center">Renovation/Expansion Loan Specifics</h1>
            <div className="mt-5 mb-8">
                <form onSubmit={e => {
                    e.preventDefault();

                    setAns([...ans, ...t]);
                    setWaiting(true);
                    setTimeout(() => {
                        setWaiting(false);
                        setsubmitted(true);
                    }, 2500);
                }}>
                    <div className="mb-6">
                        <label className="rc block msg bg-primary-bg text-white">Estimated total project cost ($)</label>
                        <input type="number" min={0} required className="outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                        onChange={e => {t[0] = e.target.value}}
                        />
                    </div>
                    <div className="mb-6">
                        <label className="rc block msg bg-primary-bg text-white">Project components</label>
                        <input type="text" required className="outline-none placeholder:text-sm border border-[#555] w-[85%] rounded-[0.3rem]"
                        placeholder="construction, furniture/fixtures, other"
                        onChange={e => {t[1] = e.target.value}}
                        />
                    </div>
                    {/* <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Contractor bids/estimates</label>
                        <textarea cols="30" className="border border-gray-400" onChange={e => {
                            t[2] = e.target.value;
                        }} />
                    </div> */}
                    <div className="mb-6">
                        <label className="rc block msg bg-primary-bg text-white">Campaign duration</label>
                        <div className="">
                            <Select onValueChange = {value => {
                                t[1] = value;
                            }}>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Please select" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem key={1} value='1 - 3 months'>1 - 3 months</SelectItem>
                                    <SelectItem key={2} value='4 - 6 months'>4 - 6 months</SelectItem>
                                    <SelectItem key={3} value='7 - 12 months'>7 - 12 months</SelectItem>
                                    <SelectItem key={4} value='12+ months'>12+ months</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Space status</label>
                        <div className="">
                            <Select onValueChange = {value => {
                                t[2] = value;
                            }}>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Please select" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem key={1} value='Leased'>Leased</SelectItem>
                                    <SelectItem key={2} value='Owned'>Owned</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <br />
                    {!submitted && 
                    <div className="flex justify-end">
                        <button className='px-4 py-0.5 text-center rounded-[0.4rem] bg-primary-bg text-white hover:text-dark-bg border border-transparent hover:bg-white hover:border-primary-bg cursor-pointer'>Next</button>
                    </div>}
                </form>
            </div>
            {
                submitted &&
                <SBA ans={ans} setAns={setAns} setWaiting={setWaiting} setStage={setStage} />
            }
        </div>
    );
}