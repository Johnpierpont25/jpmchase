import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";
import { useState } from "react";

export default function PD({ ans, setAns, setWaiting, setStage }) {
    const [params, setParams] = useState({
        ownHome: ''
    });
    const [pdT, setPdT] = useState([]);
    const [submitted, setSubmitted] = useState(false);

    function handleChange(index, value) {
        const temp = [...pdT];
        temp[index] = value;
        setPdT(temp);
    }

    function submitForm(e) {
        e.preventDefault();

        setWaiting(true);
        setAns([...ans, ...pdT]);
        setTimeout(() => {
            setWaiting(false);
            setStage(5);
            setSubmitted(true);
        }, 3000);

    }

    return(
        <form onSubmit={submitForm}>
            <div className="mb-4">
                <p className="text-center">
                    Personal Details
                </p>
                <br />
                <div className="mb-6">
                    <label className="rc block msg bg-primary-bg text-white">Full legal name</label>
                    <input type="text" required className="outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                    onChange={e => handleChange(56, `Full legal name: ${e.target.value}`)}
                    />
                </div>
                <div className="mb-6">
                    <label className="rc block msg bg-primary-bg text-white">Date of birth</label>
                    <input type="date" required className="outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                    onChange={e => {handleChange(57, `Date of birth: ${e.target.value}`)}}
                    />
                </div>
                <div className="mb-6">
                    <label className="rc block msg bg-primary-bg text-white">SSN (SBA required)</label>
                    <input type="text" required className="outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                    onChange={e => {handleChange(58, `SSN: ${e.target.value}`)}}
                    />
                </div>
                <div className="mb-6">
                    <label className="rc block msg bg-primary-bg text-white">Home address</label>
                    <textarea cols="30" required className="border border-gray-400"
                    onChange={e => {handleChange(59, `Home address: ${e.target.value}`)}} />
                </div>
                <div className="mb-6">
                    <label className="rc block msg bg-primary-bg text-white">How long have you lived at your current residence? (years/months)</label>
                    <input type="text" required className="outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                    onChange={e => {handleChange(60, `Length at current residence: ${e.target.value}`)}}
                    />
                </div>
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-white">Do you rent or own your home?</label>
                    <div className="">
                        <Select onValueChange = {value => {
                            handleChange(61, `Do you rent or own your home?: ${value}`);
                            setParams({ ...params, ownHome: value });
                        }}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Please select" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem key={1} value='Rent'>Rent</SelectItem>
                                <SelectItem key={2} value='Own'>Own</SelectItem>
                                <SelectItem key={3} value='Other'>Other</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                {
                params.ownHome === 'Own' &&
                <div className="mb-6">
                    <div>
                        <label className="rc block msg bg-primary-bg text-white">Estimated home value</label>
                        <input type="number" min={0} required className="outline-none border border-[#555] w-[85%] rounded-[0.3rem] placeholder:text-sm"
                        placeholder="value in USD" 
                        onChange={e => {handleChange(62, `Current home value: ${e.target.value}`)}}
                        />
                    </div>
                    <br />
                    <div>
                        <label className="rc block msg bg-primary-bg text-white">Mortgage balance</label>
                        <input type="text" required className="outline-none border border-[#555] w-[85%] rounded-[0.3rem] placeholder:text-sm"
                        placeholder="value in USD" 
                        onChange={e => {handleChange(63, `Mortgage balance: ${e.target.value}`)}}
                        />
                    </div>
                </div>
                }
            </div>
            <br />
            <div className="mb-4">
                <p className="text-center">
                    Employment & Income
                </p>
                <br />
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-white">Current employment status</label>
                    <div className="">
                        <Select onValueChange = {value => {
                            handleChange(64, `Current employment status: ${value}`);
                        }}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Please select" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem key={1} value='Employed'>Employed</SelectItem>
                                <SelectItem key={2} value='Self-employed'>Self-employed</SelectItem>
                                <SelectItem key={3} value='Retired'>Retired</SelectItem>
                                <SelectItem key={4} value='Other'>Other</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-white">Primary source of income</label>
                    <div className="">
                        <Select onValueChange = {value => {
                            handleChange(65, `Primary source of income: ${value}`);
                        }}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Please select" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem key={1} value='Salary'>Salary</SelectItem>
                                <SelectItem key={2} value='Business'>Business</SelectItem>
                                <SelectItem key={3} value='Distributions'>Distributions</SelectItem>
                                <SelectItem key={4} value='Investments'>Investments</SelectItem>
                                <SelectItem key={5} value='Other'>Other</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="mb-6">
                    <label className="rc block msg bg-primary-bg text-white">Secondary income source(s)?</label>
                    <input type="text" required className="outline-none border placeholder:text-sm border-[#555] w-[85%] rounded-[0.3rem]" 
                    placeholder="Enter none if not applicable"
                    onChange={e => handleChange(66, `Secondary income source(s): ${e.target.value}`)}
                    />
                </div>
                <div className="mb-6">
                    <label className="rc block msg bg-primary-bg text-white">Annual gross personal income</label>
                    <input type="number" min={0} required className="outline-none border placeholder:text-sm border-[#555] w-[85%] rounded-[0.3rem]" 
                    placeholder="value in USD"
                    onChange={e => {handleChange(67, `Annual gross personal income: ${e.target.value}`)}}
                    />
                </div>
            </div>
            <div className="mb-4">
                <p className="text-center">
                    Possessions
                </p>
                <p className="text-sm italic">(Enter 0 or none where field is not applicable)</p>
                <br />
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-white text-sm">Estimated funds in possession, including bank accounts (In cash, not physical assets)</label>
                    <input type="number" min={0} required className="placeholder:text-sm outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                    placeholder="Value in USD"
                    onChange={e => handleChange(68, `Estimated funds in possession, (In cash, not physical assets): ${e.target.value}`)}
                    />
                </div>
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-white">Retirement accounts (401k, IRA, pension)</label>
                    <input type="number" min={0} required className="placeholder:text-sm outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                   placeholder="Value in USD"
                   onChange={e => {handleChange(69, `Retirement accounts: ${e.target.value}`)}}
                    />
                </div>
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-white">Investments (stocks, bonds, mutual funds)</label>
                    <input type="number" min={0} required className="placeholder:text-sm outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                    placeholder="Value in USD"
                    onChange={e => {handleChange(70, `Investments (stocks, bonds, mutual funds): ${e.target.value}`)}}
                    />
                </div>
                <br />
                <div className="mb-4">
                    <p className="text-center">
                        Real Estate
                    </p>
                    <p className="text-sm italic">(Enter 0 or none where field is not applicable)</p>
                    <br />
                    <div>
                        <label className="rc block msg bg-primary-bg text-white">Property Address(s)</label>
                        <textarea cols="30" required className="border border-gray-400"
                        onChange={e => {handleChange(71, `Property Address(s): ${e.target.value}`)}} />
                    </div>
                    <br />
                    <div>
                        <label className="rc block msg bg-primary-bg text-white">Estimated market value</label>
                        <input type="number" min={0} required className="placeholder:text-sm outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                        placeholder="Value in USD"
                        onChange={e => {handleChange(72, `Estimated market value: ${e.target.value}`)}}
                        />
                    </div>
                    <br />
                    <div>
                        <label className="rc block msg bg-primary-bg text-white">Mortgage balance (if any)</label>
                        <input type="number" min={0} required className="placeholder:text-sm outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                        placeholder="Value in USD"
                        onChange={e => {handleChange(73, `Mortgage balance: ${e.target.value}`)}}
                        />
                    </div>
                </div>
                <div className="mb-4">
                    <p className="text-center">
                        Vehicles 
                    </p>
                    <p className="text-sm italic">(Enter 0 or none where field is not applicable)</p>
                    <br />
                    <div>
                        <label className="rc block msg bg-primary-bg text-white">Estimated total value</label>
                        <input type="number" min={0} required className="placeholder:text-sm outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                        placeholder="Value in USD"
                        onChange={e => {handleChange(74, `Estimated total value(vehicles)): ${e.target.value}`)}}
                        />
                    </div>
                    <br />
                    <div>
                        <label className="rc block msg bg-primary-bg text-white">Loan balance (if any)</label>
                        <input type="number" min={0} required className="placeholder:text-sm outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                        placeholder="Value in USD"
                        onChange={e => {handleChange(75, `Vehicle loan balance: ${e.target.value}`)}}
                        />
                    </div>
                </div>
                <div className="mb-4">
                    <p className="text-center">
                        Others
                    </p>
                    <p className="text-sm italic">(Enter 0 or none where field is not applicable)</p>
                    <br />
                    <div>
                        <label className="rc block msg bg-primary-bg text-white">Business ownership equity (outside of this application)</label>
                        <input type="text" required className="placeholder:text-sm tline-none border border-[#555] w-[85%] rounded-[0.3rem]"
                        placeholder="Value in USD"
                        onChange={e => {handleChange(76, `Business ownership equity (outside of this application): ${e.target.value}`)}}
                        />
                    </div>
                    <br />
                    <div>
                        <label className="rc block msg bg-primary-bg text-white">Other personal assets (Jewelry, collectibles, etc.)</label>
                        <input type="number" min={0} required className="placeholder:text-sm outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                        placeholder="Value in USD"
                        onChange={e => {handleChange(77, `Other personal assets (Jewelry, collectibles, etc.): ${e.target.value}`)}}
                        />
                    </div>
                </div>
                <div className="mb-4">
                    <p className="text-center">
                        Liabilities
                    </p>
                    <p className="text-sm italic">(Enter 0 or none where field is not applicable)</p>
                    <br />
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Mortgage(s) outstanding balance(s)</label>
                        <input type="number" min={0} required className="placeholder:text-sm outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                        placeholder="Value in USD"
                        onChange={e => {handleChange(78, `Mortgage(s) outstanding balance(s): ${e.target.value}`)}}
                        />
                    </div>
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Auto loans outstanding balance(s)</label>
                        <input type="number" min={0} required className="placeholder:text-sm outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                        placeholder="Value in USD"
                        onChange={e => {handleChange(79, `Auto loans outstanding balance(s): ${e.target.value}`)}}
                        />
                    </div>
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Credit card debt (total across cards)</label>
                        <input type="number" min={0} required className="placeholder:text-sm outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                        placeholder="Value in USD"
                        onChange={e => {handleChange(80, `Credit card debt (total across cards): ${e.target.value}`)}}
                        />
                    </div>
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Student loans</label>
                        <input type="number" min={0} required className="placeholder:text-sm outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                        placeholder="Value in USD"
                        onChange={e => {handleChange(81, `Student loans: ${e.target.value}`)}}
                        />
                    </div>
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Personal loans</label>
                        <input type="number" min={0} required className="placeholder:text-sm outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                        placeholder="Value in USD"
                        onChange={e => {handleChange(82, `Personal loans: ${e.target.value}`)}}
                        />
                    </div>
                    <div className="mb-4">
                        <label className="rc block msg bg-primary-bg text-white">Other liabilities (alimony, judgments, tax debt, etc.)</label>
                        <input type="number" min={0} required className="placeholder:text-sm outline-none border border-[#555] w-[85%] rounded-[0.3rem]" 
                        placeholder="Value in USD"
                        onChange={e => {handleChange(83, `Other liabilities (alimony, judgments, tax debt, etc.): ${e.target.value}`)}}
                        />
                    </div>
                </div>
            </div>
            <br />
            <div className="mb-4">
                <p className="text-center">
                    Credit information
                </p>
                <br />
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-white">Estimated personal credit score</label>
                    <div className="">
                        <Select onValueChange = {value => {
                            handleChange(84, `Estimated personal credit score: ${value}`);
                        }}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Please select" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem key={1} value='Less than 600'>Less than 600</SelectItem>
                                <SelectItem key={2} value='600 - 649'>600 - 649</SelectItem>
                                <SelectItem key={3} value='650 - 699'>650 - 699</SelectItem>
                                <SelectItem key={4} value='700 - 749'>700 - 749</SelectItem>
                                <SelectItem key={5} value='Over 750'>Over 750</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-white">Have you declared bankruptcy in the past 7 years?</label>
                    <div className="">
                        <Select onValueChange = {value => {
                            handleChange(85, `Have you declared bankruptcy in the past 7 years?: ${value}`);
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
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-white">Do you have any tax liens, judgments, or delinquent debts?</label>
                    <div className="">
                        <Select onValueChange = {value => {
                            handleChange(86, `Do you have any tax liens, judgments, or delinquent debts?: ${value}`);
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
                <div className="mb-4">
                    <label className="rc block msg bg-primary-bg text-white">Are you currently on child support/alimony obligations?</label>
                    <div className="">
                        <Select onValueChange = {value => {
                            handleChange(87, `Are you currently on child support/alimony obligations?: ${value}`);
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
            </div>
            {!submitted &&
                <div className="flex justify-end">
                <button type="submit" className='px-4 py-0.5 text-center rounded-[0.4rem] bg-primary-bg text-white hover:text-dark-bg border border-transparent hover:bg-white hover:border-primary-bg cursor-pointer'>Save</button>
            </div>}
        </form>
    )
}
