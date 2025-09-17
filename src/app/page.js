import Footer from "@/comps/footer";
import Main from "@/comps/main";
import Nav from "@/comps/nav";
import Section1 from "@/comps/section1";

export default function Home() {
  return (
    <>
      <Nav />
      <div className="max-tablet:hidden">
        <Main />
        <Section1 />
        <Footer />
      </div>
      <div className="hidden bg-dark-bg text-white text-2xl text-center p-5 items-center justify-center max-tablet:flex h-[85vh]">
        Please switch to desktop to view this page
      </div>
    </>
  );
}