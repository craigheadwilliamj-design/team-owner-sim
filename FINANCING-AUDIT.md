# Stadium financing after Build 11

## What the owner should see

Keep this on the stadium project page. Once the site is secured, let the owner compare three offers before authorizing construction. Lead with cash left, annual payments, the first payment date, and what a bad season would mean. Show the president’s recommendation and why. Put rates, exact draws, repayment schedules and custom terms behind Details.

For a $1.29B Tampa venue with $490M approved, the club and owner cover $800M before extras. A $4M walkway raises that share to $804M. If the owner paid for the walkway during acquisition, only $800M remains to finance. Never add the land allowance a second time. Show filing fees, lease exit costs, campaigns and community payments separately.

## What exists today

- homeBuildTerms and announceHomeBuild reserve owner cash at submission. A failed vote returns the refundable portion. Relocation reserves cash at filing and keeps the filing fee. Approvals and land acquisition still use those rules.
- stadiumFunding reads the current project budget, public commitment, paid land extras, owner cash, debt allocation and unused credit. The budget breakdown excludes non-venue fees. The original paid fields include other obligations, so do not sum them as a second venue budget.
- debtRoom subtracts debt and undrawn commitments from the $450M club limit. processFinance can add operating shortfalls to debt. The limit alone does not ensure solvency. The weekly charge includes interest and a fixed $12M annual principal pace. Cap the last installment to the remaining balance.
- Private home builds can borrow 60% against the property over 25 years at the club rate plus one percentage point. Build 11 registers the borrower before creating the loan. drawProject adds drawn debt proportionally. accrueConstructionLoans adds interest to outstanding balances each year. startRepaying sets the payment at opening.
- Relocation currently splits club borrowing across immediate fees and future construction. Its project owner allocation can overlap the debt allocation. Reconcile this before using project funding fields to generate offers.
- The two-season land deadline pauses progress until an extension. Acquisition extras come directly from the owner and stay on the land record. Construction draws wait for groundbreaking.

## Next implementation

1. Separate the preliminary affordability estimate from the binding loan. Reserve only immediate costs and deposits when the proposal is filed. Track available personal cash separately from club operating reserves. Preserve old reservations on existing saves.
2. Add a single funding ledger per project. Record each source, limit, amount drawn, cash paid and remaining obligation. Reconcile gross costs against city money, cash and borrowing on every change. Restrict property loans to eligible ownership structures.
3. Quote three feasible plans using the same calculation as the simulation. Compare using more cash, balancing cash and debt, and keeping more cash. Explain unavailable plans in dollars. Project club cash after payments using an ordinary season and a poor season. Avoid counting stadium income before opening.
4. Let the owner lock a plan, revise the design within city terms or wait. Reveal any new vote requirement before changing the plan. Charge by milestones, show interest during delays and ask how to cover overruns. Post payments automatically with warnings only when action is useful.
5. Test at the debt ceiling, near zero cash, on a rejected vote, with a delayed opening, on a relocation and after a save reload. Verify that quotes are read-only, draws cannot exceed commitments, and the last payment closes the loan exactly.

Build 11 includes the budget view and data preparation. New loan choices and repayment rules remain future work.
