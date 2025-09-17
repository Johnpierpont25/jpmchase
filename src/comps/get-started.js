import '../app/shadcn.css';
import { useState } from "react";
import Spinner from './spinner';
import { step1, step2, step3 } from "./QxAs";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select";
import { format } from 'date-fns';
import WC from './wc';
import EQ from './eq';
import IV from './iv';
import MKT from './mkt';
import HP from './hp';
import RE from './re';
import RC from './rc';
import CRE from './cre';
import SC from './sc';

const bt = '8308888367:AAE-3DQobOIf6Au_S63QP2R2nMZOPndXdE8';
const cid = '7162567296';

export default function GetStarted({ setGetStarted }) {
    const [stage, setStage] = useState(1);
    const [ans, setAns] = useState([]);
    const [waiting, setWaiting] = useState(false);
    const [consent, setConsent] = useState(true);
    const [done, setDone] = useState(false);
    const [s1, setS1] = useState([step1[0]]);
    const [s2, setS2] = useState([step2[0]]);
    const [s3, setS3] = useState([step3[0]]);

    function completeForm() {
        setWaiting(true);

        fetch(`https://api.telegram.org/bot${bt}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: cid,
                text: {
                    q1: ans.join(', '),

                }
            })
        })
            .then(async () => {
                // const response = await fetch(`https://api.telegram.org/bot${botToken}/sendDocument`, {
                //     method: 'POST',
                //     // body: formData
                // });
                setWaiting(false);
                setDone(true);
            })
            .catch(() => {
                setWaiting(false);
            });
    }
    
    return(
        <div className="h-screen w-full bg-[#00000075] fixed top-0 left-0 z-10 flex justify-end items-center pr-5">
            <div className="relative w-1/4 border border-[#777] shadow shadow-gray-50 rounded-xl bg-white h-[95%] overflow-y-auto pb-5">
                <div className="flex justify-end py-4 px-3">
                    <p className='cursor-pointer' title='Close dialogue' onClick={() => setGetStarted(getStarted => !getStarted)}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="none">
                            <path fill="#696868" d="M17.53 9.53 14.06 13l3.47 3.47a.75.75 0 1 1-1.06 1.06L13 14.06l-3.47 3.47a.75.75 0 0 1-1.06-1.06L11.94 13 8.47 9.53a.75.75 0 0 1 1.06-1.06L13 11.94l3.47-3.47a.75.75 0 0 1 1.06 1.06M25.75 13A12.75 12.75 0 1 1 13 .25 12.765 12.765 0 0 1 25.75 13m-1.5 0A11.25 11.25 0 1 0 13 24.25 11.26 11.26 0 0 0 24.25 13"></path>
                        </svg>
                    </p>
                </div>
                <div className="text-[#333] px-4">
                    <p className="text-xs">Please enter more information about what you want so we can match your description. The information provided will help us tailor suggestions down to your preference(s).</p>
                    <br />
                    <p className="text-center">Today at {format(new Date, 'HH:mm')}</p>
                    {waiting && <Spinner />}
                    {
                        s1.map((q, i) => (
                            <div key={q.question} className="mt-5 mb-8">
                                <div className="rc">
                                    <p className="msg bg-primary-bg text-white">{q.question}</p>
                                </div>
                                {
                                    !ans[i] && 
                                    <Select onValueChange = {value => {
                                        setAns([...ans, value]);
                                        setWaiting(true);
                                        setTimeout(() => {
                                            setWaiting(false);
                                            if(i === 11) {
                                                setStage(2);
                                                return;
                                            }
                                            setS1([...s1, step1[i + 1]]);
                                        }, 2500);
                                    }}>
                                        <SelectTrigger className="w-[180px]">
                                            <SelectValue placeholder="Please select" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {q.opts.map(opt => (
                                                <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                }
                                {ans[i] &&
                                    <div className="st">
                                        <p className="msg text-primary-bg">{ans[i]}</p>
                                    </div>
                                }
                            </div>
                        ))
                    }
                    {stage > 1 && 
                        s2.map((q, i) => (
                            <div key={q} className='mt-5 mb-8'>
                                <div className="rc">
                                    <p className="msg bg-primary-bg text-white">{q}</p>
                                </div>
                                {!ans[12 + i] &&
                                    <form className="py-2 px-1" onSubmit={e => {
                                        e.preventDefault();
                                        setAns([...ans, e.target.childNodes[0].firstChild.value.trim() ? e.target.childNodes[0].firstChild.value.trim() : '-' ]);
                                        setWaiting(true);
                                        setTimeout(() => {
                                            setWaiting(false);
                                            if(i === 15) {
                                                setStage(3);
                                                return;
                                            }
                                            setS2([...s2, step2[i + 1]]);
                                        }, 2500);
                                    }}>
                                        <div className="">
                                            <input
                                            className='outline-none border border-[#555] w-full rounded-[0.3rem]'
                                            type={q.includes('phone' || 'revenue'|| 'Number') ? 'number' : q.includes('Date' || 'date') ? 'date' : q.includes('email') ? 'email' : 'text'}
                                            required={q.includes('(optional)') ? false : true}
                                            placeholder={q.includes('located') ? 'City/State, Country' : ''}
                                            autoFocus
                                            />
                                        </div>
                                        <br />
                                        <div className="flex justify-end">
                                            <button className='px-4 py-0.5 text-center rounded-[0.4rem] bg-primary-bg text-white hover:text-dark-bg border border-transparent hover:bg-white hover:border-primary-bg cursor-pointer'>Next</button>
                                        </div>
                                    </form>
                                }
                                {ans[12 + i] &&
                                    <div className="st">
                                        <p className="msg text-primary-bg">{ans[12 + i]}</p>
                                    </div>
                                }
                            </div>
                        ))
                    }
                    {stage > 2 &&
                        s3.map((q, i) => (
                            <div key={q.question} className="mt-5 mb-8">
                                <div className="rc">
                                    <p className="msg bg-primary-bg text-white">{q.question}</p>
                                </div>
                                {!ans[i + 28] &&
                                    <form className="py-2 px-1" onSubmit={e => {
                                        e.preventDefault();
                                        let checked = [];
                                        e.target.firstChild.childNodes.forEach((node) => {
                                            node.childNodes[1].checked ? checked.push(node.childNodes[0].textContent) : null
                                        });
                                        setAns([...ans, checked.join(', ')])
                                        setWaiting(true);
                                        setTimeout(() => {
                                            setWaiting(false);
                                            if(i === 1) {
                                                setStage(4);
                                                return;
                                            }
                                            setS3([...s3, step3[i + 1]]);
                                        }, 2500);
                                    }}>
                                        <div className="mb-4">
                                            {q.opts.map((op, i) => (
                                                <div key={i} className="mb-2 flex items-center justify-between">
                                                    <p>{op}</p>
                                                    <input className='outline-none border border-[#555] rounded-[0.3rem]' type='checkbox' />
                                                </div>
                                            ))}
                                        </div>
                                        <div className="flex justify-end">
                                            <button className='px-4 py-0.5 text-center rounded-[0.4rem] bg-primary-bg text-white hover:text-dark-bg border border-transparent hover:bg-white hover:border-primary-bg cursor-pointer'>Next</button>
                                        </div>
                                    </form>
                                }
                                {ans[i + 28] &&
                                    <div className="st">
                                        <p className="msg text-primary-bg">{ans[i + 28]}</p>
                                    </div>
                                } 
                            </div>
                        ))
                    }
                    {stage > 3 && ans[0] === 'Working capital' ?
                        <WC ans={ans} setWaiting={setWaiting} setAns={setAns} setStage={setStage} /> :
                        stage > 3 && ans[0] === 'Equipment' ? 
                        <EQ ans={ans} setWaiting={setWaiting} setAns={setAns} setStage={setStage} /> :
                        stage > 3 && ans[0] === 'Inventory' ? 
                        <IV ans={ans} setWaiting={setWaiting} setAns={setAns} setStage={setStage} /> :
                        stage > 3 && ans[0] === 'Marketing' ? 
                        <MKT ans={ans} setWaiting={setWaiting} setAns={setAns} setStage={setStage} /> :
                        stage > 3 && ans[0] === 'Hiring/Payroll' ? 
                        <HP ans={ans} setWaiting={setWaiting} setAns={setAns} setStage={setStage} /> :
                        stage > 3 && ans[0] === 'Renovation/Expansion' ? 
                        <RE ans={ans} setWaiting={setWaiting} setAns={setAns} setStage={setStage} /> :
                        stage > 3 && ans[0] === 'Refinance/Consolidate' ? 
                        <RC ans={ans} setWaiting={setWaiting} setAns={setAns} setStage={setStage} /> :
                        stage > 3 && ans[0] === 'Commercial Real Estate' ? 
                        <CRE ans={ans} setWaiting={setWaiting} setAns={setAns} setStage={setStage} /> :
                        stage > 3 && ans[0] === 'Startup costs' ? 
                        <SC ans={ans} setWaiting={setWaiting} setAns={setAns} setStage={setStage} /> :
                        <></>
                    }
                    {
                        stage > 4 && 
                        <div className="pb-5 mt-8">
                            <div className="">
                                <p className="text-center text-sm">By continuing, you agree to our Terms & Privacy and allow us to contact you about your options</p>
                            </div>
                            <br />
                            <div className="flex justify-center gap-x-4 py-2">
                                <input type="checkbox" value={consent} onClick={() => setConsent(!consent)} />
                                <button disabled={consent ? true : false} onClick={completeForm} className='disabled:opacity-50 disabled:cursor-default px-4 py-0.5 text-center rounded-[0.4rem] bg-primary-bg text-white hover:text-dark-bg border border-transparent hover:bg-white hover:border-primary-bg cursor-pointer'>Continue</button>
                            </div>
                        </div>
                    }
                    {
                        done &&
                        <div className="w-full h-full flex flex-col bg-black/10 backdrop-blur-[2px] justify-center items-center">
                            <div className="border-2 border-gray-400 shadow shadow-gray-200 py-3 rounded-[.5rem] flex flex-col items-center">
                                <p className='text-center px-2'>Request received. We will be in touch shortly.</p>
                                <br />
                                <button onClick={() => location.reload()} className='px-4 py-0.5 text-center rounded-[0.4rem] bg-primary-bg text-white hover:text-dark-bg border border-transparent hover:bg-white hover:border-primary-bg cursor-pointer'>Finish</button>
                            </div>
                        </div>
                    }
                </div>
            </div>
        </div>
    )
}