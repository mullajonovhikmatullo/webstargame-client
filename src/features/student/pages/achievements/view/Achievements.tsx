import {Award, Construction, Clock} from "lucide-react";

const Achievements = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
            <div className="relative">
                <div className="h-24 w-24 rounded-full bg-amber-100 dark:bg-amber-950/40 flex items-center justify-center">
                    <Construction className="h-12 w-12 text-amber-500"/>
                </div>
                <div className="absolute -top-1 -right-1 h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Clock className="h-4 w-4 text-primary"/>
                </div>
            </div>

            <div className="space-y-2 max-w-sm">
                <h1 className="text-2xl font-bold flex items-center justify-center gap-2">
                    <Award className="h-6 w-6 text-primary"/>
                    Yutuqlar
                </h1>
                <p className="text-muted-foreground">
                    Bu bo'lim hozirda ishlab chiqilmoqda. Tez orada yangi funksionallik qo'shiladi.
                </p>
            </div>

            <div className="flex items-center gap-2 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg px-4 py-2.5">
                <div className="h-2 w-2 rounded-full bg-amber-500 animate-pulse"/>
                <span className="text-sm font-medium text-amber-700 dark:text-amber-400">Jarayonda</span>
            </div>
        </div>
    );
};

export default Achievements;
