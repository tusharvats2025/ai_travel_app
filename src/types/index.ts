interface DayPlan{
    day: number;
    date: string;
    activities: ActivityType[];
    meals: Meal[];
    accommodation: string;
    estimatedCost: number;
}

interface ActivityType{
    time: string;
    title: string;
    description: string;
    location: string;
    duration: string;
    cost: number;
}

interface Meal{
    type: 'breakfast' | 'lunch' | 'dinner';
    suggestion: string;
    estimatedCost: number;
}

interface TravelPlan{
    destination: string;
    duration: string;
    startDate: string;
    endDate: string;
    totalBudget: number;
    budgetBreakdown: {
        accomodation: number;
        food: number;
        activities: number;
        transportation: number;
        miscellaneous: number;
    };
    dayPlans: DayPlan[];
    travelTips: string[];
}