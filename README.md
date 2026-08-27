# ShopDash — Loading, Error & Empty States

ShopDash is an assignment-ready React implementation of intentional asynchronous UI states for a merchant operations dashboard. The application makes the **Loading → Error → Empty → Data** pattern explicit on the Dashboard, Orders, Products, and Customers screens.

## Live deployment

The live project preview is available at: [ShopDash live demo](https://3000-iph3pi4l76kocyq3wa5zs-5d1e8e4d.sg1.manus.computer).

To open a particular state directly for review, append the query parameters below.

| Screen | Loading | Error | Empty |
|---|---|---|---|
| Orders | [`?screen=Orders&state=loading`](https://3000-iph3pi4l76kocyq3wa5zs-5d1e8e4d.sg1.manus.computer/?screen=Orders&state=loading) | [`?screen=Orders&state=error`](https://3000-iph3pi4l76kocyq3wa5zs-5d1e8e4d.sg1.manus.computer/?screen=Orders&state=error) | [`?screen=Orders&state=empty`](https://3000-iph3pi4l76kocyq3wa5zs-5d1e8e4d.sg1.manus.computer/?screen=Orders&state=empty) |
| Customers | [`?screen=Customers&state=loading`](https://3000-iph3pi4l76kocyq3wa5zs-5d1e8e4d.sg1.manus.computer/?screen=Customers&state=loading) | [`?screen=Customers&state=error`](https://3000-iph3pi4l76kocyq3wa5zs-5d1e8e4d.sg1.manus.computer/?screen=Customers&state=error) | [`?screen=Customers&state=empty`](https://3000-iph3pi4l76kocyq3wa5zs-5d1e8e4d.sg1.manus.computer/?screen=Customers&state=empty) |

## Assignment requirements completed

| Requirement | Implementation |
|---|---|
| Audit first | [`STATES-AUDIT.md`](STATES-AUDIT.md) was committed before component code, with per-screen gaps and written loading/error/empty copy. |
| State sketch | [`docs/orders-state-sketch.svg`](docs/orders-state-sketch.svg) records the planned orders skeleton, failure, and empty views before JSX. |
| Reusable loading component | [`SkeletonCard.jsx`](client/src/components/states/SkeletonCard.jsx) accepts `count` and `variant` props, with an accessible loading label and a reduced-motion-safe shimmer. |
| Reusable error component | [`ErrorMessage.jsx`](client/src/components/states/ErrorMessage.jsx) accepts `message` and `onRetry`, shows specific recovery guidance, and renders a Retry action only when supplied. |
| Reusable empty component | [`EmptyState.jsx`](client/src/components/states/EmptyState.jsx) accepts `title`, `message`, `actionLabel`, and `onAction` props, making each empty screen contextual and actionable. |
| Clean imports | [`index.js`](client/src/components/states/index.js) re-exports all three state components. |
| State integration | Dashboard, Orders, Products, and Customers all render Loading → Error → Empty → Data in that order through a shared state container. |
| Proof artifacts | The [`screenshots/`](screenshots/) folder contains six actual browser captures: loading, error, and empty states for Orders and Customers. |

## Local development

```bash
pnpm install
pnpm run dev
```

Open the local address shown by Vite. The right-hand **State Lab** can also be used to switch among Loaded data, Loading, Error, and Empty at runtime. The **Try again** button deliberately returns to the loading state before resolving to data, demonstrating the recovery path.

## State coverage

| Screen | Loading strategy | Error recovery | Empty-state CTA |
|---|---|---|---|
| Dashboard | Metric and report skeletons | Reload the overview | View products |
| Orders | Four ledger-row skeletons | Retry the orders request | Browse products |
| Products | Four inventory-row skeletons | Retry the products request | Add a product |
| Customers | Three avatar-led customer skeletons | Retry the customer request | Review orders |

## Screenshots

| Orders loading | Orders error | Orders empty |
|---|---|---|
| ![Orders loading](screenshots/orders-loading.png) | ![Orders error](screenshots/orders-error.png) | ![Orders empty](screenshots/orders-empty.png) |

| Customers loading | Customers error | Customers empty |
|---|---|---|
| ![Customers loading](screenshots/customers-loading.png) | ![Customers error](screenshots/customers-error.png) | ![Customers empty](screenshots/customers-empty.png) |
