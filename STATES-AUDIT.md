# ShopDash State Audit

> **Audit completed before component implementation.** The source repository supplied with the brief was unavailable, so this assignment-compatible ShopDash build begins from the documented app specification: Dashboard overview, Orders, Products, and Customers are data-fetching screens.

## Observed gaps

In the starter experience described by the brief, each asynchronous screen reserves space for data but provides no meaningful feedback while a request is running, fails, or succeeds with no records. A user can therefore mistake normal loading for a frozen dashboard, a network failure for a missing page, or an empty first-time account for an error.

| Screen | Loading before implementation | Error before implementation | Empty before implementation | Missing states |
|---|---|---|---|---|
| Dashboard overview | Metric and activity regions have no explanatory in-flight placeholder. | A failed overview request leaves the operational summary unavailable without recovery copy. | No guidance explains a newly connected store with no activity. | Loading, error, empty |
| Orders | The orders table/card area has no shape while rows are being requested. | A failed order request does not tell the merchant what failed or offer retry. | An empty order collection does not direct a new merchant to products. | Loading, error, empty |
| Products | The product inventory area has no contextual in-flight placeholder. | A failed product request does not provide an action to reload inventory. | An empty catalog does not guide the merchant to add a first product. | Loading, error, empty |
| Customers | The customer list has no stable layout during its request. | A failed customer request does not clarify that customer records could not load. | An empty customer collection does not contextualize that customers appear after sales. | Loading, error, empty |

## State plan

The application will use a **skeleton**, rather than a generic spinner, for list and summary surfaces. Skeletons mirror the eventual row/card geometry, preserve layout, and make it clear which content is on its way. The Dashboard uses four compact metric skeletons; Orders and Products use four list skeletons; Customers uses three customer-row skeletons.

The exact visual rules for the skeleton shimmer are `.skeleton-card`, `.skeleton-line`, `.skeleton-block`, and `.shimmer` in `client/src/index.css`. The shimmer relies on `background: linear-gradient(110deg, #ece7dc 8%, #f8f5ed 18%, #ece7dc 33%)`, `background-size: 200% 100%`, and `animation: shimmer 1.5s linear infinite`; a reduced-motion rule disables the movement while preserving the content shape.

| Screen | Loading plan | Error copy and recovery | Empty-state title | Supporting message | CTA |
|---|---|---|---|---|---|
| Dashboard overview | Four metric skeletons plus a report-strip skeleton. | “We couldn’t load today’s store overview. Check your connection and try again.” with **Try again**. | “A quiet start is still a start.” | “Sales, orders, and returning customers will be recorded here as your shop begins trading.” | View products |
| Orders | Four order-row skeletons shaped like the eventual order ledger. | “We couldn’t load your orders. Check your connection and try again.” with **Try again**. | “No orders yet” | “Your first customer order will appear here, with its status and total ready to review.” | Browse products |
| Products | Four inventory-row skeletons that preserve the catalog table’s footprint. | “We couldn’t load your products. Check your connection and try again.” with **Try again**. | “Your catalogue is waiting.” | “Add a first product to give your shop something customers can discover and buy.” | Add a product |
| Customers | Three customer-row skeletons with a leading avatar block. | “We couldn’t load your customers. Check your connection and try again.” with **Try again**. | “No customers to list yet” | “Customer records will appear here after your first order is placed.” | Review orders |

## Orders state sketch

The rough three-state sketch is committed at [`docs/orders-state-sketch.svg`](docs/orders-state-sketch.svg). It documents the intended loading ledger, recovery message, and guided no-orders state before JSX implementation.

## Implementation checklist

- [x] Audit all four data-fetching screens.
- [x] Define loading, error, and empty content before coding.
- [x] Choose a skeleton strategy and document its visual rules.
- [x] Plan specific recovery messages and next actions.
- [ ] Build reusable state components.
- [ ] Integrate Loading → Error → Empty → Data logic across all screens.
- [ ] Capture six in-browser state screenshots.
