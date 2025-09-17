import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";
import { useState } from "react";
import SBA from "./sba";
import PD from "./pd";

export default function WC({ ans, setWaiting, setAns, setStage }) {
    let t = [];
    const [grantType, setGrantType] = useState('');
    const [submitted, setsubmitted] = useState(false);

    return (
        <div className="">
            <h1 className="text-center">Working capital Loan Specifics</h1>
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
                        <label className="rc block msg bg-primary-bg text-white">Amount required for for working capital?</label>
                        <input type="number" required className="outline-none border border-[#555] placeholder:text-sm w-[85%] rounded-[0.3rem]"
                        placeholder="value in USD"
                        onChange={e => {t[0] = e.target.value}}
                        />
                    </div>
                    <div className="mb-6">
                        <label className="rc block msg bg-primary-bg text-white">What will it cover?</label>
                        <textarea cols="30" className="border border-gray-400"
                        required
                        onChange={e => {
                            t[1] = e.target.value;
                        }} />
                    </div>
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-sm text-white">How often do you experience cash flow gaps?</label>
                        <div className="">
                            <Select onValueChange = {value => {
                                t[2] = value;
                            }}>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Please select" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem key={1} value='Weekly'>Weekly</SelectItem>
                                    <SelectItem key={2} value='Monthly'>Monthly</SelectItem>
                                    <SelectItem key={3} value='Quarterly'>Quarterly</SelectItem>
                                    <SelectItem key={4} value='Seasonally'>Seasonally</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Do you currently have short-term financing? </label>
                        <div className="">
                            <Select onValueChange = {value => {
                                t[3] = value;
                            }}>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Please select" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem key={1} value='Yes'>Yes</SelectItem>
                                    <SelectItem key={2} value='No'>No</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    {submitted &&
                        <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Will you prefer to apply for an SBA grant?</label>
                        {/* Are you willing to apply for an SBA grant? */}
                        <div className="">
                            <Select onValueChange = {value => {
                                setWaiting(true);
                                setTimeout(() => {
                                    setWaiting(false);
                                    setGrantType(value);
                                }, 1500);
                            }}>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Please select" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem key={1} value='Sba'>Yes</SelectItem>
                                    <SelectItem key={2} value='Non-Sba'>No</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>}
                    {!grantType &&
                        <div className="flex justify-end">
                            <button className='px-4 py-0.5 text-center rounded-[0.4rem] bg-primary-bg text-white hover:text-dark-bg border border-transparent hover:bg-white hover:border-primary-bg cursor-pointer'>Proceed</button>
                        </div>
                    }
                </form>
                {
                    grantType === 'Sba' ?
                    <SBA ans={ans} setAns={setAns} setWaiting={setWaiting} setStage={setStage} /> :
                    grantType === 'Non-Sba' ?
                    <PD ans={ans} setAns={setAns} setWaiting={setWaiting} setStage={setStage} /> :
                    <></>
                }
            </div>
        </div>
    );
}