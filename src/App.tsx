import { Suspense, useState } from "react";
import Banner from "./Components/Banner"

import Nav from "./Components/Nav"
import type { technology } from "./types/technologyType";

import Footer from "./Components/Footer";
import TechnologyList from "./Components/ExploreTechnology/TechnologyList";
import AddedStack from "./Components/ExploreTechnology/AddedStack";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const exploreFetch = async (): Promise<technology[]> => {
  const res = await fetch('/data.json');
  const data = await res.json();

  return data;
}

function App() {
  const [technologyPromise] = useState(() => exploreFetch());
  const [stack, setStack] = useState<technology[]>([])
  const handleAdd = (tech: technology) => {
    if (stack.some((item) => item.id === tech.id)) {
      toast.warn(`${tech.name} is already in your stack!`);
      return;
    }
    setStack((prev) => [...prev, tech]);
    toast.success(`${tech.name} added to your stack!`);
  }
  const handleRemove = (id: string) => {
    const removed = stack.find((item) => item.id === id);
    setStack((prev) => prev.filter((item) => item.id !== id));
    if (removed) {
      toast.info(`${removed.name} removed from your stack.`);
    }
  };
  const handleRemoveAll = () => {
    setStack([])
    toast.success("Your stack has been cleared!");
  }
  return (
    <>
      <Nav />
      <Banner />
      <div className="container mx-auto" id="technologies">
      <h2 className="font-bold text-[32px] pt-20 ">Explore the
        <span className="brand-gradient-text"> Technologies</span>
      </h2>
      <p className="p-1">Pick one technology per category to build your ideal stack.</p>
      </div>
      <div className="container mx-auto grid items-start gap-6 pb-10 lg:grid-cols-[minmax(0,1fr)_340px]" id="projects">
        <Suspense fallback={<div>Loading...</div>}>
          <TechnologyList technologyPromise={technologyPromise}
            stack={stack}
            onAdd={handleAdd} />
        </Suspense>
        <div className="lg:sticky lg:top-24">
          <AddedStack
            stack={stack}
            onRemove={handleRemove}
            onRemoveAll={handleRemoveAll}>
          </AddedStack>
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={2000} />
      <Footer />
    </>
  )
}

export default App
