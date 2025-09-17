import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";
import { useState } from "react";

export default function RC({ ans, setWaiting, setAns, setStage }) {
    let t = [];
    const [submitted, setsubmitted] = useState(false);

    return (
        <div className="">
            <h1 className="text-center">Refinance/Consolidate Loan Specifics</h1>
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
                        <label className="rc block msg bg-primary-bg text-white">How many loans/advances are being refinanced?</label>
                        <input type="number" min={0} required className="outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                        onChange={e => {t[0] = e.target.value}}
                        />
                    </div>
                    <div className="mb-6">
                        <label className="rc block msg bg-primary-bg text-white">Refinance goal</label>
                        <input type="text" required className="outline-none placeholder:text-sm border border-[#555] w-[85%] rounded-[0.3rem]"
                        placeholder="lower payment, shorter term, lower rate, consolidate multiple debts"
                        onChange={e => {t[1] = e.target.value}}
                        />
                    </div>
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Current on payments</label>
                        <div className="">
                            <Select onValueChange = {value => {
                                t[2] = value;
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
                    {!submitted &&<div className="flex justify-end">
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