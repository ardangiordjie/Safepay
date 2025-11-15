import FraudAlertBanner from '../FraudAlertBanner';

export default function FraudAlertBannerExample() {
  return (
    <div className="p-6">
      <FraudAlertBanner
        payee="Unknown Tech Services"
        amount={850.00}
        reason="This payment is unusually high compared to your typical bills. Your average payment to this payee is $125, but this one is $850 - almost 7 times higher than normal. Additionally, this payee is not in your regular bill list."
        onReview={() => {}}
        onDismiss={() => {}}
      />
    </div>
  );
}
