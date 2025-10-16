import React from "react";
import NcbiSearch from "@/components/NcbiSearch";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const NcbiSearchPage = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center py-12 px-4">
      <nav className="absolute top-0 left-0 right-0 z-20 p-4 bg-background/80 backdrop-blur-sm border-b border-primary/20">
        <div className="container mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">PathoScope AI</div>
          <div className="flex gap-4">
            <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">Dashboard</Link>
            <Link to="/search" className="text-primary hover:text-primary transition-colors">Search NCBI</Link>
            <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">About</Link>
          </div>
        </div>
      </nav>
      <div className="container mx-auto text-center mt-24">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          NCBI <span className="text-primary">Pathogen Search</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Search for pathogen genomes, genes, mutations, and more from the NCBI database.
        </p>
        <NcbiSearch />
      </div>
      <div className="mt-8">
        <Button variant="outline" asChild>
          <Link to="/">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default NcbiSearchPage;
