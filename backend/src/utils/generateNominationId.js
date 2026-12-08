
import Nomination from "../models/Nomination.js";

const generateNominationId = async () => {
  const year = new Date().getFullYear();

  // Find the latest nomination for the current year
  const latestNomination = await Nomination.findOne({
    nominationId: {
      $regex: `^OCAI-${year}-`
    }
  })
    .sort({ createdAt: -1 })
    .select("nominationId");

  let nextNumber = 1;

  if (latestNomination) {
    const lastNumber = parseInt(
      latestNomination.nominationId.split("-")[2],
      10
    );

    nextNumber = lastNumber + 1;
  }

  const formattedNumber = String(nextNumber).padStart(6, "0");

  return `OCAI-${year}-${formattedNumber}`;
};

export default generateNominationId;
