# Security Specification — ALEYARA'S STORE

## 1. Data Invariants
1. **Default-Deny Baseline**: Every unspecified collection or operation is strictly denied.
2. **Admin-Only Catalog Control**: Only verified admin (`lalagamaa77@gmail.com` with `email_verified == true` or a UID present in `/admins/{uid}`) may create, update, or delete `loyca_items` and `stock_items`.
3. **Public Storefront Reads**: `loyca_items`, `stock_items`, and `testimonials` contain zero PII (no emails, phones, addresses) and are intentionally publicly readable so customers can check loyalty cards, stock, and testimonials without forced login.
4. **Verified Testimonial Authorship**: Creating a testimonial requires a signed-in user with `email_verified == true`, and `authorUid` must equal `request.auth.uid`. Users may only update/delete their own testimonial; admins may moderate/delete any testimonial.
5. **Immutable Timestamps & Strict Bounds**: `createdAt == request.time` on create, unchanged on update. `updatedAt == request.time` on create and update. Every string, integer, and document ID is strictly type- and length-bounded.

## 2. Dirty Dozen Attack Payloads (All must return PERMISSION_DENIED)
1. Unauthenticated write to `loyca_items/test1` -> DENIED.
2. Non-admin signed-in user tries to create `stock_items/item1` -> DENIED.
3. Non-admin signed-in user tries to update `loyca_items/item1` `active: false` -> DENIED.
4. Unverified admin email spoof (`email: lalagamaa77@gmail.com`, `email_verified: false`) writes to `stock_items/s1` -> DENIED.
5. Shadow field injection on `testimonials/t1`: includes extra field `isAdmin: true` -> DENIED.
6. Identity spoofing on `testimonials/t2`: sets `authorUid: "other_user_uid"` -> DENIED.
7. Oversized message on `testimonials/t3`: `message` length 500 chars (> 400) -> DENIED.
8. Invalid rating on `testimonials/t4`: `rating: 10` (> 5) or `rating: "5"` -> DENIED.
9. Client timestamp tampering on `testimonials/t5`: `createdAt: "2020-01-01T00:00:00Z"` -> DENIED.
10. Invalid stock status enum on `stock_items/s2`: `status: "hacked"` -> DENIED.
11. Poisoned document ID on `stock_items/bad id with spaces!` -> DENIED.
12. Privilege escalation: user attempts to create `/admins/{ownUid}` -> DENIED.
