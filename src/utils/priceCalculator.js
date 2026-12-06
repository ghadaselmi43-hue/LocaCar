const MS_PER_DAY = 24 * 60 * 60 * 1000;

function calculateTotalPrice(startDate, endDate, dailyPrice) {
    const duration = endDate.getTime() - startDate.getTime();

    if (duration <= 0) {
        throw new Error("La date de fin doit être après la date de début");
    }

    const days = Math.ceil(duration / MS_PER_DAY);

    return {
        days,
        totalPrice: days * dailyPrice
    };
}

export default calculateTotalPrice;