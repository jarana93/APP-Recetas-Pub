export const generateGoogleCalendarUrl = (
    recipeName: string,
    recipeUrl: string
): string => {
    const now = new Date();
    // Set start time to 14:00 today
    const start = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        14,
        0,
        0
    );
    // Set end time to 15:00 today 
    const end = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        15,
        0,
        0
    );

    const formatDate = (date: Date) => {
        return date.toISOString().replace(/-|:|\.\d\d\d/g, "");
    };

    const title = encodeURIComponent(`Comida: ${recipeName}`);
    const details = encodeURIComponent(
        `Preparar receta: ${recipeName}\nURL: ${recipeUrl}`
    );
    const dates = `${formatDate(start)}/${formatDate(end)}`;

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&dates=${dates}`;
};
