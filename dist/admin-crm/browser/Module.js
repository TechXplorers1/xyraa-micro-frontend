var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b ||= {})
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));

// projects/admin-crm/src/app/customers/customers.component.ts
import { Component, computed, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
var _forTrack0 = ($index, $item) => $item.email;
function CustomersComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i0.\u0275\u0275getCurrentView();
    i0.\u0275\u0275elementStart(0, "div", 7)(1, "span");
    i0.\u0275\u0275text(2);
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(3, "button", 37);
    i0.\u0275\u0275listener("click", function CustomersComponent_Conditional_14_Template_button_click_3_listener() {
      i0.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.toastMessage.set(""));
    });
    i0.\u0275\u0275text(4, "\u2715");
    i0.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = i0.\u0275\u0275nextContext();
    i0.\u0275\u0275advance(2);
    i0.\u0275\u0275textInterpolate(ctx_r1.toastMessage());
  }
}
function CustomersComponent_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = i0.\u0275\u0275getCurrentView();
    i0.\u0275\u0275elementStart(0, "button", 38);
    i0.\u0275\u0275listener("click", function CustomersComponent_Conditional_49_Template_button_click_0_listener() {
      i0.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.searchQuery.set(""));
    });
    i0.\u0275\u0275text(1, " \u2715 ");
    i0.\u0275\u0275elementEnd();
  }
}
function CustomersComponent_For_83_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = i0.\u0275\u0275getCurrentView();
    i0.\u0275\u0275elementStart(0, "tr", 35)(1, "td", 32)(2, "div", 39)(3, "div", 40);
    i0.\u0275\u0275text(4);
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(5, "strong", 41);
    i0.\u0275\u0275text(6);
    i0.\u0275\u0275elementEnd()()();
    i0.\u0275\u0275elementStart(7, "td", 42);
    i0.\u0275\u0275text(8);
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(9, "td", 43);
    i0.\u0275\u0275text(10);
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(11, "td", 32)(12, "span", 44);
    i0.\u0275\u0275text(13);
    i0.\u0275\u0275elementEnd()();
    i0.\u0275\u0275elementStart(14, "td", 45);
    i0.\u0275\u0275text(15);
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(16, "td", 46);
    i0.\u0275\u0275text(17);
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(18, "td", 33)(19, "button", 47);
    i0.\u0275\u0275listener("click", function CustomersComponent_For_83_Template_button_click_19_listener() {
      const cust_r5 = i0.\u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.selectedCustomer.set(cust_r5));
    });
    i0.\u0275\u0275text(20, " View Profile ");
    i0.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const cust_r5 = ctx.$implicit;
    i0.\u0275\u0275advance(4);
    i0.\u0275\u0275textInterpolate1(" ", cust_r5.name.slice(0, 2).toUpperCase(), " ");
    i0.\u0275\u0275advance(2);
    i0.\u0275\u0275textInterpolate(cust_r5.name);
    i0.\u0275\u0275advance(2);
    i0.\u0275\u0275textInterpolate(cust_r5.email);
    i0.\u0275\u0275advance(2);
    i0.\u0275\u0275textInterpolate(cust_r5.phone);
    i0.\u0275\u0275advance(2);
    i0.\u0275\u0275classProp("bg-[#FAF7F2]", cust_r5.tier === "Priv\xE9 Platinum")("text-[#5F0819]", cust_r5.tier === "Priv\xE9 Platinum")("border-[#5F0819]/40", cust_r5.tier === "Priv\xE9 Platinum")("bg-[#FFFBEB]", cust_r5.tier === "Gold Member")("text-[#D97706]", cust_r5.tier === "Gold Member")("border-[#FDE68A]", cust_r5.tier === "Gold Member")("bg-[#F3F4F6]", cust_r5.tier === "Standard")("text-[#4B5563]", cust_r5.tier === "Standard")("border-[#E5E7EB]", cust_r5.tier === "Standard");
    i0.\u0275\u0275advance();
    i0.\u0275\u0275textInterpolate1(" ", cust_r5.tier, " ");
    i0.\u0275\u0275advance(2);
    i0.\u0275\u0275textInterpolate(cust_r5.orders);
    i0.\u0275\u0275advance(2);
    i0.\u0275\u0275textInterpolate1("\u20A6", cust_r5.spend.toLocaleString());
  }
}
function CustomersComponent_Conditional_84_Template(rf, ctx) {
  if (rf & 1) {
    i0.\u0275\u0275elementStart(0, "tr")(1, "td", 48);
    i0.\u0275\u0275text(2, " No customer profiles matching your filter. ");
    i0.\u0275\u0275elementEnd()();
  }
}
function CustomersComponent_Conditional_85_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = i0.\u0275\u0275getCurrentView();
    i0.\u0275\u0275elementStart(0, "div", 36)(1, "div", 49)(2, "div", 50)(3, "div", 39)(4, "div", 51);
    i0.\u0275\u0275text(5);
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(6, "div")(7, "span", 52);
    i0.\u0275\u0275text(8, " Priv\xE9 Customer Dossier ");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(9, "h3", 53);
    i0.\u0275\u0275text(10);
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(11, "p", 54);
    i0.\u0275\u0275text(12);
    i0.\u0275\u0275elementEnd()()();
    i0.\u0275\u0275elementStart(13, "button", 55);
    i0.\u0275\u0275listener("click", function CustomersComponent_Conditional_85_Template_button_click_13_listener() {
      i0.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.selectedCustomer.set(null));
    });
    i0.\u0275\u0275text(14, " \u2715 ");
    i0.\u0275\u0275elementEnd()();
    i0.\u0275\u0275elementStart(15, "div", 56)(16, "div", 57)(17, "div", 58)(18, "span", 59);
    i0.\u0275\u0275text(19, "Email Address");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(20, "span", 60);
    i0.\u0275\u0275text(21);
    i0.\u0275\u0275elementEnd()();
    i0.\u0275\u0275elementStart(22, "div", 58)(23, "span", 59);
    i0.\u0275\u0275text(24, "Telephone");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(25, "span", 61);
    i0.\u0275\u0275text(26);
    i0.\u0275\u0275elementEnd()()();
    i0.\u0275\u0275elementStart(27, "div", 57)(28, "div", 58)(29, "span", 59);
    i0.\u0275\u0275text(30, "Completed Orders");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(31, "span", 62);
    i0.\u0275\u0275text(32);
    i0.\u0275\u0275elementEnd()();
    i0.\u0275\u0275elementStart(33, "div", 58)(34, "span", 59);
    i0.\u0275\u0275text(35, "Lifetime Spend");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(36, "span", 63);
    i0.\u0275\u0275text(37);
    i0.\u0275\u0275elementEnd()()();
    i0.\u0275\u0275elementStart(38, "div", 64)(39, "span", 65);
    i0.\u0275\u0275text(40, "Delivery & Privacy Preferences");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(41, "div", 66)(42, "div", 5)(43, "span", 67);
    i0.\u0275\u0275text(44, "\u2713");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(45, "span");
    i0.\u0275\u0275text(46, "Discreet Plain Packaging Enforced (Zero External Logos)");
    i0.\u0275\u0275elementEnd()();
    i0.\u0275\u0275elementStart(47, "div", 5)(48, "span", 67);
    i0.\u0275\u0275text(49, "\u2713");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(50, "span");
    i0.\u0275\u0275text(51, "SMS Notification Before Driver Arrival");
    i0.\u0275\u0275elementEnd()();
    i0.\u0275\u0275elementStart(52, "div", 5)(53, "span", 67);
    i0.\u0275\u0275text(54, "\u2713");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(55, "span");
    i0.\u0275\u0275text(56, "Exclusive Priv\xE9 Member Priority Dispatch");
    i0.\u0275\u0275elementEnd()()()()();
    i0.\u0275\u0275elementStart(57, "div", 68)(58, "a", 69);
    i0.\u0275\u0275listener("click", function CustomersComponent_Conditional_85_Template_a_click_58_listener() {
      i0.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.selectedCustomer.set(null));
    });
    i0.\u0275\u0275text(59, " View Customer Orders \u2192 ");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(60, "button", 70);
    i0.\u0275\u0275listener("click", function CustomersComponent_Conditional_85_Template_button_click_60_listener() {
      i0.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.selectedCustomer.set(null));
    });
    i0.\u0275\u0275text(61, " Close Dossier ");
    i0.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = i0.\u0275\u0275nextContext();
    i0.\u0275\u0275advance(5);
    i0.\u0275\u0275textInterpolate1(" ", ctx_r1.selectedCustomer()?.name?.slice(0, 2)?.toUpperCase(), " ");
    i0.\u0275\u0275advance(5);
    i0.\u0275\u0275textInterpolate(ctx_r1.selectedCustomer()?.name);
    i0.\u0275\u0275advance(2);
    i0.\u0275\u0275textInterpolate(ctx_r1.selectedCustomer()?.tier);
    i0.\u0275\u0275advance(9);
    i0.\u0275\u0275textInterpolate(ctx_r1.selectedCustomer()?.email);
    i0.\u0275\u0275advance(5);
    i0.\u0275\u0275textInterpolate(ctx_r1.selectedCustomer()?.phone);
    i0.\u0275\u0275advance(6);
    i0.\u0275\u0275textInterpolate(ctx_r1.selectedCustomer()?.orders);
    i0.\u0275\u0275advance(5);
    i0.\u0275\u0275textInterpolate1("\u20A6", ctx_r1.selectedCustomer()?.spend?.toLocaleString());
  }
}
var INITIAL_CUSTOMERS = [
  { name: "Jane Doe", email: "customer@xyraa.com", phone: "+234 801 234 5678", tier: "Priv\xE9 Platinum", orders: 3, spend: 54e3 },
  { name: "Emeka Okafor", email: "emeka.o@domain.ng", phone: "+234 802 345 6789", tier: "Gold Member", orders: 2, spend: 25500 },
  { name: "Folake Adeleke", email: "folake@xyraa.user", phone: "+234 803 456 7890", tier: "Priv\xE9 Platinum", orders: 5, spend: 89e3 },
  { name: "David Kalu", email: "david.k@domain.ng", phone: "+234 804 567 8901", tier: "Standard", orders: 1, spend: 34500 },
  { name: "Amina Yusuf", email: "amina.yusuf@mail.ng", phone: "+234 805 112 3344", tier: "Gold Member", orders: 4, spend: 62e3 },
  { name: "Tunde Balogun", email: "tunde.b@domain.com", phone: "+234 809 223 4455", tier: "Standard", orders: 1, spend: 18500 },
  { name: "Chioma Nwosu", email: "chioma.n@domain.ng", phone: "+234 812 334 5566", tier: "Priv\xE9 Platinum", orders: 6, spend: 112e3 },
  { name: "Ibrahim Danjuma", email: "ibrahim.d@mail.com", phone: "+234 813 445 6677", tier: "Gold Member", orders: 3, spend: 47e3 },
  { name: "Blessing Eze", email: "blessing.eze@domain.com", phone: "+234 814 556 7788", tier: "Standard", orders: 2, spend: 28e3 },
  { name: "Olumide Williams", email: "o.williams@domain.ng", phone: "+234 816 667 8899", tier: "Gold Member", orders: 3, spend: 51e3 },
  { name: "Ngozi Adeleke", email: "ngozi.adeleke@mail.ng", phone: "+234 818 778 9900", tier: "Priv\xE9 Platinum", orders: 4, spend: 76e3 }
];
var CustomersComponent = class _CustomersComponent {
  constructor() {
    this.customers = signal(
      INITIAL_CUSTOMERS,
      ...ngDevMode ? [{ debugName: "customers" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.searchQuery = signal(
      "",
      ...ngDevMode ? [{ debugName: "searchQuery" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.tierFilter = signal(
      "All",
      ...ngDevMode ? [{ debugName: "tierFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedCustomer = signal(
      null,
      ...ngDevMode ? [{ debugName: "selectedCustomer" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.toastMessage = signal(
      "",
      ...ngDevMode ? [{ debugName: "toastMessage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.platinumCount = computed(
      () => this.customers().filter((c) => c.tier === "Priv\xE9 Platinum").length,
      ...ngDevMode ? [{ debugName: "platinumCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.totalSpend = computed(
      () => this.customers().reduce((acc, c) => acc + c.spend, 0),
      ...ngDevMode ? [{ debugName: "totalSpend" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredCustomers = computed(
      () => {
        const q = this.searchQuery().toLowerCase().trim();
        const tier = this.tierFilter();
        return this.customers().filter((c) => {
          const matchesTier = tier === "All" || c.tier === tier;
          const matchesSearch = !q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.phone.toLowerCase().includes(q);
          return matchesTier && matchesSearch;
        });
      },
      ...ngDevMode ? [{ debugName: "filteredCustomers" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  onSearchInput(event) {
    const val = event.target.value;
    this.searchQuery.set(val);
  }
  onTierFilterChange(event) {
    const val = event.target.value;
    this.tierFilter.set(val);
  }
  exportCustomersCsv() {
    const headers = ["Customer Name", "Email Address", "Phone Number", "Membership Tier", "Orders Placed", "Total Spend (NGN)"];
    const rows = this.customers().map((c) => [
      `"${c.name}"`,
      c.email,
      `"${c.phone}"`,
      c.tier,
      c.orders,
      c.spend
    ]);
    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    if (typeof window !== "undefined") {
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "xyraa-customers-directory.csv";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
    this.toastMessage.set("Customer directory CSV exported successfully!");
    setTimeout(() => {
      this.toastMessage.set("");
    }, 3500);
  }
  static {
    this.\u0275fac = function CustomersComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CustomersComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({ type: _CustomersComponent, selectors: [["app-customers"]], decls: 86, vars: 9, consts: [[1, "admin-view-wrap"], [1, "admin-view-header", "flex", "flex-col", "sm:flex-row", "sm:items-center", "sm:justify-between", "gap-4"], [1, "admin-view-eyebrow"], [1, "admin-view-title"], [1, "admin-view-sub"], [1, "flex", "items-center", "gap-2"], ["type", "button", 1, "border", "border-[#E5E7EB]", "bg-white", "hover:bg-[#FAF8F5]", "text-[#111827]", "px-4", "py-2.5", "rounded-full", "text-xs", "sm:text-sm", "font-semibold", "shadow-2xs", "transition-colors", "inline-flex", "items-center", "gap-1.5", "cursor-pointer", 3, "click"], [1, "mb-6", "p-4", "rounded-xl", "bg-emerald-50", "border", "border-emerald-200", "text-emerald-800", "text-sm", "font-medium", "flex", "items-center", "justify-between", "animate-in", "fade-in"], [1, "grid", "grid-cols-2", "lg:grid-cols-4", "gap-4", "mb-6"], [1, "bg-white", "rounded-2xl", "border", "border-[#E5E7EB]", "p-5", "shadow-xs"], [1, "text-[11px]", "font-bold", "text-[#6B7280]", "uppercase", "tracking-wider", "block", "mb-1"], [1, "text-2xl", "sm:text-3xl", "font-extrabold", "text-[#111827]"], [1, "text-xs", "text-[#059669]", "font-medium", "mt-1", "block"], [1, "text-2xl", "sm:text-3xl", "font-extrabold", "text-[#5F0819]"], [1, "text-xs", "text-[#6B7280]", "mt-1", "block"], [1, "text-2xl", "sm:text-3xl", "font-extrabold", "text-[#059669]"], [1, "flex", "flex-wrap", "items-center", "gap-3", "mb-6"], [1, "relative", "flex-1", "min-w-[260px]", "max-w-sm"], [1, "absolute", "left-3.5", "top-1/2", "-translate-y-1/2", "text-[#9CA3AF]"], ["type", "text", "placeholder", "Search customers by name, email, or phone...", 1, "w-full", "pl-10", "pr-8", "py-2", "bg-white", "rounded-full", "border", "border-[#E5E7EB]", "text-xs", "sm:text-sm", "text-[#111827]", "placeholder-[#9CA3AF]", "focus:outline-none", "focus:border-[#5F0819]", "shadow-2xs", 3, "input", "value"], ["type", "button", 1, "absolute", "right-3", "top-1/2", "-translate-y-1/2", "text-[#9CA3AF]", "hover:text-[#111827]", "cursor-pointer"], [1, "relative"], [1, "appearance-none", "text-xs", "sm:text-sm", "pl-4", "pr-9", "py-2", "rounded-full", "border", "border-[#E5E7EB]", "bg-white", "text-[#111827]", "focus:outline-none", "focus:border-[#5F0819]", "shadow-2xs", "cursor-pointer", "font-medium", 3, "change", "value"], ["value", "All"], ["value", "Priv\xE9 Platinum"], ["value", "Gold Member"], ["value", "Standard"], [1, "pointer-events-none", "absolute", "right-3", "top-1/2", "-translate-y-1/2", "text-[#6B7280]"], [1, "admin-card", "bg-white", "border", "border-[#E5E7EB]", "rounded-2xl", "shadow-xs", "overflow-hidden"], [1, "admin-table-wrap", "overflow-x-auto"], [1, "admin-table", "w-full", "text-left"], [1, "border-b", "border-[#F3F4F6]", "text-[11px]", "font-bold", "uppercase", "text-[#6B7280]", "tracking-wider"], [1, "py-4", "px-6"], [1, "py-4", "px-6", "text-right"], [1, "divide-y", "divide-[#F3F4F6]", "text-sm"], [1, "hover:bg-[#FAF8F5]/60", "transition-colors"], [1, "fixed", "inset-0", "z-50", "bg-black/60", "backdrop-blur-xs", "flex", "items-center", "justify-center", "p-4", "animate-in", "fade-in", "duration-150"], ["type", "button", 1, "text-emerald-600", "hover:text-emerald-900", "font-bold", 3, "click"], ["type", "button", 1, "absolute", "right-3", "top-1/2", "-translate-y-1/2", "text-[#9CA3AF]", "hover:text-[#111827]", "cursor-pointer", 3, "click"], [1, "flex", "items-center", "gap-3"], [1, "w-8", "h-8", "rounded-full", "bg-[#5F0819]/10", "text-[#5F0819]", "font-bold", "text-xs", "flex", "items-center", "justify-center", "shrink-0"], [1, "text-[#111827]"], [1, "py-4", "px-6", "text-xs", "text-[#8C827A]", "font-mono"], [1, "py-4", "px-6", "text-xs", "text-[#4B5563]"], [1, "admin-status-badge", "text-xs", "font-semibold", "px-3", "py-1", "rounded-full", "border", "inline-block"], [1, "py-4", "px-6", "font-semibold", "text-[#111827]"], [1, "py-4", "px-6", "font-bold", "text-[#111827]"], ["type", "button", 1, "border", "border-[#E5E7EB]", "bg-white", "hover:bg-[#FAF8F5]", "hover:border-[#5F0819]", "hover:text-[#5F0819]", "text-xs", "font-semibold", "px-3.5", "py-1.5", "rounded-full", "shadow-2xs", "transition-colors", "cursor-pointer", 3, "click"], ["colSpan", "7", 1, "py-12", "text-center", "text-[#9CA3AF]"], [1, "bg-[#FAF7F2]", "border", "border-[#5F0819]", "rounded-2xl", "max-w-lg", "w-full", "p-6", "shadow-2xl", "space-y-4", "max-h-[90vh]", "overflow-y-auto"], [1, "flex", "items-start", "justify-between", "border-b", "border-[#E6E1DA]", "pb-3"], [1, "w-12", "h-12", "rounded-full", "bg-[#5F0819]", "text-[#FAF7F2]", "font-bold", "text-base", "flex", "items-center", "justify-center", "shrink-0"], [1, "text-[10px]", "font-extrabold", "uppercase", "tracking-widest", "text-[#5F0819]"], [1, "text-xl", "font-bold", "text-[#1F1815]"], [1, "text-xs", "text-[#8C827A]", "mt-0.5"], ["type", "button", 1, "text-[#8C827A]", "hover:text-[#1F1815]", "p-1.5", "rounded-full", "hover:bg-black/5", "cursor-pointer", 3, "click"], [1, "space-y-3"], [1, "grid", "grid-cols-2", "gap-3", "text-xs"], [1, "bg-white", "p-3.5", "rounded-xl", "border", "border-[#EBE5DF]"], [1, "text-[10px]", "uppercase", "font-bold", "text-[#8C827A]", "block", "mb-1"], [1, "font-mono", "text-[#1F1815]", "font-semibold", "block", "truncate"], [1, "text-[#1F1815]", "font-semibold", "block"], [1, "text-lg", "font-extrabold", "text-[#1F1815]", "block"], [1, "text-lg", "font-extrabold", "text-[#5F0819]", "block"], [1, "bg-white", "p-4", "rounded-xl", "border", "border-[#EBE5DF]", "text-xs"], [1, "text-[10px]", "uppercase", "font-bold", "text-[#8C827A]", "block", "mb-2"], [1, "space-y-1.5", "text-[#4A4440]"], [1, "text-emerald-600", "font-bold"], [1, "flex", "items-center", "justify-between", "pt-3", "border-t", "border-[#E6E1DA]"], ["routerLink", "/admin/orders", 1, "text-xs", "text-[#5F0819]", "hover:underline", "font-semibold", 3, "click"], ["type", "button", 1, "border", "border-[#D8CFC4]", "hover:bg-white", "text-[#4A4440]", "text-xs", "font-semibold", "px-4", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", 3, "click"]], template: function CustomersComponent_Template(rf, ctx) {
      if (rf & 1) {
        i0.\u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "span", 2);
        i0.\u0275\u0275text(4, "RELATIONSHIP MANAGEMENT");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(5, "h1", 3);
        i0.\u0275\u0275text(6, "Customers (Jane Doe & 4,891 others)");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(7, "p", 4);
        i0.\u0275\u0275text(8, " Priv\xE9 wellness club members, purchase histories and discreet communications preferences. ");
        i0.\u0275\u0275elementEnd()();
        i0.\u0275\u0275elementStart(9, "div", 5)(10, "button", 6);
        i0.\u0275\u0275listener("click", function CustomersComponent_Template_button_click_10_listener() {
          return ctx.exportCustomersCsv();
        });
        i0.\u0275\u0275elementStart(11, "span");
        i0.\u0275\u0275text(12, "\u{1F4E5}");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275text(13, " Export CSV ");
        i0.\u0275\u0275elementEnd()()();
        i0.\u0275\u0275conditionalCreate(14, CustomersComponent_Conditional_14_Template, 5, 1, "div", 7);
        i0.\u0275\u0275elementStart(15, "div", 8)(16, "div", 9)(17, "span", 10);
        i0.\u0275\u0275text(18, " TOTAL CUSTOMERS ");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(19, "div", 11);
        i0.\u0275\u0275text(20, " 4,892 ");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(21, "span", 12);
        i0.\u0275\u0275text(22);
        i0.\u0275\u0275elementEnd()();
        i0.\u0275\u0275elementStart(23, "div", 9)(24, "span", 10);
        i0.\u0275\u0275text(25, " PRIV\xC9 PLATINUM VIPS ");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(26, "div", 13);
        i0.\u0275\u0275text(27);
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(28, "span", 14);
        i0.\u0275\u0275text(29, " Top tier spenders (> \u20A650,000) ");
        i0.\u0275\u0275elementEnd()();
        i0.\u0275\u0275elementStart(30, "div", 9)(31, "span", 10);
        i0.\u0275\u0275text(32, " TOTAL SPEND (DIRECTORY) ");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(33, "div", 11);
        i0.\u0275\u0275text(34);
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(35, "span", 14);
        i0.\u0275\u0275text(36, " Across 32 registered orders ");
        i0.\u0275\u0275elementEnd()();
        i0.\u0275\u0275elementStart(37, "div", 9)(38, "span", 10);
        i0.\u0275\u0275text(39, " REPEAT ORDER RATE ");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(40, "div", 15);
        i0.\u0275\u0275text(41, " 84.6% ");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(42, "span", 14);
        i0.\u0275\u0275text(43, " High brand retention & loyalty ");
        i0.\u0275\u0275elementEnd()()();
        i0.\u0275\u0275elementStart(44, "div", 16)(45, "div", 17)(46, "span", 18);
        i0.\u0275\u0275text(47, "\u{1F50D}");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(48, "input", 19);
        i0.\u0275\u0275listener("input", function CustomersComponent_Template_input_input_48_listener($event) {
          return ctx.onSearchInput($event);
        });
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275conditionalCreate(49, CustomersComponent_Conditional_49_Template, 2, 0, "button", 20);
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(50, "div", 21)(51, "select", 22);
        i0.\u0275\u0275listener("change", function CustomersComponent_Template_select_change_51_listener($event) {
          return ctx.onTierFilterChange($event);
        });
        i0.\u0275\u0275elementStart(52, "option", 23);
        i0.\u0275\u0275text(53, "All Membership Tiers");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(54, "option", 24);
        i0.\u0275\u0275text(55, "Priv\xE9 Platinum");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(56, "option", 25);
        i0.\u0275\u0275text(57, "Gold Member");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(58, "option", 26);
        i0.\u0275\u0275text(59, "Standard");
        i0.\u0275\u0275elementEnd()();
        i0.\u0275\u0275elementStart(60, "span", 27);
        i0.\u0275\u0275text(61, "\u25BC");
        i0.\u0275\u0275elementEnd()()();
        i0.\u0275\u0275elementStart(62, "div", 28)(63, "div", 29)(64, "table", 30)(65, "thead")(66, "tr", 31)(67, "th", 32);
        i0.\u0275\u0275text(68, "Customer");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(69, "th", 32);
        i0.\u0275\u0275text(70, "Email");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(71, "th", 32);
        i0.\u0275\u0275text(72, "Phone");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(73, "th", 32);
        i0.\u0275\u0275text(74, "Membership");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(75, "th", 32);
        i0.\u0275\u0275text(76, "Orders");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(77, "th", 32);
        i0.\u0275\u0275text(78, "Total Spend");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(79, "th", 33);
        i0.\u0275\u0275text(80, "Action");
        i0.\u0275\u0275elementEnd()()();
        i0.\u0275\u0275elementStart(81, "tbody", 34);
        i0.\u0275\u0275repeaterCreate(82, CustomersComponent_For_83_Template, 21, 25, "tr", 35, _forTrack0);
        i0.\u0275\u0275conditionalCreate(84, CustomersComponent_Conditional_84_Template, 3, 0, "tr");
        i0.\u0275\u0275elementEnd()()()();
        i0.\u0275\u0275conditionalCreate(85, CustomersComponent_Conditional_85_Template, 62, 7, "div", 36);
        i0.\u0275\u0275elementEnd();
      }
      if (rf & 2) {
        i0.\u0275\u0275advance(14);
        i0.\u0275\u0275conditional(ctx.toastMessage() ? 14 : -1);
        i0.\u0275\u0275advance(8);
        i0.\u0275\u0275textInterpolate1(" ", ctx.customers().length, " priority directory profiles ");
        i0.\u0275\u0275advance(5);
        i0.\u0275\u0275textInterpolate1(" ", ctx.platinumCount(), " ");
        i0.\u0275\u0275advance(7);
        i0.\u0275\u0275textInterpolate1(" \u20A6", ctx.totalSpend().toLocaleString(), " ");
        i0.\u0275\u0275advance(14);
        i0.\u0275\u0275property("value", ctx.searchQuery());
        i0.\u0275\u0275advance();
        i0.\u0275\u0275conditional(ctx.searchQuery() ? 49 : -1);
        i0.\u0275\u0275advance(2);
        i0.\u0275\u0275property("value", ctx.tierFilter());
        i0.\u0275\u0275advance(31);
        i0.\u0275\u0275repeater(ctx.filteredCustomers());
        i0.\u0275\u0275advance(2);
        i0.\u0275\u0275conditional(ctx.filteredCustomers().length === 0 ? 84 : -1);
        i0.\u0275\u0275advance();
        i0.\u0275\u0275conditional(ctx.selectedCustomer() ? 85 : -1);
      }
    }, dependencies: [CommonModule, RouterModule, i1.RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(CustomersComponent, [{
    type: Component,
    args: [{ selector: "app-customers", standalone: true, imports: [CommonModule, RouterModule], template: `<div class="admin-view-wrap">
  <!-- Header -->
  <div class="admin-view-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
    <div>
      <span class="admin-view-eyebrow">RELATIONSHIP MANAGEMENT</span>
      <h1 class="admin-view-title">Customers (Jane Doe & 4,891 others)</h1>
      <p class="admin-view-sub">
        Priv\xE9 wellness club members, purchase histories and discreet communications preferences.
      </p>
    </div>
    <div class="flex items-center gap-2">
      <button
        type="button"
        (click)="exportCustomersCsv()"
        class="border border-[#E5E7EB] bg-white hover:bg-[#FAF8F5] text-[#111827] px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold shadow-2xs transition-colors inline-flex items-center gap-1.5 cursor-pointer"
      >
        <span>\u{1F4E5}</span> Export CSV
      </button>
    </div>
  </div>

  @if (toastMessage()) {
    <div class="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center justify-between animate-in fade-in">
      <span>{{ toastMessage() }}</span>
      <button type="button" (click)="toastMessage.set('')" class="text-emerald-600 hover:text-emerald-900 font-bold">\u2715</button>
    </div>
  }

  <!-- 4 Metric Cards -->
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs">
      <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block mb-1">
        TOTAL CUSTOMERS
      </span>
      <div class="text-2xl sm:text-3xl font-extrabold text-[#111827]">
        4,892
      </div>
      <span class="text-xs text-[#059669] font-medium mt-1 block">
        {{ customers().length }} priority directory profiles
      </span>
    </div>

    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs">
      <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block mb-1">
        PRIV\xC9 PLATINUM VIPS
      </span>
      <div class="text-2xl sm:text-3xl font-extrabold text-[#5F0819]">
        {{ platinumCount() }}
      </div>
      <span class="text-xs text-[#6B7280] mt-1 block">
        Top tier spenders (> \u20A650,000)
      </span>
    </div>

    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs">
      <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block mb-1">
        TOTAL SPEND (DIRECTORY)
      </span>
      <div class="text-2xl sm:text-3xl font-extrabold text-[#111827]">
        \u20A6{{ totalSpend().toLocaleString() }}
      </div>
      <span class="text-xs text-[#6B7280] mt-1 block">
        Across 32 registered orders
      </span>
    </div>

    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs">
      <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block mb-1">
        REPEAT ORDER RATE
      </span>
      <div class="text-2xl sm:text-3xl font-extrabold text-[#059669]">
        84.6%
      </div>
      <span class="text-xs text-[#6B7280] mt-1 block">
        High brand retention & loyalty
      </span>
    </div>
  </div>

  <!-- Search & Tier Filter Bar -->
  <div class="flex flex-wrap items-center gap-3 mb-6">
    <div class="relative flex-1 min-w-[260px] max-w-sm">
      <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]">\u{1F50D}</span>
      <input
        type="text"
        placeholder="Search customers by name, email, or phone..."
        [value]="searchQuery()"
        (input)="onSearchInput($event)"
        class="w-full pl-10 pr-8 py-2 bg-white rounded-full border border-[#E5E7EB] text-xs sm:text-sm text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#5F0819] shadow-2xs"
      />
      @if (searchQuery()) {
        <button
          type="button"
          (click)="searchQuery.set('')"
          class="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#111827] cursor-pointer"
        >
          \u2715
        </button>
      }
    </div>

    <div class="relative">
      <select
        [value]="tierFilter()"
        (change)="onTierFilterChange($event)"
        class="appearance-none text-xs sm:text-sm pl-4 pr-9 py-2 rounded-full border border-[#E5E7EB] bg-white text-[#111827] focus:outline-none focus:border-[#5F0819] shadow-2xs cursor-pointer font-medium"
      >
        <option value="All">All Membership Tiers</option>
        <option value="Priv\xE9 Platinum">Priv\xE9 Platinum</option>
        <option value="Gold Member">Gold Member</option>
        <option value="Standard">Standard</option>
      </select>
      <span class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280]">\u25BC</span>
    </div>
  </div>

  <!-- Customers Table Card -->
  <div class="admin-card bg-white border border-[#E5E7EB] rounded-2xl shadow-xs overflow-hidden">
    <div class="admin-table-wrap overflow-x-auto">
      <table class="admin-table w-full text-left">
        <thead>
          <tr class="border-b border-[#F3F4F6] text-[11px] font-bold uppercase text-[#6B7280] tracking-wider">
            <th class="py-4 px-6">Customer</th>
            <th class="py-4 px-6">Email</th>
            <th class="py-4 px-6">Phone</th>
            <th class="py-4 px-6">Membership</th>
            <th class="py-4 px-6">Orders</th>
            <th class="py-4 px-6">Total Spend</th>
            <th class="py-4 px-6 text-right">Action</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[#F3F4F6] text-sm">
          @for (cust of filteredCustomers(); track cust.email) {
            <tr class="hover:bg-[#FAF8F5]/60 transition-colors">
              <td class="py-4 px-6">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-full bg-[#5F0819]/10 text-[#5F0819] font-bold text-xs flex items-center justify-center shrink-0">
                    {{ cust.name.slice(0, 2).toUpperCase() }}
                  </div>
                  <strong class="text-[#111827]">{{ cust.name }}</strong>
                </div>
              </td>
              <td class="py-4 px-6 text-xs text-[#8C827A] font-mono">{{ cust.email }}</td>
              <td class="py-4 px-6 text-xs text-[#4B5563]">{{ cust.phone }}</td>
              <td class="py-4 px-6">
                <span
                  class="admin-status-badge text-xs font-semibold px-3 py-1 rounded-full border inline-block"
                  [class.bg-[#FAF7F2]]="cust.tier === 'Priv\xE9 Platinum'"
                  [class.text-[#5F0819]]="cust.tier === 'Priv\xE9 Platinum'"
                  [class.border-[#5F0819]/40]="cust.tier === 'Priv\xE9 Platinum'"
                  [class.bg-[#FFFBEB]]="cust.tier === 'Gold Member'"
                  [class.text-[#D97706]]="cust.tier === 'Gold Member'"
                  [class.border-[#FDE68A]]="cust.tier === 'Gold Member'"
                  [class.bg-[#F3F4F6]]="cust.tier === 'Standard'"
                  [class.text-[#4B5563]]="cust.tier === 'Standard'"
                  [class.border-[#E5E7EB]]="cust.tier === 'Standard'"
                >
                  {{ cust.tier }}
                </span>
              </td>
              <td class="py-4 px-6 font-semibold text-[#111827]">{{ cust.orders }}</td>
              <td class="py-4 px-6 font-bold text-[#111827]">\u20A6{{ cust.spend.toLocaleString() }}</td>
              <td class="py-4 px-6 text-right">
                <button
                  type="button"
                  (click)="selectedCustomer.set(cust)"
                  class="border border-[#E5E7EB] bg-white hover:bg-[#FAF8F5] hover:border-[#5F0819] hover:text-[#5F0819] text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-2xs transition-colors cursor-pointer"
                >
                  View Profile
                </button>
              </td>
            </tr>
          }
          @if (filteredCustomers().length === 0) {
            <tr>
              <td colSpan="7" class="py-12 text-center text-[#9CA3AF]">
                No customer profiles matching your filter.
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  </div>

  <!-- Customer Profile Dossier Modal -->
  @if (selectedCustomer()) {
    <div class="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div class="bg-[#FAF7F2] border border-[#5F0819] rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div class="flex items-start justify-between border-b border-[#E6E1DA] pb-3">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-full bg-[#5F0819] text-[#FAF7F2] font-bold text-base flex items-center justify-center shrink-0">
              {{ selectedCustomer()?.name?.slice(0, 2)?.toUpperCase() }}
            </div>
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-[#5F0819]">
                Priv\xE9 Customer Dossier
              </span>
              <h3 class="text-xl font-bold text-[#1F1815]">{{ selectedCustomer()?.name }}</h3>
              <p class="text-xs text-[#8C827A] mt-0.5">{{ selectedCustomer()?.tier }}</p>
            </div>
          </div>
          <button
            type="button"
            (click)="selectedCustomer.set(null)"
            class="text-[#8C827A] hover:text-[#1F1815] p-1.5 rounded-full hover:bg-black/5 cursor-pointer"
          >
            \u2715
          </button>
        </div>

        <div class="space-y-3">
          <div class="grid grid-cols-2 gap-3 text-xs">
            <div class="bg-white p-3.5 rounded-xl border border-[#EBE5DF]">
              <span class="text-[10px] uppercase font-bold text-[#8C827A] block mb-1">Email Address</span>
              <span class="font-mono text-[#1F1815] font-semibold block truncate">{{ selectedCustomer()?.email }}</span>
            </div>
            <div class="bg-white p-3.5 rounded-xl border border-[#EBE5DF]">
              <span class="text-[10px] uppercase font-bold text-[#8C827A] block mb-1">Telephone</span>
              <span class="text-[#1F1815] font-semibold block">{{ selectedCustomer()?.phone }}</span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3 text-xs">
            <div class="bg-white p-3.5 rounded-xl border border-[#EBE5DF]">
              <span class="text-[10px] uppercase font-bold text-[#8C827A] block mb-1">Completed Orders</span>
              <span class="text-lg font-extrabold text-[#1F1815] block">{{ selectedCustomer()?.orders }}</span>
            </div>
            <div class="bg-white p-3.5 rounded-xl border border-[#EBE5DF]">
              <span class="text-[10px] uppercase font-bold text-[#8C827A] block mb-1">Lifetime Spend</span>
              <span class="text-lg font-extrabold text-[#5F0819] block">\u20A6{{ selectedCustomer()?.spend?.toLocaleString() }}</span>
            </div>
          </div>

          <div class="bg-white p-4 rounded-xl border border-[#EBE5DF] text-xs">
            <span class="text-[10px] uppercase font-bold text-[#8C827A] block mb-2">Delivery & Privacy Preferences</span>
            <div class="space-y-1.5 text-[#4A4440]">
              <div class="flex items-center gap-2">
                <span class="text-emerald-600 font-bold">\u2713</span>
                <span>Discreet Plain Packaging Enforced (Zero External Logos)</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-emerald-600 font-bold">\u2713</span>
                <span>SMS Notification Before Driver Arrival</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-emerald-600 font-bold">\u2713</span>
                <span>Exclusive Priv\xE9 Member Priority Dispatch</span>
              </div>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between pt-3 border-t border-[#E6E1DA]">
          <a
            routerLink="/admin/orders"
            (click)="selectedCustomer.set(null)"
            class="text-xs text-[#5F0819] hover:underline font-semibold"
          >
            View Customer Orders \u2192
          </a>
          <button
            type="button"
            (click)="selectedCustomer.set(null)"
            class="border border-[#D8CFC4] hover:bg-white text-[#4A4440] text-xs font-semibold px-4 py-2 rounded-xl transition-colors cursor-pointer"
          >
            Close Dossier
          </button>
        </div>
      </div>
    </div>
  }
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassDebugInfo(CustomersComponent, { className: "CustomersComponent", filePath: "projects/admin-crm/src/app/customers/customers.component.ts", lineNumber: 34 });
})();

// projects/admin-crm/src/app/distributors/distributors.component.ts
import { Component as Component2, computed as computed2, signal as signal2 } from "@angular/core";
import { CommonModule as CommonModule2 } from "@angular/common";
import { RouterModule as RouterModule2 } from "@angular/router";
import * as i02 from "@angular/core";
var _forTrack02 = ($index, $item) => $item.id;
function DistributorsComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275domElementStart(0, "div", 5)(1, "span");
    i02.\u0275\u0275text(2);
    i02.\u0275\u0275domElementEnd();
    i02.\u0275\u0275domElementStart(3, "button", 37);
    i02.\u0275\u0275domListener("click", function DistributorsComponent_Conditional_8_Template_button_click_3_listener() {
      i02.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.toastMessage.set(""));
    });
    i02.\u0275\u0275text(4, "\u2715");
    i02.\u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r1.toastMessage());
  }
}
function DistributorsComponent_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275domElementStart(0, "button", 38);
    i02.\u0275\u0275domListener("click", function DistributorsComponent_Conditional_40_Template_button_click_0_listener() {
      i02.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.searchQuery.set(""));
    });
    i02.\u0275\u0275text(1, " \u2715 ");
    i02.\u0275\u0275domElementEnd();
  }
}
function DistributorsComponent_For_58_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275domElementStart(0, "option", 27);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const c_r4 = ctx.$implicit;
    i02.\u0275\u0275domProperty("value", c_r4);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(c_r4);
  }
}
function DistributorsComponent_For_82_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275domElementStart(0, "tr", 35)(1, "td", 39)(2, "span", 40);
    i02.\u0275\u0275text(3);
    i02.\u0275\u0275domElementEnd()();
    i02.\u0275\u0275domElementStart(4, "td", 39)(5, "div")(6, "strong", 41);
    i02.\u0275\u0275text(7);
    i02.\u0275\u0275domElementEnd();
    i02.\u0275\u0275domElementStart(8, "span", 42);
    i02.\u0275\u0275text(9);
    i02.\u0275\u0275domElementEnd()()();
    i02.\u0275\u0275domElementStart(10, "td", 39)(11, "div")(12, "span", 43);
    i02.\u0275\u0275text(13);
    i02.\u0275\u0275domElementEnd();
    i02.\u0275\u0275domElementStart(14, "span", 44);
    i02.\u0275\u0275text(15);
    i02.\u0275\u0275domElementEnd()()();
    i02.\u0275\u0275domElementStart(16, "td", 39)(17, "span", 45);
    i02.\u0275\u0275text(18);
    i02.\u0275\u0275domElementEnd()();
    i02.\u0275\u0275domElementStart(19, "td", 39)(20, "span", 46);
    i02.\u0275\u0275text(21);
    i02.\u0275\u0275domElementEnd()();
    i02.\u0275\u0275domElementStart(22, "td", 39)(23, "span", 47);
    i02.\u0275\u0275text(24);
    i02.\u0275\u0275domElementEnd()();
    i02.\u0275\u0275domElementStart(25, "td", 48)(26, "div", 49)(27, "button", 50);
    i02.\u0275\u0275domListener("click", function DistributorsComponent_For_82_Template_button_click_27_listener() {
      const app_r6 = i02.\u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.selectedApplication.set(app_r6));
    });
    i02.\u0275\u0275text(28, " \u{1F441} ");
    i02.\u0275\u0275domElementEnd();
    i02.\u0275\u0275domElementStart(29, "button", 51);
    i02.\u0275\u0275domListener("click", function DistributorsComponent_For_82_Template_button_click_29_listener() {
      const app_r6 = i02.\u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.approveApplication(app_r6));
    });
    i02.\u0275\u0275text(30, " \u2713 ");
    i02.\u0275\u0275domElementEnd();
    i02.\u0275\u0275domElementStart(31, "button", 52);
    i02.\u0275\u0275domListener("click", function DistributorsComponent_For_82_Template_button_click_31_listener() {
      const app_r6 = i02.\u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.rejectApplication(app_r6));
    });
    i02.\u0275\u0275text(32, " \u2715 ");
    i02.\u0275\u0275domElementEnd()()()();
  }
  if (rf & 2) {
    const app_r6 = ctx.$implicit;
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate1(" ", app_r6.id, " ");
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate1(" ", app_r6.company, " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", app_r6.category, " ");
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate1(" ", app_r6.applicant, " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", app_r6.email, " ");
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate1(" ", app_r6.location, " ");
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate1(" ", app_r6.submittedDate, " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275classProp("bg-[#ECFDF5]", app_r6.status === "Approved")("text-[#059669]", app_r6.status === "Approved")("border-[#A7F3D0]", app_r6.status === "Approved")("bg-[#FEF2F2]", app_r6.status === "Rejected")("text-[#DC2626]", app_r6.status === "Rejected")("border-[#FECACA]", app_r6.status === "Rejected")("bg-[#FFFBEB]", app_r6.status === "Pending")("text-[#D97706]", app_r6.status === "Pending")("border-[#FDE68A]", app_r6.status === "Pending");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", app_r6.status, " ");
  }
}
function DistributorsComponent_Conditional_83_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275domElementStart(0, "tr")(1, "td", 53);
    i02.\u0275\u0275text(2, " No applications found matching your criteria. ");
    i02.\u0275\u0275domElementEnd()();
  }
}
function DistributorsComponent_Conditional_84_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275domElementStart(0, "button", 80);
    i02.\u0275\u0275domListener("click", function DistributorsComponent_Conditional_84_Conditional_51_Template_button_click_0_listener() {
      i02.\u0275\u0275restoreView(_r8);
      const ctx_r1 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r1.rejectSelectedApplication());
    });
    i02.\u0275\u0275text(1, " \u2715 Reject Partner ");
    i02.\u0275\u0275domElementEnd();
  }
}
function DistributorsComponent_Conditional_84_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275domElementStart(0, "button", 81);
    i02.\u0275\u0275domListener("click", function DistributorsComponent_Conditional_84_Conditional_52_Template_button_click_0_listener() {
      i02.\u0275\u0275restoreView(_r9);
      const ctx_r1 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r1.approveSelectedApplication());
    });
    i02.\u0275\u0275text(1, " \u2713 Approve Partner ");
    i02.\u0275\u0275domElementEnd();
  }
}
function DistributorsComponent_Conditional_84_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275domElementStart(0, "div", 36)(1, "div", 54)(2, "div", 55)(3, "div")(4, "span", 56);
    i02.\u0275\u0275text(5, " Distributor Application Dossier ");
    i02.\u0275\u0275domElementEnd();
    i02.\u0275\u0275domElementStart(6, "h3", 57);
    i02.\u0275\u0275text(7);
    i02.\u0275\u0275domElementEnd();
    i02.\u0275\u0275domElementStart(8, "p", 58);
    i02.\u0275\u0275text(9, " Reference: ");
    i02.\u0275\u0275domElementStart(10, "strong", 59);
    i02.\u0275\u0275text(11);
    i02.\u0275\u0275domElementEnd();
    i02.\u0275\u0275text(12);
    i02.\u0275\u0275domElementEnd()();
    i02.\u0275\u0275domElementStart(13, "button", 60);
    i02.\u0275\u0275domListener("click", function DistributorsComponent_Conditional_84_Template_button_click_13_listener() {
      i02.\u0275\u0275restoreView(_r7);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.selectedApplication.set(null));
    });
    i02.\u0275\u0275text(14, " \u2715 ");
    i02.\u0275\u0275domElementEnd()();
    i02.\u0275\u0275domElementStart(15, "div", 61)(16, "div", 62)(17, "span", 63);
    i02.\u0275\u0275text(18, " Applicant Contact ");
    i02.\u0275\u0275domElementEnd();
    i02.\u0275\u0275domElementStart(19, "strong", 64);
    i02.\u0275\u0275text(20);
    i02.\u0275\u0275domElementEnd();
    i02.\u0275\u0275domElementStart(21, "span", 65);
    i02.\u0275\u0275text(22);
    i02.\u0275\u0275domElementEnd();
    i02.\u0275\u0275domElementStart(23, "span", 66);
    i02.\u0275\u0275text(24);
    i02.\u0275\u0275domElementEnd()();
    i02.\u0275\u0275domElementStart(25, "div", 62)(26, "span", 63);
    i02.\u0275\u0275text(27, " Commercial Territory ");
    i02.\u0275\u0275domElementEnd();
    i02.\u0275\u0275domElementStart(28, "strong", 67);
    i02.\u0275\u0275text(29);
    i02.\u0275\u0275domElementEnd();
    i02.\u0275\u0275domElementStart(30, "span", 68);
    i02.\u0275\u0275text(31);
    i02.\u0275\u0275domElementEnd();
    i02.\u0275\u0275domElementStart(32, "span", 69);
    i02.\u0275\u0275text(33);
    i02.\u0275\u0275domElementEnd()()();
    i02.\u0275\u0275domElementStart(34, "div", 70)(35, "span", 63);
    i02.\u0275\u0275text(36, " Corporate Registration & Regulatory Dossier ");
    i02.\u0275\u0275domElementEnd();
    i02.\u0275\u0275domElementStart(37, "div", 71)(38, "code", 72);
    i02.\u0275\u0275text(39);
    i02.\u0275\u0275domElementEnd();
    i02.\u0275\u0275domElementStart(40, "span", 73);
    i02.\u0275\u0275text(41, " NAFDAC & CAC Verified ");
    i02.\u0275\u0275domElementEnd()()();
    i02.\u0275\u0275domElementStart(42, "div", 70)(43, "span", 63);
    i02.\u0275\u0275text(44, " Application Notes & Commercial Expansion Strategy ");
    i02.\u0275\u0275domElementEnd();
    i02.\u0275\u0275domElementStart(45, "p", 74);
    i02.\u0275\u0275text(46);
    i02.\u0275\u0275domElementEnd()();
    i02.\u0275\u0275domElementStart(47, "div", 75)(48, "button", 76);
    i02.\u0275\u0275domListener("click", function DistributorsComponent_Conditional_84_Template_button_click_48_listener() {
      i02.\u0275\u0275restoreView(_r7);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.selectedApplication.set(null));
    });
    i02.\u0275\u0275text(49, " Close Dossier ");
    i02.\u0275\u0275domElementEnd();
    i02.\u0275\u0275domElementStart(50, "div", 77);
    i02.\u0275\u0275conditionalCreate(51, DistributorsComponent_Conditional_84_Conditional_51_Template, 2, 0, "button", 78);
    i02.\u0275\u0275conditionalCreate(52, DistributorsComponent_Conditional_84_Conditional_52_Template, 2, 0, "button", 79);
    i02.\u0275\u0275domElementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275textInterpolate(ctx_r1.selectedApplication()?.company);
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate(ctx_r1.selectedApplication()?.id);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" \xB7 Submitted: ", ctx_r1.selectedApplication()?.submittedDate, " ");
    i02.\u0275\u0275advance(8);
    i02.\u0275\u0275textInterpolate(ctx_r1.selectedApplication()?.applicant);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r1.selectedApplication()?.email);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r1.selectedApplication()?.phone);
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275textInterpolate(ctx_r1.selectedApplication()?.territory);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", ctx_r1.selectedApplication()?.monthlyVolume, " / mo ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r1.selectedApplication()?.category);
    i02.\u0275\u0275advance(6);
    i02.\u0275\u0275textInterpolate(ctx_r1.selectedApplication()?.cac);
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275textInterpolate(ctx_r1.selectedApplication()?.notes);
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275conditional(ctx_r1.selectedApplication()?.status !== "Rejected" ? 51 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(ctx_r1.selectedApplication()?.status !== "Approved" ? 52 : -1);
  }
}
var INITIAL_DISTRIBUTORS = [
  {
    id: "DA-2026-1000",
    company: "HealthPlus Pharmacy Chain",
    applicant: "Dr. Folake Adebisi",
    email: "procurement@healthplus.ng",
    phone: "+234 803 456 7890",
    location: "Lagos",
    territory: "Lagos & South-West (42 Branches)",
    category: "Retail Pharmacy Chain",
    monthlyVolume: "\u20A618,500,000",
    submittedDate: "28 Sept 2026",
    status: "Pending",
    cac: "RC-482910",
    notes: "Express interest in stocking complete XYRAA flavoured lubricants and premium thin condoms on prime counter displays across all Victoria Island, Ikoyi and Ikeja flagship branches."
  },
  {
    id: "DA-2026-1001",
    company: "Alpha Medics & Luxury Spa",
    applicant: "Dr. Ibrahim Danjuma",
    email: "admin@alphamedics.com.ng",
    phone: "+234 812 901 2345",
    location: "Abuja",
    territory: "FCT Abuja & Maitama",
    category: "Luxury Spa & Wellness Clinic",
    monthlyVolume: "\u20A69,200,000",
    submittedDate: "20 Sept 2026",
    status: "Pending",
    cac: "RC-392817",
    notes: "Specializing in couples massage therapies and post-natal care. Requires co-branded display packaging and certified clinical compliance dossiers."
  },
  {
    id: "DA-2026-1002",
    company: "MedCare Distribution Hub",
    applicant: "Tamuno Briggs",
    email: "t.briggs@medcarehub.ng",
    phone: "+234 705 678 1234",
    location: "Port Harcourt",
    territory: "Port Harcourt & Niger Delta",
    category: "Regional Wholesale Depot",
    monthlyVolume: "\u20A624,000,000",
    submittedDate: "12 Sept 2026",
    status: "Approved",
    cac: "RC-192843",
    notes: "Licensed pharmaceutical logistics fleet covering Rivers, Bayelsa, and Delta states with temperature-controlled transit and dedicated discreet delivery drivers."
  },
  {
    id: "DA-2026-1003",
    company: "CarePoint Retailers Ltd",
    applicant: "Mrs. Ngozi Emenalo",
    email: "ngozi@carepointretail.com",
    phone: "+234 802 345 6789",
    location: "Ibadan",
    territory: "Ibadan & Oyo State",
    category: "Supermarket & Wellness Stores",
    monthlyVolume: "\u20A67,500,000",
    submittedDate: "02 Sept 2026",
    status: "Approved",
    cac: "RC-671294",
    notes: "Approved for regional distribution tier 2. First consignment dispatched via Lagos Central Hub."
  },
  {
    id: "DA-2026-1004",
    company: "Apex Northern Pharmaceuticals",
    applicant: "Suleiman Bello",
    email: "s.bello@apexpharm.ng",
    phone: "+234 803 112 9988",
    location: "Kano",
    territory: "Kano & Kaduna State",
    category: "Pharmaceutical Distributor",
    monthlyVolume: "\u20A65,000,000",
    submittedDate: "16 Sept 2026",
    status: "Rejected",
    cac: "RC-310928",
    notes: "Territory exclusivity conflicts with current primary distribution agreements in the state."
  },
  {
    id: "DA-2026-1005",
    company: "Skylight Wellness & Hospitality",
    applicant: "Damilola Coker",
    email: "procurement@skylightlagos.com",
    phone: "+234 818 234 5678",
    location: "Lagos",
    territory: "Victoria Island & Ikoyi, Lagos",
    category: "Hospitality & Spa Boutique",
    monthlyVolume: "\u20A66,400,000",
    submittedDate: "15 Aug 2026",
    status: "Pending",
    cac: "RC-829104",
    notes: "Supplying 5 boutique hotels and luxury suites with private minibar intimacy amenities and couple gift sets."
  },
  {
    id: "DA-2026-1006",
    company: "Sunrise Distributions",
    applicant: "Ibrahim Musa",
    email: "sunrisedistributions@gmail.com",
    phone: "+234 703 889 0011",
    location: "Enugu",
    territory: "Enugu & South-East",
    category: "Regional Distribution Network",
    monthlyVolume: "\u20A614,000,000",
    submittedDate: "04 Sept 2026",
    status: "Approved",
    cac: "RC-449182",
    notes: "Direct wholesale depot covering Eastern regional pharmacies and luxury personal wellness clinics."
  },
  {
    id: "DA-2026-1007",
    company: "Zaria Health Supply Hub",
    applicant: "Mansur Abdullahi",
    email: "m.abdullahi@zariahealth.ng",
    phone: "+234 806 778 9900",
    location: "Kaduna",
    territory: "Kaduna & Zaria",
    category: "Medical Logistics",
    monthlyVolume: "\u20A64,800,000",
    submittedDate: "10 Aug 2026",
    status: "Rejected",
    cac: "RC-718290",
    notes: "Incomplete cold-chain storage documentation and audit verification."
  },
  {
    id: "DA-2026-1008",
    company: "Priv\xE9 Luxury Supply Concierge",
    applicant: "Ngozi Adeleke",
    email: "procurement@priveluxury.ng",
    phone: "+234 809 112 8844",
    location: "Abuja",
    territory: "FCT & Diplomatic Zone",
    category: "Hospitality & Boutique Bulk",
    monthlyVolume: "\u20A619,000,000",
    submittedDate: "22 Aug 2026",
    status: "Approved",
    cac: "RC-992140",
    notes: "VIP room mini-bars, luxury suites and high-end boutique hotels across Maitama and Central Abuja."
  },
  {
    id: "DA-2026-1009",
    company: "Delta Commercial Merchants Ltd",
    applicant: "Chinedu Eke",
    email: "c.eke@deltamerchants.ng",
    phone: "+234 805 776 3321",
    location: "Port Harcourt",
    territory: "Rivers & Bayelsa",
    category: "Direct Wholesale Depots",
    monthlyVolume: "\u20A611,500,000",
    submittedDate: "11 Aug 2026",
    status: "Approved",
    cac: "RC-720193",
    notes: "Bulk redistribution to pharmaceutical and wellness retailers in Rivers, Bayelsa, and Delta states."
  }
];
var INITIAL_WHOLESALERS = [
  {
    id: "WA-2026-2001",
    company: "Bright Star Ventures",
    applicant: "David Okonkwo",
    email: "brightstarventures@gmail.com",
    phone: "+234 802 334 1122",
    location: "Lagos",
    territory: "Ikeja & Greater Lagos",
    category: "Earbuds & Intimate Accessories",
    monthlyVolume: "\u20A616,500,000",
    submittedDate: "28 Sept 2026",
    status: "Pending",
    cac: "RC-552194",
    notes: "Major consumer distributor for 18 retail and wellness outlets across Ikeja, Victoria Island, and Surulere."
  },
  {
    id: "WA-2026-2002",
    company: "Kano Commercial Traders",
    applicant: "Fatima Bello",
    email: "kanotechtraders@gmail.com",
    phone: "+234 813 445 6677",
    location: "Kano",
    territory: "Kano Commercial Center",
    category: "Consumer Wellness Depot",
    monthlyVolume: "\u20A68,200,000",
    submittedDate: "16 Sept 2026",
    status: "Rejected",
    cac: "RC-381920",
    notes: "Incomplete regulatory documentation and regional cold-storage verification audit."
  },
  {
    id: "WA-2026-2003",
    company: "Eastern Bulk Depots Ltd",
    applicant: "Ibrahim Musa",
    email: "sunrisedistributions@gmail.com",
    phone: "+234 703 889 0011",
    location: "Enugu",
    territory: "Enugu & Onitsha",
    category: "Consumer Goods Wholesale",
    monthlyVolume: "\u20A622,000,000",
    submittedDate: "04 Sept 2026",
    status: "Approved",
    cac: "RC-449182",
    notes: "Authorized wholesale depot for Eastern region supermarkets, hotels, and luxury wellness stores."
  }
];
var DistributorsComponent = class _DistributorsComponent {
  constructor() {
    this.partnerTab = signal2(
      "distributors",
      ...ngDevMode ? [{ debugName: "partnerTab" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.distributorApplications = signal2(
      INITIAL_DISTRIBUTORS,
      ...ngDevMode ? [{ debugName: "distributorApplications" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.wholesalerApplications = signal2(
      INITIAL_WHOLESALERS,
      ...ngDevMode ? [{ debugName: "wholesalerApplications" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.searchQuery = signal2(
      "",
      ...ngDevMode ? [{ debugName: "searchQuery" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.statusFilter = signal2(
      "All",
      ...ngDevMode ? [{ debugName: "statusFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.categoryFilter = signal2(
      "All",
      ...ngDevMode ? [{ debugName: "categoryFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedApplication = signal2(
      null,
      ...ngDevMode ? [{ debugName: "selectedApplication" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.toastMessage = signal2(
      "",
      ...ngDevMode ? [{ debugName: "toastMessage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.partnerCategories = [
      "Retail Pharmacy Chain",
      "Luxury Spa & Wellness Clinic",
      "Regional Wholesale Depot",
      "Supermarket & Wellness Stores",
      "Hospitality & Spa Boutique",
      "Medical Logistics",
      "Hospitality & Boutique Bulk"
    ];
    this.currentList = computed2(
      () => {
        return this.partnerTab() === "distributors" ? this.distributorApplications() : this.wholesalerApplications();
      },
      ...ngDevMode ? [{ debugName: "currentList" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.pendingCount = computed2(
      () => this.currentList().filter((a) => a.status === "Pending").length,
      ...ngDevMode ? [{ debugName: "pendingCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.approvedCount = computed2(
      () => this.currentList().filter((a) => a.status === "Approved").length,
      ...ngDevMode ? [{ debugName: "approvedCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.rejectedCount = computed2(
      () => this.currentList().filter((a) => a.status === "Rejected").length,
      ...ngDevMode ? [{ debugName: "rejectedCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredApplications = computed2(
      () => {
        const list = this.currentList();
        const q = this.searchQuery().toLowerCase().trim();
        const st = this.statusFilter();
        const cat = this.categoryFilter();
        return list.filter((app) => {
          const matchesStatus = st === "All" || app.status === st;
          const matchesCat = cat === "All" || app.category === cat;
          const matchesSearch = !q || app.company.toLowerCase().includes(q) || app.applicant.toLowerCase().includes(q) || app.email.toLowerCase().includes(q) || app.id.toLowerCase().includes(q);
          return matchesStatus && matchesCat && matchesSearch;
        });
      },
      ...ngDevMode ? [{ debugName: "filteredApplications" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  onSearchInput(event) {
    const val = event.target.value;
    this.searchQuery.set(val);
  }
  onStatusFilterChange(event) {
    const val = event.target.value;
    this.statusFilter.set(val);
  }
  onCategoryFilterChange(event) {
    const val = event.target.value;
    this.categoryFilter.set(val);
  }
  approveApplication(app) {
    this.updateStatus(app.id, "Approved");
    this.showToast(`Application for "${app.company}" approved!`);
  }
  rejectApplication(app) {
    this.updateStatus(app.id, "Rejected");
    this.showToast(`Application for "${app.company}" rejected.`);
  }
  approveSelectedApplication() {
    const app = this.selectedApplication();
    if (!app)
      return;
    this.approveApplication(app);
    this.selectedApplication.set(null);
  }
  rejectSelectedApplication() {
    const app = this.selectedApplication();
    if (!app)
      return;
    this.rejectApplication(app);
    this.selectedApplication.set(null);
  }
  updateStatus(id, status) {
    this.distributorApplications.update((prev) => prev.map((a) => a.id === id ? __spreadProps(__spreadValues({}, a), { status }) : a));
    this.wholesalerApplications.update((prev) => prev.map((a) => a.id === id ? __spreadProps(__spreadValues({}, a), { status }) : a));
  }
  showToast(msg) {
    this.toastMessage.set(msg);
    setTimeout(() => {
      this.toastMessage.set("");
    }, 3500);
  }
  static {
    this.\u0275fac = function DistributorsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _DistributorsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _DistributorsComponent, selectors: [["app-distributors-management"]], decls: 85, vars: 41, consts: [[1, "admin-view-wrap"], [1, "mb-6"], [1, "admin-view-eyebrow"], [1, "text-2xl", "sm:text-3xl", "font-bold", "text-[#1A1513]", "tracking-tight"], [1, "text-xs", "sm:text-sm", "text-[#6E645E]", "mt-1"], [1, "mb-6", "p-4", "rounded-xl", "bg-emerald-50", "border", "border-emerald-200", "text-emerald-800", "text-sm", "font-medium", "flex", "items-center", "justify-between", "animate-in", "fade-in"], [1, "grid", "grid-cols-2", "md:grid-cols-4", "gap-4", "mb-6"], [1, "bg-white", "rounded-2xl", "border", "border-[#EBE5DF]", "p-5", "shadow-xs"], [1, "text-[11px]", "font-bold", "text-[#8C827A]", "uppercase", "tracking-wider", "block", "mb-2"], [1, "text-3xl", "font-extrabold", "text-[#1A1513]"], [1, "text-3xl", "font-extrabold", "text-[#D97706]"], [1, "text-3xl", "font-extrabold", "text-[#059669]"], [1, "text-3xl", "font-extrabold", "text-[#DC2626]"], [1, "flex", "items-center", "gap-2", "mb-6"], ["type", "button", 1, "rounded-full", "px-5", "py-2", "text-sm", "font-semibold", "transition-all", "cursor-pointer", 3, "click"], [1, "flex", "flex-wrap", "items-center", "gap-3", "mb-6"], [1, "relative", "min-w-[260px]", "max-w-sm"], [1, "w-4", "h-4", "text-[#8C827A]", "absolute", "left-3.5", "top-1/2", "-translate-y-1/2"], ["type", "text", "placeholder", "Search applications by company or name...", 1, "w-full", "text-xs", "sm:text-sm", "pl-10", "pr-8", "py-2", "rounded-full", "border", "border-[#D8CFC4]", "bg-white", "text-[#2C2623]", "placeholder:text-[#8C827A]", "focus:outline-none", "focus:border-[#5F0819]", "shadow-2xs", 3, "input", "value"], ["type", "button", 1, "absolute", "right-3", "top-1/2", "-translate-y-1/2", "text-[#8C827A]", "hover:text-[#2C2623]"], [1, "relative"], [1, "appearance-none", "text-xs", "sm:text-sm", "pl-4", "pr-9", "py-2", "rounded-full", "border", "border-[#D8CFC4]", "bg-white", "text-[#2C2623]", "focus:outline-none", "focus:border-[#5F0819]", "shadow-2xs", "cursor-pointer", "font-medium", 3, "change", "value"], ["value", "All"], ["value", "Pending"], ["value", "Approved"], ["value", "Rejected"], [1, "pointer-events-none", "absolute", "right-3", "top-1/2", "-translate-y-1/2", "text-[#6B7280]"], [3, "value"], [1, "admin-card", "overflow-hidden", "bg-white", "border", "border-[#E8E2D9]", "rounded-2xl", "shadow-xs"], [1, "admin-table-wrap", "overflow-x-auto"], [1, "admin-table", "w-full", "text-left"], [1, "border-b", "border-[#F0ECE4]", "text-[11px]", "font-bold", "uppercase", "text-[#8C827A]", "tracking-wider"], [1, "py-3.5", "px-5"], [1, "py-3.5", "px-5", "text-right"], [1, "divide-y", "divide-[#F0ECE4]", "text-sm"], [1, "hover:bg-[#FAF7F2]/60", "transition-colors"], [1, "fixed", "inset-0", "z-50", "bg-black/60", "backdrop-blur-sm", "flex", "items-center", "justify-center", "p-4", "animate-in", "fade-in", "duration-200"], ["type", "button", 1, "text-emerald-600", "hover:text-emerald-900", "font-bold", 3, "click"], ["type", "button", 1, "absolute", "right-3", "top-1/2", "-translate-y-1/2", "text-[#8C827A]", "hover:text-[#2C2623]", 3, "click"], [1, "py-4", "px-5"], [1, "font-semibold", "text-xs", "sm:text-sm", "text-[#1A1513]", "font-mono"], [1, "block", "text-sm", "font-bold", "text-[#1A1513]"], [1, "block", "text-xs", "text-[#8C827A]", "mt-0.5"], [1, "block", "text-xs", "sm:text-sm", "font-medium", "text-[#1A1513]"], [1, "block", "text-xs", "text-[#8C827A]", "mt-0.5", "font-mono"], [1, "text-xs", "text-[#4A4440]", "font-medium"], [1, "text-xs", "text-[#4A4440]"], [1, "text-xs", "font-semibold", "px-3", "py-1", "rounded-full", "border", "inline-block"], [1, "py-4", "px-5", "text-right"], [1, "flex", "items-center", "justify-end", "gap-1.5"], ["type", "button", "title", "View dossier & details", 1, "w-8", "h-8", "rounded-full", "border", "border-[#D8CFC4]", "hover:bg-[#FAF7F2]", "text-[#6E645E]", "hover:text-[#5F0819]", "flex", "items-center", "justify-center", "transition-colors", "shadow-2xs", "cursor-pointer", 3, "click"], ["type", "button", "title", "Approve application", 1, "w-8", "h-8", "rounded-full", "border", "border-emerald-300", "hover:bg-emerald-50", "text-emerald-600", "flex", "items-center", "justify-center", "transition-colors", "shadow-2xs", "cursor-pointer", 3, "click"], ["type", "button", "title", "Reject application", 1, "w-8", "h-8", "rounded-full", "border", "border-red-300", "hover:bg-red-50", "text-red-600", "flex", "items-center", "justify-center", "transition-colors", "shadow-2xs", "cursor-pointer", 3, "click"], ["colSpan", "7", 1, "text-center", "py-12", "text-sm", "text-[#8C827A]"], [1, "bg-[#FAF7F2]", "border", "border-[#5F0819]", "rounded-2xl", "max-w-xl", "w-full", "p-6", "shadow-2xl", "space-y-4", "max-h-[90vh]", "overflow-y-auto"], [1, "flex", "items-start", "justify-between", "border-b", "border-[#E6E1DA]", "pb-3"], [1, "text-[10px]", "font-extrabold", "uppercase", "tracking-widest", "text-[#5F0819]"], [1, "text-xl", "font-bold", "text-[#2C2623]"], [1, "text-xs", "text-[#8C827A]", "mt-0.5"], [1, "font-mono", "text-[#5F0819]"], ["type", "button", 1, "text-[#8C827A]", "hover:text-[#2C2623]", "p-1.5", "cursor-pointer", 3, "click"], [1, "grid", "grid-cols-2", "gap-3", "text-xs"], [1, "p-3.5", "bg-white", "rounded-xl", "border", "border-[#EBE5DF]"], [1, "text-[10px]", "uppercase", "font-bold", "text-[#8C827A]", "block", "mb-1"], [1, "text-[#2C2623]", "block", "text-sm"], [1, "text-[#8C827A]", "block", "font-mono", "mt-0.5"], [1, "text-[#8C827A]", "block", "mt-0.5"], [1, "text-[#2C2623]", "block"], [1, "text-[#5F0819]", "font-bold", "block", "mt-1"], [1, "text-[11px]", "text-[#8C827A]"], [1, "p-3.5", "bg-white", "rounded-xl", "border", "border-[#EBE5DF]", "text-xs"], [1, "flex", "items-center", "justify-between"], [1, "font-mono", "text-[#5F0819]", "font-bold"], [1, "admin-status-badge", "text-xs", "font-semibold", "px-2.5", "py-1", "rounded-full", "bg-[#ECFDF5]", "text-[#059669]", "border", "border-[#A7F3D0]"], [1, "text-[#4A4440]", "leading-relaxed"], [1, "flex", "items-center", "justify-between", "pt-3", "border-t", "border-[#E6E1DA]"], ["type", "button", 1, "text-xs", "border", "border-[#D8CFC4]", "hover:bg-white", "text-[#4A4440]", "px-4", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", "font-medium", 3, "click"], [1, "flex", "items-center", "gap-2"], ["type", "button", 1, "text-xs", "border", "border-red-300", "text-red-600", "hover:bg-red-50", "px-4", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", "font-semibold"], ["type", "button", 1, "text-xs", "bg-[#059669]", "hover:bg-[#047857]", "text-white", "px-5", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", "font-semibold", "shadow-xs"], ["type", "button", 1, "text-xs", "border", "border-red-300", "text-red-600", "hover:bg-red-50", "px-4", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", "font-semibold", 3, "click"], ["type", "button", 1, "text-xs", "bg-[#059669]", "hover:bg-[#047857]", "text-white", "px-5", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", "font-semibold", "shadow-xs", 3, "click"]], template: function DistributorsComponent_Template(rf, ctx) {
      if (rf & 1) {
        i02.\u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "span", 2);
        i02.\u0275\u0275text(3, "COMMERCIAL PARTNERSHIPS");
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275domElementStart(4, "h1", 3);
        i02.\u0275\u0275text(5, " Distributor Applications ");
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275domElementStart(6, "p", 4);
        i02.\u0275\u0275text(7, " Distributor and wholesaler partnership applications across commercial hubs ");
        i02.\u0275\u0275domElementEnd()();
        i02.\u0275\u0275conditionalCreate(8, DistributorsComponent_Conditional_8_Template, 5, 1, "div", 5);
        i02.\u0275\u0275domElementStart(9, "div", 6)(10, "div", 7)(11, "span", 8);
        i02.\u0275\u0275text(12, " TOTAL APPLICATIONS ");
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275domElementStart(13, "span", 9);
        i02.\u0275\u0275text(14);
        i02.\u0275\u0275domElementEnd()();
        i02.\u0275\u0275domElementStart(15, "div", 7)(16, "span", 8);
        i02.\u0275\u0275text(17, " PENDING ");
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275domElementStart(18, "span", 10);
        i02.\u0275\u0275text(19);
        i02.\u0275\u0275domElementEnd()();
        i02.\u0275\u0275domElementStart(20, "div", 7)(21, "span", 8);
        i02.\u0275\u0275text(22, " APPROVED ");
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275domElementStart(23, "span", 11);
        i02.\u0275\u0275text(24);
        i02.\u0275\u0275domElementEnd()();
        i02.\u0275\u0275domElementStart(25, "div", 7)(26, "span", 8);
        i02.\u0275\u0275text(27, " REJECTED ");
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275domElementStart(28, "span", 12);
        i02.\u0275\u0275text(29);
        i02.\u0275\u0275domElementEnd()()();
        i02.\u0275\u0275domElementStart(30, "div", 13)(31, "button", 14);
        i02.\u0275\u0275domListener("click", function DistributorsComponent_Template_button_click_31_listener() {
          return ctx.partnerTab.set("distributors");
        });
        i02.\u0275\u0275text(32);
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275domElementStart(33, "button", 14);
        i02.\u0275\u0275domListener("click", function DistributorsComponent_Template_button_click_33_listener() {
          return ctx.partnerTab.set("wholesalers");
        });
        i02.\u0275\u0275text(34);
        i02.\u0275\u0275domElementEnd()();
        i02.\u0275\u0275domElementStart(35, "div", 15)(36, "div", 16)(37, "span", 17);
        i02.\u0275\u0275text(38, "\u{1F50D}");
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275domElementStart(39, "input", 18);
        i02.\u0275\u0275domListener("input", function DistributorsComponent_Template_input_input_39_listener($event) {
          return ctx.onSearchInput($event);
        });
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275conditionalCreate(40, DistributorsComponent_Conditional_40_Template, 2, 0, "button", 19);
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275domElementStart(41, "div", 20)(42, "select", 21);
        i02.\u0275\u0275domListener("change", function DistributorsComponent_Template_select_change_42_listener($event) {
          return ctx.onStatusFilterChange($event);
        });
        i02.\u0275\u0275domElementStart(43, "option", 22);
        i02.\u0275\u0275text(44, "All statuses");
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275domElementStart(45, "option", 23);
        i02.\u0275\u0275text(46, "Pending");
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275domElementStart(47, "option", 24);
        i02.\u0275\u0275text(48, "Approved");
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275domElementStart(49, "option", 25);
        i02.\u0275\u0275text(50, "Rejected");
        i02.\u0275\u0275domElementEnd()();
        i02.\u0275\u0275domElementStart(51, "span", 26);
        i02.\u0275\u0275text(52, "\u25BC");
        i02.\u0275\u0275domElementEnd()();
        i02.\u0275\u0275domElementStart(53, "div", 20)(54, "select", 21);
        i02.\u0275\u0275domListener("change", function DistributorsComponent_Template_select_change_54_listener($event) {
          return ctx.onCategoryFilterChange($event);
        });
        i02.\u0275\u0275domElementStart(55, "option", 22);
        i02.\u0275\u0275text(56, "All categories");
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275repeaterCreate(57, DistributorsComponent_For_58_Template, 2, 2, "option", 27, i02.\u0275\u0275repeaterTrackByIdentity);
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275domElementStart(59, "span", 26);
        i02.\u0275\u0275text(60, "\u25BC");
        i02.\u0275\u0275domElementEnd()()();
        i02.\u0275\u0275domElementStart(61, "div", 28)(62, "div", 29)(63, "table", 30)(64, "thead")(65, "tr", 31)(66, "th", 32);
        i02.\u0275\u0275text(67, "APPLICATION");
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275domElementStart(68, "th", 32);
        i02.\u0275\u0275text(69, "BUSINESS");
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275domElementStart(70, "th", 32);
        i02.\u0275\u0275text(71, "CONTACT");
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275domElementStart(72, "th", 32);
        i02.\u0275\u0275text(73, "LOCATION");
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275domElementStart(74, "th", 32);
        i02.\u0275\u0275text(75, "DATE");
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275domElementStart(76, "th", 32);
        i02.\u0275\u0275text(77, "STATUS");
        i02.\u0275\u0275domElementEnd();
        i02.\u0275\u0275domElementStart(78, "th", 33);
        i02.\u0275\u0275text(79, "ACTIONS");
        i02.\u0275\u0275domElementEnd()()();
        i02.\u0275\u0275domElementStart(80, "tbody", 34);
        i02.\u0275\u0275repeaterCreate(81, DistributorsComponent_For_82_Template, 33, 26, "tr", 35, _forTrack02);
        i02.\u0275\u0275conditionalCreate(83, DistributorsComponent_Conditional_83_Template, 3, 0, "tr");
        i02.\u0275\u0275domElementEnd()()()();
        i02.\u0275\u0275conditionalCreate(84, DistributorsComponent_Conditional_84_Template, 53, 13, "div", 36);
        i02.\u0275\u0275domElementEnd();
      }
      if (rf & 2) {
        i02.\u0275\u0275advance(8);
        i02.\u0275\u0275conditional(ctx.toastMessage() ? 8 : -1);
        i02.\u0275\u0275advance(6);
        i02.\u0275\u0275textInterpolate1(" ", ctx.currentList().length, " ");
        i02.\u0275\u0275advance(5);
        i02.\u0275\u0275textInterpolate1(" ", ctx.pendingCount(), " ");
        i02.\u0275\u0275advance(5);
        i02.\u0275\u0275textInterpolate1(" ", ctx.approvedCount(), " ");
        i02.\u0275\u0275advance(5);
        i02.\u0275\u0275textInterpolate1(" ", ctx.rejectedCount(), " ");
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275classProp("bg-[#5F0819]", ctx.partnerTab() === "distributors")("text-white", ctx.partnerTab() === "distributors")("shadow-xs", ctx.partnerTab() === "distributors")("bg-white", ctx.partnerTab() !== "distributors")("text-[#4A4440]", ctx.partnerTab() !== "distributors")("border", ctx.partnerTab() !== "distributors")("border-[#E8E2D9]", ctx.partnerTab() !== "distributors");
        i02.\u0275\u0275advance();
        i02.\u0275\u0275textInterpolate1(" Distributors (", ctx.distributorApplications().length, ") ");
        i02.\u0275\u0275advance();
        i02.\u0275\u0275classProp("bg-[#5F0819]", ctx.partnerTab() === "wholesalers")("text-white", ctx.partnerTab() === "wholesalers")("shadow-xs", ctx.partnerTab() === "wholesalers")("bg-white", ctx.partnerTab() !== "wholesalers")("text-[#4A4440]", ctx.partnerTab() !== "wholesalers")("border", ctx.partnerTab() !== "wholesalers")("border-[#E8E2D9]", ctx.partnerTab() !== "wholesalers");
        i02.\u0275\u0275advance();
        i02.\u0275\u0275textInterpolate1(" Wholesalers (", ctx.wholesalerApplications().length, ") ");
        i02.\u0275\u0275advance(5);
        i02.\u0275\u0275domProperty("value", ctx.searchQuery());
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.searchQuery() ? 40 : -1);
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275domProperty("value", ctx.statusFilter());
        i02.\u0275\u0275advance(12);
        i02.\u0275\u0275domProperty("value", ctx.categoryFilter());
        i02.\u0275\u0275advance(3);
        i02.\u0275\u0275repeater(ctx.partnerCategories);
        i02.\u0275\u0275advance(24);
        i02.\u0275\u0275repeater(ctx.filteredApplications());
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275conditional(ctx.filteredApplications().length === 0 ? 83 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.selectedApplication() ? 84 : -1);
      }
    }, dependencies: [CommonModule2, RouterModule2], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(DistributorsComponent, [{
    type: Component2,
    args: [{ selector: "app-distributors-management", standalone: true, imports: [CommonModule2, RouterModule2], template: `<div class="admin-view-wrap">
  <!-- Header -->
  <div class="mb-6">
    <span class="admin-view-eyebrow">COMMERCIAL PARTNERSHIPS</span>
    <h1 class="text-2xl sm:text-3xl font-bold text-[#1A1513] tracking-tight">
      Distributor Applications
    </h1>
    <p class="text-xs sm:text-sm text-[#6E645E] mt-1">
      Distributor and wholesaler partnership applications across commercial hubs
    </p>
  </div>

  @if (toastMessage()) {
    <div class="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center justify-between animate-in fade-in">
      <span>{{ toastMessage() }}</span>
      <button type="button" (click)="toastMessage.set('')" class="text-emerald-600 hover:text-emerald-900 font-bold">\u2715</button>
    </div>
  }

  <!-- 4 Metric Summary Cards -->
  <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
    <div class="bg-white rounded-2xl border border-[#EBE5DF] p-5 shadow-xs">
      <span class="text-[11px] font-bold text-[#8C827A] uppercase tracking-wider block mb-2">
        TOTAL APPLICATIONS
      </span>
      <span class="text-3xl font-extrabold text-[#1A1513]">
        {{ currentList().length }}
      </span>
    </div>
    <div class="bg-white rounded-2xl border border-[#EBE5DF] p-5 shadow-xs">
      <span class="text-[11px] font-bold text-[#8C827A] uppercase tracking-wider block mb-2">
        PENDING
      </span>
      <span class="text-3xl font-extrabold text-[#D97706]">
        {{ pendingCount() }}
      </span>
    </div>
    <div class="bg-white rounded-2xl border border-[#EBE5DF] p-5 shadow-xs">
      <span class="text-[11px] font-bold text-[#8C827A] uppercase tracking-wider block mb-2">
        APPROVED
      </span>
      <span class="text-3xl font-extrabold text-[#059669]">
        {{ approvedCount() }}
      </span>
    </div>
    <div class="bg-white rounded-2xl border border-[#EBE5DF] p-5 shadow-xs">
      <span class="text-[11px] font-bold text-[#8C827A] uppercase tracking-wider block mb-2">
        REJECTED
      </span>
      <span class="text-3xl font-extrabold text-[#DC2626]">
        {{ rejectedCount() }}
      </span>
    </div>
  </div>

  <!-- Dual Tabs: Distributors & Wholesalers -->
  <div class="flex items-center gap-2 mb-6">
    <button
      type="button"
      (click)="partnerTab.set('distributors')"
      class="rounded-full px-5 py-2 text-sm font-semibold transition-all cursor-pointer"
      [class.bg-[#5F0819]]="partnerTab() === 'distributors'"
      [class.text-white]="partnerTab() === 'distributors'"
      [class.shadow-xs]="partnerTab() === 'distributors'"
      [class.bg-white]="partnerTab() !== 'distributors'"
      [class.text-[#4A4440]]="partnerTab() !== 'distributors'"
      [class.border]="partnerTab() !== 'distributors'"
      [class.border-[#E8E2D9]]="partnerTab() !== 'distributors'"
    >
      Distributors ({{ distributorApplications().length }})
    </button>
    <button
      type="button"
      (click)="partnerTab.set('wholesalers')"
      class="rounded-full px-5 py-2 text-sm font-semibold transition-all cursor-pointer"
      [class.bg-[#5F0819]]="partnerTab() === 'wholesalers'"
      [class.text-white]="partnerTab() === 'wholesalers'"
      [class.shadow-xs]="partnerTab() === 'wholesalers'"
      [class.bg-white]="partnerTab() !== 'wholesalers'"
      [class.text-[#4A4440]]="partnerTab() !== 'wholesalers'"
      [class.border]="partnerTab() !== 'wholesalers'"
      [class.border-[#E8E2D9]]="partnerTab() !== 'wholesalers'"
    >
      Wholesalers ({{ wholesalerApplications().length }})
    </button>
  </div>

  <!-- Filter Controls: Search, Status, Category -->
  <div class="flex flex-wrap items-center gap-3 mb-6">
    <div class="relative min-w-[260px] max-w-sm">
      <span class="w-4 h-4 text-[#8C827A] absolute left-3.5 top-1/2 -translate-y-1/2">\u{1F50D}</span>
      <input
        type="text"
        placeholder="Search applications by company or name..."
        [value]="searchQuery()"
        (input)="onSearchInput($event)"
        class="w-full text-xs sm:text-sm pl-10 pr-8 py-2 rounded-full border border-[#D8CFC4] bg-white text-[#2C2623] placeholder:text-[#8C827A] focus:outline-none focus:border-[#5F0819] shadow-2xs"
      />
      @if (searchQuery()) {
        <button
          type="button"
          (click)="searchQuery.set('')"
          class="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C827A] hover:text-[#2C2623]"
        >
          \u2715
        </button>
      }
    </div>

    <div class="relative">
      <select
        [value]="statusFilter()"
        (change)="onStatusFilterChange($event)"
        class="appearance-none text-xs sm:text-sm pl-4 pr-9 py-2 rounded-full border border-[#D8CFC4] bg-white text-[#2C2623] focus:outline-none focus:border-[#5F0819] shadow-2xs cursor-pointer font-medium"
      >
        <option value="All">All statuses</option>
        <option value="Pending">Pending</option>
        <option value="Approved">Approved</option>
        <option value="Rejected">Rejected</option>
      </select>
      <span class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280]">\u25BC</span>
    </div>

    <div class="relative">
      <select
        [value]="categoryFilter()"
        (change)="onCategoryFilterChange($event)"
        class="appearance-none text-xs sm:text-sm pl-4 pr-9 py-2 rounded-full border border-[#D8CFC4] bg-white text-[#2C2623] focus:outline-none focus:border-[#5F0819] shadow-2xs cursor-pointer font-medium"
      >
        <option value="All">All categories</option>
        @for (c of partnerCategories; track c) {
          <option [value]="c">{{ c }}</option>
        }
      </select>
      <span class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280]">\u25BC</span>
    </div>
  </div>

  <!-- Table Card -->
  <div class="admin-card overflow-hidden bg-white border border-[#E8E2D9] rounded-2xl shadow-xs">
    <div class="admin-table-wrap overflow-x-auto">
      <table class="admin-table w-full text-left">
        <thead>
          <tr class="border-b border-[#F0ECE4] text-[11px] font-bold uppercase text-[#8C827A] tracking-wider">
            <th class="py-3.5 px-5">APPLICATION</th>
            <th class="py-3.5 px-5">BUSINESS</th>
            <th class="py-3.5 px-5">CONTACT</th>
            <th class="py-3.5 px-5">LOCATION</th>
            <th class="py-3.5 px-5">DATE</th>
            <th class="py-3.5 px-5">STATUS</th>
            <th class="py-3.5 px-5 text-right">ACTIONS</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[#F0ECE4] text-sm">
          @for (app of filteredApplications(); track app.id) {
            <tr class="hover:bg-[#FAF7F2]/60 transition-colors">
              <td class="py-4 px-5">
                <span class="font-semibold text-xs sm:text-sm text-[#1A1513] font-mono">
                  {{ app.id }}
                </span>
              </td>

              <td class="py-4 px-5">
                <div>
                  <strong class="block text-sm font-bold text-[#1A1513]">
                    {{ app.company }}
                  </strong>
                  <span class="block text-xs text-[#8C827A] mt-0.5">
                    {{ app.category }}
                  </span>
                </div>
              </td>

              <td class="py-4 px-5">
                <div>
                  <span class="block text-xs sm:text-sm font-medium text-[#1A1513]">
                    {{ app.applicant }}
                  </span>
                  <span class="block text-xs text-[#8C827A] mt-0.5 font-mono">
                    {{ app.email }}
                  </span>
                </div>
              </td>

              <td class="py-4 px-5">
                <span class="text-xs text-[#4A4440] font-medium">
                  {{ app.location }}
                </span>
              </td>

              <td class="py-4 px-5">
                <span class="text-xs text-[#4A4440]">
                  {{ app.submittedDate }}
                </span>
              </td>

              <td class="py-4 px-5">
                <span
                  class="text-xs font-semibold px-3 py-1 rounded-full border inline-block"
                  [class.bg-[#ECFDF5]]="app.status === 'Approved'"
                  [class.text-[#059669]]="app.status === 'Approved'"
                  [class.border-[#A7F3D0]]="app.status === 'Approved'"
                  [class.bg-[#FEF2F2]]="app.status === 'Rejected'"
                  [class.text-[#DC2626]]="app.status === 'Rejected'"
                  [class.border-[#FECACA]]="app.status === 'Rejected'"
                  [class.bg-[#FFFBEB]]="app.status === 'Pending'"
                  [class.text-[#D97706]]="app.status === 'Pending'"
                  [class.border-[#FDE68A]]="app.status === 'Pending'"
                >
                  {{ app.status }}
                </span>
              </td>

              <td class="py-4 px-5 text-right">
                <div class="flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    (click)="selectedApplication.set(app)"
                    class="w-8 h-8 rounded-full border border-[#D8CFC4] hover:bg-[#FAF7F2] text-[#6E645E] hover:text-[#5F0819] flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
                    title="View dossier & details"
                  >
                    \u{1F441}
                  </button>
                  <button
                    type="button"
                    (click)="approveApplication(app)"
                    class="w-8 h-8 rounded-full border border-emerald-300 hover:bg-emerald-50 text-emerald-600 flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
                    title="Approve application"
                  >
                    \u2713
                  </button>
                  <button
                    type="button"
                    (click)="rejectApplication(app)"
                    class="w-8 h-8 rounded-full border border-red-300 hover:bg-red-50 text-red-600 flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
                    title="Reject application"
                  >
                    \u2715
                  </button>
                </div>
              </td>
            </tr>
          }
          @if (filteredApplications().length === 0) {
            <tr>
              <td colSpan="7" class="text-center py-12 text-sm text-[#8C827A]">
                No applications found matching your criteria.
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  </div>

  <!-- Distributor Application Detail Dossier Modal -->
  @if (selectedApplication()) {
    <div class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div class="bg-[#FAF7F2] border border-[#5F0819] rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div class="flex items-start justify-between border-b border-[#E6E1DA] pb-3">
          <div>
            <span class="text-[10px] font-extrabold uppercase tracking-widest text-[#5F0819]">
              Distributor Application Dossier
            </span>
            <h3 class="text-xl font-bold text-[#2C2623]">{{ selectedApplication()?.company }}</h3>
            <p class="text-xs text-[#8C827A] mt-0.5">
              Reference: <strong class="font-mono text-[#5F0819]">{{ selectedApplication()?.id }}</strong> \xB7 Submitted: {{ selectedApplication()?.submittedDate }}
            </p>
          </div>
          <button
            type="button"
            (click)="selectedApplication.set(null)"
            class="text-[#8C827A] hover:text-[#2C2623] p-1.5 cursor-pointer"
          >
            \u2715
          </button>
        </div>

        <div class="grid grid-cols-2 gap-3 text-xs">
          <div class="p-3.5 bg-white rounded-xl border border-[#EBE5DF]">
            <span class="text-[10px] uppercase font-bold text-[#8C827A] block mb-1">
              Applicant Contact
            </span>
            <strong class="text-[#2C2623] block text-sm">{{ selectedApplication()?.applicant }}</strong>
            <span class="text-[#8C827A] block font-mono mt-0.5">{{ selectedApplication()?.email }}</span>
            <span class="text-[#8C827A] block mt-0.5">{{ selectedApplication()?.phone }}</span>
          </div>
          <div class="p-3.5 bg-white rounded-xl border border-[#EBE5DF]">
            <span class="text-[10px] uppercase font-bold text-[#8C827A] block mb-1">
              Commercial Territory
            </span>
            <strong class="text-[#2C2623] block">{{ selectedApplication()?.territory }}</strong>
            <span class="text-[#5F0819] font-bold block mt-1">
              {{ selectedApplication()?.monthlyVolume }} / mo
            </span>
            <span class="text-[11px] text-[#8C827A]">{{ selectedApplication()?.category }}</span>
          </div>
        </div>

        <div class="p-3.5 bg-white rounded-xl border border-[#EBE5DF] text-xs">
          <span class="text-[10px] uppercase font-bold text-[#8C827A] block mb-1">
            Corporate Registration & Regulatory Dossier
          </span>
          <div class="flex items-center justify-between">
            <code class="font-mono text-[#5F0819] font-bold">{{ selectedApplication()?.cac }}</code>
            <span class="admin-status-badge text-xs font-semibold px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
              NAFDAC & CAC Verified
            </span>
          </div>
        </div>

        <div class="p-3.5 bg-white rounded-xl border border-[#EBE5DF] text-xs">
          <span class="text-[10px] uppercase font-bold text-[#8C827A] block mb-1">
            Application Notes & Commercial Expansion Strategy
          </span>
          <p class="text-[#4A4440] leading-relaxed">{{ selectedApplication()?.notes }}</p>
        </div>

        <div class="flex items-center justify-between pt-3 border-t border-[#E6E1DA]">
          <button
            type="button"
            (click)="selectedApplication.set(null)"
            class="text-xs border border-[#D8CFC4] hover:bg-white text-[#4A4440] px-4 py-2 rounded-xl transition-colors cursor-pointer font-medium"
          >
            Close Dossier
          </button>
          <div class="flex items-center gap-2">
            @if (selectedApplication()?.status !== 'Rejected') {
              <button
                type="button"
                (click)="rejectSelectedApplication()"
                class="text-xs border border-red-300 text-red-600 hover:bg-red-50 px-4 py-2 rounded-xl transition-colors cursor-pointer font-semibold"
              >
                \u2715 Reject Partner
              </button>
            }
            @if (selectedApplication()?.status !== 'Approved') {
              <button
                type="button"
                (click)="approveSelectedApplication()"
                class="text-xs bg-[#059669] hover:bg-[#047857] text-white px-5 py-2 rounded-xl transition-colors cursor-pointer font-semibold shadow-xs"
              >
                \u2713 Approve Partner
              </button>
            }
          </div>
        </div>
      </div>
    </div>
  }
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(DistributorsComponent, { className: "DistributorsComponent", filePath: "projects/admin-crm/src/app/distributors/distributors.component.ts", lineNumber: 228 });
})();

// projects/admin-crm/src/app/quote-requests/quote-requests.component.ts
import { Component as Component3, computed as computed3, signal as signal3 } from "@angular/core";
import { CommonModule as CommonModule3 } from "@angular/common";
import { RouterModule as RouterModule3 } from "@angular/router";
import * as i03 from "@angular/core";
var _forTrack03 = ($index, $item) => $item.id;
function QuoteRequestsComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i03.\u0275\u0275getCurrentView();
    i03.\u0275\u0275domElementStart(0, "div", 5)(1, "span");
    i03.\u0275\u0275text(2);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(3, "button", 35);
    i03.\u0275\u0275domListener("click", function QuoteRequestsComponent_Conditional_8_Template_button_click_3_listener() {
      i03.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r1.toastMessage.set(""));
    });
    i03.\u0275\u0275text(4, "\u2715");
    i03.\u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = i03.\u0275\u0275nextContext();
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(ctx_r1.toastMessage());
  }
}
function QuoteRequestsComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = i03.\u0275\u0275getCurrentView();
    i03.\u0275\u0275domElementStart(0, "button", 36);
    i03.\u0275\u0275domListener("click", function QuoteRequestsComponent_Conditional_35_Template_button_click_0_listener() {
      i03.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r1.searchQuery.set(""));
    });
    i03.\u0275\u0275text(1, " \u2715 ");
    i03.\u0275\u0275domElementEnd();
  }
}
function QuoteRequestsComponent_For_71_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = i03.\u0275\u0275getCurrentView();
    i03.\u0275\u0275domElementStart(0, "tr", 33)(1, "td", 37)(2, "span", 38);
    i03.\u0275\u0275text(3);
    i03.\u0275\u0275domElementEnd()();
    i03.\u0275\u0275domElementStart(4, "td", 37)(5, "div", 39);
    i03.\u0275\u0275text(6);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(7, "div", 40);
    i03.\u0275\u0275text(8);
    i03.\u0275\u0275domElementEnd()();
    i03.\u0275\u0275domElementStart(9, "td", 37)(10, "div", 41);
    i03.\u0275\u0275text(11);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(12, "div", 42);
    i03.\u0275\u0275text(13);
    i03.\u0275\u0275domElementEnd()();
    i03.\u0275\u0275domElementStart(14, "td", 37)(15, "span", 43);
    i03.\u0275\u0275text(16);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(17, "span", 44);
    i03.\u0275\u0275text(18, "units");
    i03.\u0275\u0275domElementEnd()();
    i03.\u0275\u0275domElementStart(19, "td", 45);
    i03.\u0275\u0275text(20);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(21, "td", 37)(22, "span", 46);
    i03.\u0275\u0275text(23);
    i03.\u0275\u0275domElementEnd()();
    i03.\u0275\u0275domElementStart(24, "td", 47)(25, "button", 48);
    i03.\u0275\u0275domListener("click", function QuoteRequestsComponent_For_71_Template_button_click_25_listener() {
      const qr_r5 = i03.\u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r1.selectedQuote.set(qr_r5));
    });
    i03.\u0275\u0275text(26, " Review Quote ");
    i03.\u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const qr_r5 = ctx.$implicit;
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275textInterpolate(qr_r5.id);
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275textInterpolate(qr_r5.customer);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(qr_r5.email);
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275textInterpolate(qr_r5.product);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(qr_r5.sku);
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275textInterpolate(qr_r5.qty);
    i03.\u0275\u0275advance(4);
    i03.\u0275\u0275textInterpolate1(" ", qr_r5.date, " ");
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275classProp("bg-[#FFFBEB]", qr_r5.status === "Pending")("text-[#D97706]", qr_r5.status === "Pending")("border-[#FDE68A]", qr_r5.status === "Pending")("bg-[#FEF3C7]", qr_r5.status === "Under Review")("text-[#B45309]", qr_r5.status === "Under Review")("border-[#FCD34D]", qr_r5.status === "Under Review")("bg-[#ECFDF5]", qr_r5.status === "Quoted")("text-[#059669]", qr_r5.status === "Quoted")("border-[#A7F3D0]", qr_r5.status === "Quoted")("bg-[#F3F4F6]", qr_r5.status === "Closed")("text-[#4B5563]", qr_r5.status === "Closed")("border-[#E5E7EB]", qr_r5.status === "Closed");
    i03.\u0275\u0275advance();
    i03.\u0275\u0275textInterpolate1(" ", qr_r5.status, " ");
  }
}
function QuoteRequestsComponent_Conditional_72_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275domElementStart(0, "tr")(1, "td", 49);
    i03.\u0275\u0275text(2, " No quote requests matching your search or status filter. ");
    i03.\u0275\u0275domElementEnd()();
  }
}
function QuoteRequestsComponent_Conditional_73_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275domElementStart(0, "div", 54);
    i03.\u0275\u0275text(1);
    i03.\u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i03.\u0275\u0275nextContext(2);
    i03.\u0275\u0275advance();
    i03.\u0275\u0275textInterpolate(ctx_r1.selectedQuote()?.phone);
  }
}
function QuoteRequestsComponent_Conditional_73_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275domElementStart(0, "p", 71);
    i03.\u0275\u0275text(1);
    i03.\u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = i03.\u0275\u0275nextContext(2);
    i03.\u0275\u0275advance();
    i03.\u0275\u0275textInterpolate1(" ", ctx_r1.selectedQuote()?.notes, " ");
  }
}
function QuoteRequestsComponent_Conditional_73_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = i03.\u0275\u0275getCurrentView();
    i03.\u0275\u0275domElementStart(0, "button", 78);
    i03.\u0275\u0275domListener("click", function QuoteRequestsComponent_Conditional_73_Conditional_48_Template_button_click_0_listener() {
      i03.\u0275\u0275restoreView(_r7);
      const ctx_r1 = i03.\u0275\u0275nextContext(2);
      return i03.\u0275\u0275resetView(ctx_r1.markQuoteStatus("Under Review"));
    });
    i03.\u0275\u0275text(1, " Mark Under Review ");
    i03.\u0275\u0275domElementEnd();
  }
}
function QuoteRequestsComponent_Conditional_73_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = i03.\u0275\u0275getCurrentView();
    i03.\u0275\u0275domElementStart(0, "button", 79);
    i03.\u0275\u0275domListener("click", function QuoteRequestsComponent_Conditional_73_Conditional_49_Template_button_click_0_listener() {
      i03.\u0275\u0275restoreView(_r8);
      const ctx_r1 = i03.\u0275\u0275nextContext(2);
      return i03.\u0275\u0275resetView(ctx_r1.markQuoteStatus("Quoted"));
    });
    i03.\u0275\u0275text(1, " \u2713 Issue / Dispatch Quote ");
    i03.\u0275\u0275domElementEnd();
  }
}
function QuoteRequestsComponent_Conditional_73_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = i03.\u0275\u0275getCurrentView();
    i03.\u0275\u0275domElementStart(0, "button", 80);
    i03.\u0275\u0275domListener("click", function QuoteRequestsComponent_Conditional_73_Conditional_50_Template_button_click_0_listener() {
      i03.\u0275\u0275restoreView(_r9);
      const ctx_r1 = i03.\u0275\u0275nextContext(2);
      return i03.\u0275\u0275resetView(ctx_r1.markQuoteStatus("Closed"));
    });
    i03.\u0275\u0275text(1, " Close Quote ");
    i03.\u0275\u0275domElementEnd();
  }
}
function QuoteRequestsComponent_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = i03.\u0275\u0275getCurrentView();
    i03.\u0275\u0275domElementStart(0, "div", 34)(1, "div", 50)(2, "div", 51)(3, "div")(4, "span", 52);
    i03.\u0275\u0275text(5, " Quote Request Dossier ");
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(6, "h3", 53);
    i03.\u0275\u0275text(7);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(8, "p", 54);
    i03.\u0275\u0275text(9);
    i03.\u0275\u0275domElementEnd()();
    i03.\u0275\u0275domElementStart(10, "button", 55);
    i03.\u0275\u0275domListener("click", function QuoteRequestsComponent_Conditional_73_Template_button_click_10_listener() {
      i03.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r1.selectedQuote.set(null));
    });
    i03.\u0275\u0275text(11, " \u2715 ");
    i03.\u0275\u0275domElementEnd()();
    i03.\u0275\u0275domElementStart(12, "div", 56)(13, "div", 57)(14, "span", 58);
    i03.\u0275\u0275text(15, " Customer Information ");
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(16, "div", 59);
    i03.\u0275\u0275text(17);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(18, "div", 60);
    i03.\u0275\u0275text(19);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275conditionalCreate(20, QuoteRequestsComponent_Conditional_73_Conditional_20_Template, 2, 1, "div", 54);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(21, "div", 57)(22, "span", 58);
    i03.\u0275\u0275text(23, " Requested Product & Volume ");
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(24, "div", 61)(25, "div")(26, "div", 62);
    i03.\u0275\u0275text(27);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(28, "div", 63);
    i03.\u0275\u0275text(29);
    i03.\u0275\u0275domElementEnd()();
    i03.\u0275\u0275domElementStart(30, "div", 64)(31, "span", 65);
    i03.\u0275\u0275text(32);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(33, "span", 66);
    i03.\u0275\u0275text(34, "units");
    i03.\u0275\u0275domElementEnd()()()();
    i03.\u0275\u0275domElementStart(35, "div", 57)(36, "div", 67)(37, "span", 68);
    i03.\u0275\u0275text(38, " Status & Wholesale Valuation ");
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(39, "span", 69);
    i03.\u0275\u0275text(40);
    i03.\u0275\u0275domElementEnd()();
    i03.\u0275\u0275domElementStart(41, "div", 70);
    i03.\u0275\u0275text(42);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275conditionalCreate(43, QuoteRequestsComponent_Conditional_73_Conditional_43_Template, 2, 1, "p", 71);
    i03.\u0275\u0275domElementEnd()();
    i03.\u0275\u0275domElementStart(44, "div", 72)(45, "button", 73);
    i03.\u0275\u0275domListener("click", function QuoteRequestsComponent_Conditional_73_Template_button_click_45_listener() {
      i03.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r1.selectedQuote.set(null));
    });
    i03.\u0275\u0275text(46, " Close ");
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(47, "div", 74);
    i03.\u0275\u0275conditionalCreate(48, QuoteRequestsComponent_Conditional_73_Conditional_48_Template, 2, 0, "button", 75);
    i03.\u0275\u0275conditionalCreate(49, QuoteRequestsComponent_Conditional_73_Conditional_49_Template, 2, 0, "button", 76);
    i03.\u0275\u0275conditionalCreate(50, QuoteRequestsComponent_Conditional_73_Conditional_50_Template, 2, 0, "button", 77);
    i03.\u0275\u0275domElementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = i03.\u0275\u0275nextContext();
    i03.\u0275\u0275advance(7);
    i03.\u0275\u0275textInterpolate(ctx_r1.selectedQuote()?.id);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate1(" Submitted: ", ctx_r1.selectedQuote()?.date, " ");
    i03.\u0275\u0275advance(8);
    i03.\u0275\u0275textInterpolate(ctx_r1.selectedQuote()?.customer);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(ctx_r1.selectedQuote()?.email);
    i03.\u0275\u0275advance();
    i03.\u0275\u0275conditional(ctx_r1.selectedQuote()?.phone ? 20 : -1);
    i03.\u0275\u0275advance(7);
    i03.\u0275\u0275textInterpolate(ctx_r1.selectedQuote()?.product);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(ctx_r1.selectedQuote()?.sku);
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275textInterpolate(ctx_r1.selectedQuote()?.qty);
    i03.\u0275\u0275advance(8);
    i03.\u0275\u0275textInterpolate1(" ", ctx_r1.selectedQuote()?.status, " ");
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(ctx_r1.selectedQuote()?.estimatedValue || "\u20A62,500,000 (Calculated Estimate)");
    i03.\u0275\u0275advance();
    i03.\u0275\u0275conditional(ctx_r1.selectedQuote()?.notes ? 43 : -1);
    i03.\u0275\u0275advance(5);
    i03.\u0275\u0275conditional(ctx_r1.selectedQuote()?.status !== "Under Review" && ctx_r1.selectedQuote()?.status !== "Closed" ? 48 : -1);
    i03.\u0275\u0275advance();
    i03.\u0275\u0275conditional(ctx_r1.selectedQuote()?.status !== "Quoted" ? 49 : -1);
    i03.\u0275\u0275advance();
    i03.\u0275\u0275conditional(ctx_r1.selectedQuote()?.status !== "Closed" ? 50 : -1);
  }
}
var DEFAULT_QUOTE_REQUESTS = [
  {
    id: "QT-2026-2000",
    customer: "David Okonkwo",
    company: "Apex Retailers Ltd",
    email: "david.okonkwo@mail.com",
    phone: "+234 809 123 4567",
    product: "XYRAA Ultra Thin Latex Condoms",
    sku: "XY-UT-12",
    qty: 50,
    date: "29 Sept 2026",
    status: "Pending",
    estimatedValue: "\u20A62,500,000",
    notes: "Commercial wholesale request for multi-outlet retail pharmacy chain."
  },
  {
    id: "QT-2026-2001",
    customer: "Sarah Adeyemi",
    company: "Wellness Oasis Spa & Lounge",
    email: "sarah.adeyemi@mail.com",
    phone: "+234 803 890 1234",
    product: "XYRAA Silk Touch Water-Based Lubricant",
    sku: "XY-LB-100",
    qty: 100,
    date: "26 Sept 2026",
    status: "Under Review",
    estimatedValue: "\u20A63,800,000",
    notes: "Hospitality amenity & boutique spa gift bundle inquiry."
  },
  {
    id: "QT-2026-2002",
    customer: "Emeka Nwosu",
    company: "Capital Care Pharmacies",
    email: "emeka.nwosu@mail.com",
    phone: "+234 701 456 7890",
    product: "XYRAA Ribbed & Dotted Stimulating Condoms",
    sku: "XY-RD-12",
    qty: 150,
    date: "23 Sept 2026",
    status: "Quoted",
    estimatedValue: "\u20A65,250,000",
    notes: "Distributor order for airport luxury gadget & wellness stores in Lagos & Abuja."
  },
  {
    id: "QT-2026-2003",
    customer: "Fatima Bello",
    company: "Northern Health Logistics",
    email: "fatima.bello@mail.com",
    phone: "+234 802 123 9988",
    product: "XYRAA Natural Intimate Foam Cleanser",
    sku: "XY-CL-150",
    qty: 200,
    date: "20 Sept 2026",
    status: "Closed",
    estimatedValue: "\u20A61,800,000",
    notes: "Fulfilled and signed off by procurement director."
  }
];
var STORAGE_KEY = "xyraa_quote_requests";
var QuoteRequestsComponent = class _QuoteRequestsComponent {
  constructor() {
    this.quoteRequests = signal3(
      DEFAULT_QUOTE_REQUESTS,
      ...ngDevMode ? [{ debugName: "quoteRequests" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.searchQuery = signal3(
      "",
      ...ngDevMode ? [{ debugName: "searchQuery" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.statusFilter = signal3(
      "All",
      ...ngDevMode ? [{ debugName: "statusFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedQuote = signal3(
      null,
      ...ngDevMode ? [{ debugName: "selectedQuote" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.toastMessage = signal3(
      "",
      ...ngDevMode ? [{ debugName: "toastMessage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.pendingCount = computed3(
      () => this.quoteRequests().filter((q) => q.status === "Pending").length,
      ...ngDevMode ? [{ debugName: "pendingCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.quotedCount = computed3(
      () => this.quoteRequests().filter((q) => q.status === "Quoted").length,
      ...ngDevMode ? [{ debugName: "quotedCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.closedCount = computed3(
      () => this.quoteRequests().filter((q) => q.status === "Closed").length,
      ...ngDevMode ? [{ debugName: "closedCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredQuotes = computed3(
      () => {
        const list = this.quoteRequests();
        const q = this.searchQuery().toLowerCase().trim();
        const st = this.statusFilter();
        return list.filter((qr) => {
          const matchesStatus = st === "All" || qr.status === st;
          const matchesSearch = !q || qr.id.toLowerCase().includes(q) || qr.customer.toLowerCase().includes(q) || qr.email.toLowerCase().includes(q) || qr.product.toLowerCase().includes(q) || qr.sku.toLowerCase().includes(q);
          return matchesStatus && matchesSearch;
        });
      },
      ...ngDevMode ? [{ debugName: "filteredQuotes" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    this.loadFromStorage();
  }
  onSearchInput(event) {
    const val = event.target.value;
    this.searchQuery.set(val);
  }
  onStatusFilterChange(event) {
    const val = event.target.value;
    this.statusFilter.set(val);
  }
  markQuoteStatus(status) {
    const current = this.selectedQuote();
    if (!current)
      return;
    this.quoteRequests.update((prev) => prev.map((q) => q.id === current.id ? __spreadProps(__spreadValues({}, q), { status }) : q));
    this.persistToStorage();
    this.showToast(`Quote ${current.id} marked as ${status}.`);
    this.selectedQuote.set(null);
  }
  loadFromStorage() {
    if (typeof window === "undefined")
      return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.quoteRequests.set(parsed);
          return;
        }
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_QUOTE_REQUESTS));
    } catch (e) {
    }
  }
  persistToStorage() {
    if (typeof window === "undefined")
      return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.quoteRequests()));
      window.dispatchEvent(new CustomEvent("xyraa_quotes_updated", { detail: this.quoteRequests() }));
    } catch (e) {
    }
  }
  showToast(msg) {
    this.toastMessage.set(msg);
    setTimeout(() => {
      this.toastMessage.set("");
    }, 3500);
  }
  static {
    this.\u0275fac = function QuoteRequestsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _QuoteRequestsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _QuoteRequestsComponent, selectors: [["app-quote-requests"]], decls: 74, vars: 10, consts: [[1, "admin-view-wrap"], [1, "mb-6"], [1, "admin-view-eyebrow"], [1, "text-2xl", "sm:text-3xl", "font-bold", "text-[#111827]", "tracking-tight"], [1, "text-sm", "text-[#6B7280]", "mt-1"], [1, "mb-6", "p-4", "rounded-xl", "bg-emerald-50", "border", "border-emerald-200", "text-emerald-800", "text-sm", "font-medium", "flex", "items-center", "justify-between", "animate-in", "fade-in"], [1, "grid", "grid-cols-2", "md:grid-cols-4", "gap-4", "mb-6"], [1, "bg-white", "rounded-2xl", "border", "border-[#E5E7EB]", "p-5", "shadow-xs"], [1, "text-[11px]", "font-bold", "text-[#6B7280]", "uppercase", "tracking-wider", "block", "mb-2"], [1, "text-3xl", "font-extrabold", "text-[#111827]"], [1, "text-3xl", "font-extrabold", "text-[#D97706]"], [1, "text-3xl", "font-extrabold", "text-[#059669]"], [1, "text-3xl", "font-extrabold", "text-[#4B5563]"], [1, "flex", "flex-wrap", "items-center", "gap-3", "mb-6"], [1, "relative", "min-w-[260px]", "max-w-sm"], [1, "w-4", "h-4", "text-[#9CA3AF]", "absolute", "left-3.5", "top-1/2", "-translate-y-1/2"], ["type", "text", "placeholder", "Search quote requests by ID, name, email, or SKU...", 1, "w-full", "text-xs", "sm:text-sm", "pl-10", "pr-8", "py-2", "rounded-full", "border", "border-[#E5E7EB]", "bg-white", "text-[#111827]", "placeholder:text-[#9CA3AF]", "focus:outline-none", "focus:border-[#5F0819]", "shadow-2xs", 3, "input", "value"], ["type", "button", 1, "absolute", "right-3", "top-1/2", "-translate-y-1/2", "text-[#9CA3AF]", "hover:text-[#111827]"], [1, "relative"], [1, "appearance-none", "text-xs", "sm:text-sm", "pl-4", "pr-9", "py-2", "rounded-full", "border", "border-[#E5E7EB]", "bg-white", "text-[#111827]", "focus:outline-none", "focus:border-[#5F0819]", "shadow-2xs", "cursor-pointer", "font-medium", 3, "change", "value"], ["value", "All"], ["value", "Pending"], ["value", "Under Review"], ["value", "Quoted"], ["value", "Closed"], [1, "pointer-events-none", "absolute", "right-3", "top-1/2", "-translate-y-1/2", "text-[#6B7280]"], [1, "admin-card", "overflow-hidden", "bg-white", "border", "border-[#E5E7EB]", "rounded-2xl", "shadow-xs"], [1, "admin-table-wrap", "overflow-x-auto"], [1, "admin-table", "w-full", "text-left"], [1, "border-b", "border-[#E5E7EB]", "bg-[#FAF8F5]/60", "text-[11px]", "font-bold", "text-[#6B7280]", "uppercase", "tracking-wider"], [1, "py-3.5", "px-6"], [1, "py-3.5", "px-6", "text-right"], [1, "divide-y", "divide-[#E5E7EB]", "text-sm"], [1, "hover:bg-[#FAF8F5]/60", "transition-colors"], [1, "fixed", "inset-0", "z-50", "bg-black/60", "backdrop-blur-sm", "flex", "items-center", "justify-center", "p-4", "animate-in", "fade-in", "duration-200"], ["type", "button", 1, "text-emerald-600", "hover:text-emerald-900", "font-bold", 3, "click"], ["type", "button", 1, "absolute", "right-3", "top-1/2", "-translate-y-1/2", "text-[#9CA3AF]", "hover:text-[#111827]", 3, "click"], [1, "px-6", "py-4", "whitespace-nowrap"], [1, "font-bold", "text-sm", "text-[#111827]", "font-mono"], [1, "font-bold", "text-sm", "text-[#111827]"], [1, "text-xs", "text-[#9CA3AF]", "mt-0.5", "font-mono"], [1, "font-semibold", "text-sm", "text-[#111827]"], [1, "text-xs", "text-[#9CA3AF]", "mt-0.5", "uppercase", "tracking-wider", "font-mono"], [1, "font-extrabold", "text-sm", "text-[#5F0819]"], [1, "text-xs", "text-[#6B7280]", "ml-1"], [1, "px-6", "py-4", "whitespace-nowrap", "text-xs", "text-[#4B5563]"], [1, "inline-flex", "items-center", "px-2.5", "py-1", "rounded-full", "text-xs", "font-semibold", "border"], [1, "px-6", "py-4", "whitespace-nowrap", "text-right"], ["type", "button", 1, "border", "border-[#E5E7EB]", "bg-white", "hover:bg-[#FAF8F5]", "hover:border-[#5F0819]", "hover:text-[#5F0819]", "text-xs", "font-semibold", "px-3.5", "py-1.5", "rounded-full", "shadow-2xs", "transition-colors", "cursor-pointer", 3, "click"], ["colSpan", "7", 1, "py-12", "text-center", "text-[#9CA3AF]"], [1, "bg-[#FAF7F2]", "border", "border-[#5F0819]", "rounded-2xl", "max-w-lg", "w-full", "p-6", "shadow-2xl", "space-y-4", "max-h-[90vh]", "overflow-y-auto"], [1, "flex", "items-start", "justify-between", "border-b", "border-[#E6E1DA]", "pb-3"], [1, "text-[10px]", "font-extrabold", "uppercase", "tracking-widest", "text-[#5F0819]"], [1, "text-xl", "font-bold", "text-[#1F1815]", "font-mono"], [1, "text-xs", "text-[#8C827A]", "mt-0.5"], ["type", "button", 1, "text-[#8C827A]", "hover:text-[#1F1815]", "p-1.5", "rounded-full", "hover:bg-black/5", "cursor-pointer", 3, "click"], [1, "space-y-3"], [1, "bg-white", "p-4", "rounded-xl", "border", "border-[#EBE5DF]"], [1, "text-[10px]", "font-bold", "text-[#8C827A]", "uppercase", "tracking-wider", "block", "mb-1"], [1, "text-sm", "font-bold", "text-[#1F1815]"], [1, "text-xs", "text-[#6E645E]", "mt-0.5", "font-mono"], [1, "flex", "items-center", "justify-between"], [1, "text-sm", "font-semibold", "text-[#1F1815]"], [1, "text-xs", "font-mono", "text-[#8C827A]", "mt-0.5"], [1, "text-right"], [1, "text-xl", "font-extrabold", "text-[#5F0819]"], [1, "text-xs", "text-[#8C827A]", "block"], [1, "flex", "items-center", "justify-between", "mb-1"], [1, "text-[10px]", "font-bold", "text-[#8C827A]", "uppercase", "tracking-wider"], [1, "text-xs", "font-semibold", "px-2.5", "py-0.5", "rounded-full", "border", "bg-[#FAF7F2]", "text-[#5F0819]"], [1, "text-base", "font-bold", "text-[#5F0819]"], [1, "text-xs", "text-[#6E645E]", "mt-2", "bg-[#FAF7F2]", "p-2.5", "rounded-lg", "border", "border-[#E8E2D9]"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "pt-3", "border-t", "border-[#E6E1DA]"], ["type", "button", 1, "text-xs", "border", "border-[#D8CFC4]", "hover:bg-white", "text-[#4A4440]", "px-4", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", "font-medium", 3, "click"], [1, "flex", "items-center", "gap-2"], ["type", "button", 1, "text-xs", "border", "border-[#D8CFC4]", "hover:bg-[#FAF7F2]", "text-[#4A4440]", "px-3.5", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", "font-semibold"], ["type", "button", 1, "text-xs", "bg-[#059669]", "text-white", "hover:bg-[#047857]", "px-4", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", "font-semibold", "shadow-xs"], ["type", "button", 1, "text-xs", "border", "border-red-200", "text-red-700", "hover:bg-red-50", "px-3.5", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", "font-semibold"], ["type", "button", 1, "text-xs", "border", "border-[#D8CFC4]", "hover:bg-[#FAF7F2]", "text-[#4A4440]", "px-3.5", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", "font-semibold", 3, "click"], ["type", "button", 1, "text-xs", "bg-[#059669]", "text-white", "hover:bg-[#047857]", "px-4", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", "font-semibold", "shadow-xs", 3, "click"], ["type", "button", 1, "text-xs", "border", "border-red-200", "text-red-700", "hover:bg-red-50", "px-3.5", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", "font-semibold", 3, "click"]], template: function QuoteRequestsComponent_Template(rf, ctx) {
      if (rf & 1) {
        i03.\u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "span", 2);
        i03.\u0275\u0275text(3, "COMMERCIAL SALES");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(4, "h1", 3);
        i03.\u0275\u0275text(5, "Quote Requests");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(6, "p", 4);
        i03.\u0275\u0275text(7, " Wholesale pricing and corporate supply requests submitted via the quote request portal ");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275conditionalCreate(8, QuoteRequestsComponent_Conditional_8_Template, 5, 1, "div", 5);
        i03.\u0275\u0275domElementStart(9, "div", 6)(10, "div", 7)(11, "span", 8);
        i03.\u0275\u0275text(12, " TOTAL REQUESTS ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(13, "span", 9);
        i03.\u0275\u0275text(14);
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(15, "div", 7)(16, "span", 8);
        i03.\u0275\u0275text(17, " PENDING ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(18, "span", 10);
        i03.\u0275\u0275text(19);
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(20, "div", 7)(21, "span", 8);
        i03.\u0275\u0275text(22, " QUOTED ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(23, "span", 11);
        i03.\u0275\u0275text(24);
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(25, "div", 7)(26, "span", 8);
        i03.\u0275\u0275text(27, " CLOSED ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(28, "span", 12);
        i03.\u0275\u0275text(29);
        i03.\u0275\u0275domElementEnd()()();
        i03.\u0275\u0275domElementStart(30, "div", 13)(31, "div", 14)(32, "span", 15);
        i03.\u0275\u0275text(33, "\u{1F50D}");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(34, "input", 16);
        i03.\u0275\u0275domListener("input", function QuoteRequestsComponent_Template_input_input_34_listener($event) {
          return ctx.onSearchInput($event);
        });
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275conditionalCreate(35, QuoteRequestsComponent_Conditional_35_Template, 2, 0, "button", 17);
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(36, "div", 18)(37, "select", 19);
        i03.\u0275\u0275domListener("change", function QuoteRequestsComponent_Template_select_change_37_listener($event) {
          return ctx.onStatusFilterChange($event);
        });
        i03.\u0275\u0275domElementStart(38, "option", 20);
        i03.\u0275\u0275text(39, "All statuses");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(40, "option", 21);
        i03.\u0275\u0275text(41, "Pending");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(42, "option", 22);
        i03.\u0275\u0275text(43, "Under Review");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(44, "option", 23);
        i03.\u0275\u0275text(45, "Quoted");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(46, "option", 24);
        i03.\u0275\u0275text(47, "Closed");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(48, "span", 25);
        i03.\u0275\u0275text(49, "\u25BC");
        i03.\u0275\u0275domElementEnd()()();
        i03.\u0275\u0275domElementStart(50, "div", 26)(51, "div", 27)(52, "table", 28)(53, "thead")(54, "tr", 29)(55, "th", 30);
        i03.\u0275\u0275text(56, "REQUEST");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(57, "th", 30);
        i03.\u0275\u0275text(58, "CUSTOMER");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(59, "th", 30);
        i03.\u0275\u0275text(60, "PRODUCT");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(61, "th", 30);
        i03.\u0275\u0275text(62, "QTY");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(63, "th", 30);
        i03.\u0275\u0275text(64, "DATE");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(65, "th", 30);
        i03.\u0275\u0275text(66, "STATUS");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(67, "th", 31);
        i03.\u0275\u0275text(68, "ACTIONS");
        i03.\u0275\u0275domElementEnd()()();
        i03.\u0275\u0275domElementStart(69, "tbody", 32);
        i03.\u0275\u0275repeaterCreate(70, QuoteRequestsComponent_For_71_Template, 27, 32, "tr", 33, _forTrack03);
        i03.\u0275\u0275conditionalCreate(72, QuoteRequestsComponent_Conditional_72_Template, 3, 0, "tr");
        i03.\u0275\u0275domElementEnd()()()();
        i03.\u0275\u0275conditionalCreate(73, QuoteRequestsComponent_Conditional_73_Template, 51, 14, "div", 34);
        i03.\u0275\u0275domElementEnd();
      }
      if (rf & 2) {
        i03.\u0275\u0275advance(8);
        i03.\u0275\u0275conditional(ctx.toastMessage() ? 8 : -1);
        i03.\u0275\u0275advance(6);
        i03.\u0275\u0275textInterpolate1(" ", ctx.quoteRequests().length, " ");
        i03.\u0275\u0275advance(5);
        i03.\u0275\u0275textInterpolate1(" ", ctx.pendingCount(), " ");
        i03.\u0275\u0275advance(5);
        i03.\u0275\u0275textInterpolate1(" ", ctx.quotedCount(), " ");
        i03.\u0275\u0275advance(5);
        i03.\u0275\u0275textInterpolate1(" ", ctx.closedCount(), " ");
        i03.\u0275\u0275advance(5);
        i03.\u0275\u0275domProperty("value", ctx.searchQuery());
        i03.\u0275\u0275advance();
        i03.\u0275\u0275conditional(ctx.searchQuery() ? 35 : -1);
        i03.\u0275\u0275advance(2);
        i03.\u0275\u0275domProperty("value", ctx.statusFilter());
        i03.\u0275\u0275advance(33);
        i03.\u0275\u0275repeater(ctx.filteredQuotes());
        i03.\u0275\u0275advance(2);
        i03.\u0275\u0275conditional(ctx.filteredQuotes().length === 0 ? 72 : -1);
        i03.\u0275\u0275advance();
        i03.\u0275\u0275conditional(ctx.selectedQuote() ? 73 : -1);
      }
    }, dependencies: [CommonModule3, RouterModule3], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassMetadata(QuoteRequestsComponent, [{
    type: Component3,
    args: [{ selector: "app-quote-requests", standalone: true, imports: [CommonModule3, RouterModule3], template: `<div class="admin-view-wrap">
  <!-- Header -->
  <div class="mb-6">
    <span class="admin-view-eyebrow">COMMERCIAL SALES</span>
    <h1 class="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight">Quote Requests</h1>
    <p class="text-sm text-[#6B7280] mt-1">
      Wholesale pricing and corporate supply requests submitted via the quote request portal
    </p>
  </div>

  @if (toastMessage()) {
    <div class="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center justify-between animate-in fade-in">
      <span>{{ toastMessage() }}</span>
      <button type="button" (click)="toastMessage.set('')" class="text-emerald-600 hover:text-emerald-900 font-bold">\u2715</button>
    </div>
  }

  <!-- 4 Metric Summary Cards -->
  <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs">
      <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block mb-2">
        TOTAL REQUESTS
      </span>
      <span class="text-3xl font-extrabold text-[#111827]">
        {{ quoteRequests().length }}
      </span>
    </div>
    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs">
      <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block mb-2">
        PENDING
      </span>
      <span class="text-3xl font-extrabold text-[#D97706]">
        {{ pendingCount() }}
      </span>
    </div>
    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs">
      <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block mb-2">
        QUOTED
      </span>
      <span class="text-3xl font-extrabold text-[#059669]">
        {{ quotedCount() }}
      </span>
    </div>
    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs">
      <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block mb-2">
        CLOSED
      </span>
      <span class="text-3xl font-extrabold text-[#4B5563]">
        {{ closedCount() }}
      </span>
    </div>
  </div>

  <!-- Search & Status Filter Controls -->
  <div class="flex flex-wrap items-center gap-3 mb-6">
    <div class="relative min-w-[260px] max-w-sm">
      <span class="w-4 h-4 text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2">\u{1F50D}</span>
      <input
        type="text"
        placeholder="Search quote requests by ID, name, email, or SKU..."
        [value]="searchQuery()"
        (input)="onSearchInput($event)"
        class="w-full text-xs sm:text-sm pl-10 pr-8 py-2 rounded-full border border-[#E5E7EB] bg-white text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5F0819] shadow-2xs"
      />
      @if (searchQuery()) {
        <button
          type="button"
          (click)="searchQuery.set('')"
          class="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#111827]"
        >
          \u2715
        </button>
      }
    </div>

    <div class="relative">
      <select
        [value]="statusFilter()"
        (change)="onStatusFilterChange($event)"
        class="appearance-none text-xs sm:text-sm pl-4 pr-9 py-2 rounded-full border border-[#E5E7EB] bg-white text-[#111827] focus:outline-none focus:border-[#5F0819] shadow-2xs cursor-pointer font-medium"
      >
        <option value="All">All statuses</option>
        <option value="Pending">Pending</option>
        <option value="Under Review">Under Review</option>
        <option value="Quoted">Quoted</option>
        <option value="Closed">Closed</option>
      </select>
      <span class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280]">\u25BC</span>
    </div>
  </div>

  <!-- Table Card -->
  <div class="admin-card overflow-hidden bg-white border border-[#E5E7EB] rounded-2xl shadow-xs">
    <div class="admin-table-wrap overflow-x-auto">
      <table class="admin-table w-full text-left">
        <thead>
          <tr class="border-b border-[#E5E7EB] bg-[#FAF8F5]/60 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">
            <th class="py-3.5 px-6">REQUEST</th>
            <th class="py-3.5 px-6">CUSTOMER</th>
            <th class="py-3.5 px-6">PRODUCT</th>
            <th class="py-3.5 px-6">QTY</th>
            <th class="py-3.5 px-6">DATE</th>
            <th class="py-3.5 px-6">STATUS</th>
            <th class="py-3.5 px-6 text-right">ACTIONS</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[#E5E7EB] text-sm">
          @for (qr of filteredQuotes(); track qr.id) {
            <tr class="hover:bg-[#FAF8F5]/60 transition-colors">
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="font-bold text-sm text-[#111827] font-mono">{{ qr.id }}</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="font-bold text-sm text-[#111827]">{{ qr.customer }}</div>
                <div class="text-xs text-[#9CA3AF] mt-0.5 font-mono">{{ qr.email }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="font-semibold text-sm text-[#111827]">{{ qr.product }}</div>
                <div class="text-xs text-[#9CA3AF] mt-0.5 uppercase tracking-wider font-mono">{{ qr.sku }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="font-extrabold text-sm text-[#5F0819]">{{ qr.qty }}</span>
                <span class="text-xs text-[#6B7280] ml-1">units</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-xs text-[#4B5563]">
                {{ qr.date }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span
                  class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border"
                  [class.bg-[#FFFBEB]]="qr.status === 'Pending'"
                  [class.text-[#D97706]]="qr.status === 'Pending'"
                  [class.border-[#FDE68A]]="qr.status === 'Pending'"
                  [class.bg-[#FEF3C7]]="qr.status === 'Under Review'"
                  [class.text-[#B45309]]="qr.status === 'Under Review'"
                  [class.border-[#FCD34D]]="qr.status === 'Under Review'"
                  [class.bg-[#ECFDF5]]="qr.status === 'Quoted'"
                  [class.text-[#059669]]="qr.status === 'Quoted'"
                  [class.border-[#A7F3D0]]="qr.status === 'Quoted'"
                  [class.bg-[#F3F4F6]]="qr.status === 'Closed'"
                  [class.text-[#4B5563]]="qr.status === 'Closed'"
                  [class.border-[#E5E7EB]]="qr.status === 'Closed'"
                >
                  {{ qr.status }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right">
                <button
                  type="button"
                  (click)="selectedQuote.set(qr)"
                  class="border border-[#E5E7EB] bg-white hover:bg-[#FAF8F5] hover:border-[#5F0819] hover:text-[#5F0819] text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-2xs transition-colors cursor-pointer"
                >
                  Review Quote
                </button>
              </td>
            </tr>
          }
          @if (filteredQuotes().length === 0) {
            <tr>
              <td colSpan="7" class="py-12 text-center text-[#9CA3AF]">
                No quote requests matching your search or status filter.
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  </div>

  <!-- Quote Request Detail Modal -->
  @if (selectedQuote()) {
    <div class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div class="bg-[#FAF7F2] border border-[#5F0819] rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div class="flex items-start justify-between border-b border-[#E6E1DA] pb-3">
          <div>
            <span class="text-[10px] font-extrabold uppercase tracking-widest text-[#5F0819]">
              Quote Request Dossier
            </span>
            <h3 class="text-xl font-bold text-[#1F1815] font-mono">{{ selectedQuote()?.id }}</h3>
            <p class="text-xs text-[#8C827A] mt-0.5">
              Submitted: {{ selectedQuote()?.date }}
            </p>
          </div>
          <button
            type="button"
            (click)="selectedQuote.set(null)"
            class="text-[#8C827A] hover:text-[#1F1815] p-1.5 rounded-full hover:bg-black/5 cursor-pointer"
          >
            \u2715
          </button>
        </div>

        <div class="space-y-3">
          <!-- Customer Box -->
          <div class="bg-white p-4 rounded-xl border border-[#EBE5DF]">
            <span class="text-[10px] font-bold text-[#8C827A] uppercase tracking-wider block mb-1">
              Customer Information
            </span>
            <div class="text-sm font-bold text-[#1F1815]">{{ selectedQuote()?.customer }}</div>
            <div class="text-xs text-[#6E645E] mt-0.5 font-mono">{{ selectedQuote()?.email }}</div>
            @if (selectedQuote()?.phone) {
              <div class="text-xs text-[#8C827A] mt-0.5">{{ selectedQuote()?.phone }}</div>
            }
          </div>

          <!-- Product & Quantity Box -->
          <div class="bg-white p-4 rounded-xl border border-[#EBE5DF]">
            <span class="text-[10px] font-bold text-[#8C827A] uppercase tracking-wider block mb-1">
              Requested Product & Volume
            </span>
            <div class="flex items-center justify-between">
              <div>
                <div class="text-sm font-semibold text-[#1F1815]">{{ selectedQuote()?.product }}</div>
                <div class="text-xs font-mono text-[#8C827A] mt-0.5">{{ selectedQuote()?.sku }}</div>
              </div>
              <div class="text-right">
                <span class="text-xl font-extrabold text-[#5F0819]">{{ selectedQuote()?.qty }}</span>
                <span class="text-xs text-[#8C827A] block">units</span>
              </div>
            </div>
          </div>

          <!-- Status & Value Box -->
          <div class="bg-white p-4 rounded-xl border border-[#EBE5DF]">
            <div class="flex items-center justify-between mb-1">
              <span class="text-[10px] font-bold text-[#8C827A] uppercase tracking-wider">
                Status & Wholesale Valuation
              </span>
              <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full border bg-[#FAF7F2] text-[#5F0819]">
                {{ selectedQuote()?.status }}
              </span>
            </div>
            <div class="text-base font-bold text-[#5F0819]">{{ selectedQuote()?.estimatedValue || '\u20A62,500,000 (Calculated Estimate)' }}</div>
            @if (selectedQuote()?.notes) {
              <p class="text-xs text-[#6E645E] mt-2 bg-[#FAF7F2] p-2.5 rounded-lg border border-[#E8E2D9]">
                {{ selectedQuote()?.notes }}
              </p>
            }
          </div>
        </div>

        <!-- Actions -->
        <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E6E1DA]">
          <button
            type="button"
            (click)="selectedQuote.set(null)"
            class="text-xs border border-[#D8CFC4] hover:bg-white text-[#4A4440] px-4 py-2 rounded-xl transition-colors cursor-pointer font-medium"
          >
            Close
          </button>
          <div class="flex items-center gap-2">
            @if (selectedQuote()?.status !== 'Under Review' && selectedQuote()?.status !== 'Closed') {
              <button
                type="button"
                (click)="markQuoteStatus('Under Review')"
                class="text-xs border border-[#D8CFC4] hover:bg-[#FAF7F2] text-[#4A4440] px-3.5 py-2 rounded-xl transition-colors cursor-pointer font-semibold"
              >
                Mark Under Review
              </button>
            }
            @if (selectedQuote()?.status !== 'Quoted') {
              <button
                type="button"
                (click)="markQuoteStatus('Quoted')"
                class="text-xs bg-[#059669] text-white hover:bg-[#047857] px-4 py-2 rounded-xl transition-colors cursor-pointer font-semibold shadow-xs"
              >
                \u2713 Issue / Dispatch Quote
              </button>
            }
            @if (selectedQuote()?.status !== 'Closed') {
              <button
                type="button"
                (click)="markQuoteStatus('Closed')"
                class="text-xs border border-red-200 text-red-700 hover:bg-red-50 px-3.5 py-2 rounded-xl transition-colors cursor-pointer font-semibold"
              >
                Close Quote
              </button>
            }
          </div>
        </div>
      </div>
    </div>
  }
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(QuoteRequestsComponent, { className: "QuoteRequestsComponent", filePath: "projects/admin-crm/src/app/quote-requests/quote-requests.component.ts", lineNumber: 87 });
})();

// projects/admin-crm/src/app/contact-inquiries/contact-inquiries.component.ts
import { Component as Component4, computed as computed4, signal as signal4 } from "@angular/core";
import { CommonModule as CommonModule4 } from "@angular/common";
import { RouterModule as RouterModule4 } from "@angular/router";
import * as i04 from "@angular/core";
var _forTrack04 = ($index, $item) => $item.id;
function ContactInquiriesComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275domElementStart(0, "div", 5)(1, "span");
    i04.\u0275\u0275text(2);
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275domElementStart(3, "button", 34);
    i04.\u0275\u0275domListener("click", function ContactInquiriesComponent_Conditional_8_Template_button_click_3_listener() {
      i04.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r1.toastMessage.set(""));
    });
    i04.\u0275\u0275text(4, "\u2715");
    i04.\u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = i04.\u0275\u0275nextContext();
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275textInterpolate(ctx_r1.toastMessage());
  }
}
function ContactInquiriesComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275domElementStart(0, "button", 35);
    i04.\u0275\u0275domListener("click", function ContactInquiriesComponent_Conditional_30_Template_button_click_0_listener() {
      i04.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r1.searchQuery.set(""));
    });
    i04.\u0275\u0275text(1, " \u2715 ");
    i04.\u0275\u0275domElementEnd();
  }
}
function ContactInquiriesComponent_For_62_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275domElementStart(0, "tr", 31)(1, "td", 36)(2, "div", 37);
    i04.\u0275\u0275text(3);
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275domElementStart(4, "div", 38);
    i04.\u0275\u0275text(5);
    i04.\u0275\u0275domElementEnd()();
    i04.\u0275\u0275domElementStart(6, "td", 36)(7, "span", 39);
    i04.\u0275\u0275text(8);
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275domElementStart(9, "span", 40);
    i04.\u0275\u0275text(10);
    i04.\u0275\u0275domElementEnd()();
    i04.\u0275\u0275domElementStart(11, "td", 41)(12, "p", 42);
    i04.\u0275\u0275text(13);
    i04.\u0275\u0275domElementEnd()();
    i04.\u0275\u0275domElementStart(14, "td", 43);
    i04.\u0275\u0275text(15);
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275domElementStart(16, "td", 36)(17, "span", 44);
    i04.\u0275\u0275text(18);
    i04.\u0275\u0275domElementEnd()();
    i04.\u0275\u0275domElementStart(19, "td", 45)(20, "div", 46)(21, "button", 47);
    i04.\u0275\u0275domListener("click", function ContactInquiriesComponent_For_62_Template_button_click_21_listener() {
      const inq_r5 = i04.\u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r1.openReplyModal(inq_r5));
    });
    i04.\u0275\u0275text(22, " Reply ");
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275domElementStart(23, "button", 48);
    i04.\u0275\u0275domListener("click", function ContactInquiriesComponent_For_62_Template_button_click_23_listener() {
      const inq_r5 = i04.\u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r1.inquiryToDelete.set(inq_r5));
    });
    i04.\u0275\u0275text(24, " \u{1F5D1}\uFE0F ");
    i04.\u0275\u0275domElementEnd()()()();
  }
  if (rf & 2) {
    const inq_r5 = ctx.$implicit;
    i04.\u0275\u0275advance(3);
    i04.\u0275\u0275textInterpolate(inq_r5.customer);
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275textInterpolate(inq_r5.email);
    i04.\u0275\u0275advance(3);
    i04.\u0275\u0275textInterpolate(inq_r5.subject);
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275textInterpolate(inq_r5.category);
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275domProperty("title", inq_r5.message);
    i04.\u0275\u0275advance();
    i04.\u0275\u0275textInterpolate1(" ", inq_r5.message, " ");
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275textInterpolate1(" ", inq_r5.date, " ");
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275classProp("bg-[#FFFBEB]", inq_r5.status === "New")("text-[#D97706]", inq_r5.status === "New")("border-[#FDE68A]", inq_r5.status === "New")("bg-[#FEF3C7]", inq_r5.status === "In Progress")("text-[#B45309]", inq_r5.status === "In Progress")("border-[#FCD34D]", inq_r5.status === "In Progress")("bg-[#ECFDF5]", inq_r5.status === "Resolved")("text-[#059669]", inq_r5.status === "Resolved")("border-[#A7F3D0]", inq_r5.status === "Resolved");
    i04.\u0275\u0275advance();
    i04.\u0275\u0275textInterpolate1(" ", inq_r5.status, " ");
  }
}
function ContactInquiriesComponent_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275domElementStart(0, "tr")(1, "td", 49);
    i04.\u0275\u0275text(2, " No contact inquiries matching your filter. ");
    i04.\u0275\u0275domElementEnd()();
  }
}
function ContactInquiriesComponent_Conditional_64_For_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275domElementStart(0, "button", 71);
    i04.\u0275\u0275domListener("click", function ContactInquiriesComponent_Conditional_64_For_29_Template_button_click_0_listener() {
      const tpl_r8 = i04.\u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = i04.\u0275\u0275nextContext(2);
      return i04.\u0275\u0275resetView(ctx_r1.replyMessage.set(tpl_r8));
    });
    i04.\u0275\u0275text(1);
    i04.\u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const tpl_r8 = ctx.$implicit;
    i04.\u0275\u0275advance();
    i04.\u0275\u0275textInterpolate1(" ", tpl_r8.slice(0, 36), "... ");
  }
}
function ContactInquiriesComponent_Conditional_64_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275domElementStart(0, "button", 72);
    i04.\u0275\u0275domListener("click", function ContactInquiriesComponent_Conditional_64_Conditional_35_Template_button_click_0_listener() {
      i04.\u0275\u0275restoreView(_r9);
      const ctx_r1 = i04.\u0275\u0275nextContext(2);
      return i04.\u0275\u0275resetView(ctx_r1.markInquiryStatus("In Progress"));
    });
    i04.\u0275\u0275text(1, " Mark In Progress ");
    i04.\u0275\u0275domElementEnd();
  }
}
function ContactInquiriesComponent_Conditional_64_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275domElementStart(0, "div", 32)(1, "div", 50)(2, "div", 51)(3, "div")(4, "span", 52);
    i04.\u0275\u0275text(5, " Contact Inquiry Dossier ");
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275domElementStart(6, "h3", 53);
    i04.\u0275\u0275text(7);
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275domElementStart(8, "p", 54);
    i04.\u0275\u0275text(9, " From: ");
    i04.\u0275\u0275domElementStart(10, "strong");
    i04.\u0275\u0275text(11);
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275text(12);
    i04.\u0275\u0275domElementEnd()();
    i04.\u0275\u0275domElementStart(13, "button", 55);
    i04.\u0275\u0275domListener("click", function ContactInquiriesComponent_Conditional_64_Template_button_click_13_listener() {
      i04.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r1.selectedInquiry.set(null));
    });
    i04.\u0275\u0275text(14, " \u2715 ");
    i04.\u0275\u0275domElementEnd()();
    i04.\u0275\u0275domElementStart(15, "div", 56)(16, "div", 57)(17, "div", 58)(18, "span", 59);
    i04.\u0275\u0275text(19, " Original Message ");
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275domElementStart(20, "span", 60);
    i04.\u0275\u0275text(21);
    i04.\u0275\u0275domElementEnd()();
    i04.\u0275\u0275domElementStart(22, "p", 61);
    i04.\u0275\u0275text(23);
    i04.\u0275\u0275domElementEnd()();
    i04.\u0275\u0275domElementStart(24, "div")(25, "label", 62);
    i04.\u0275\u0275text(26, " Quick Response Templates ");
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275domElementStart(27, "div", 63);
    i04.\u0275\u0275repeaterCreate(28, ContactInquiriesComponent_Conditional_64_For_29_Template, 2, 1, "button", 64, i04.\u0275\u0275repeaterTrackByIdentity);
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275domElementStart(30, "textarea", 65);
    i04.\u0275\u0275domListener("input", function ContactInquiriesComponent_Conditional_64_Template_textarea_input_30_listener($event) {
      i04.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r1.replyMessage.set($event.target.value));
    });
    i04.\u0275\u0275domElementEnd()()();
    i04.\u0275\u0275domElementStart(31, "div", 66)(32, "div", 67)(33, "button", 68);
    i04.\u0275\u0275domListener("click", function ContactInquiriesComponent_Conditional_64_Template_button_click_33_listener() {
      i04.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r1.selectedInquiry.set(null));
    });
    i04.\u0275\u0275text(34, " Cancel ");
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275conditionalCreate(35, ContactInquiriesComponent_Conditional_64_Conditional_35_Template, 2, 0, "button", 69);
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275domElementStart(36, "button", 70);
    i04.\u0275\u0275domListener("click", function ContactInquiriesComponent_Conditional_64_Template_button_click_36_listener() {
      i04.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r1.sendReplyAndResolve());
    });
    i04.\u0275\u0275text(37, " \u2713 Send Reply & Resolve ");
    i04.\u0275\u0275domElementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = i04.\u0275\u0275nextContext();
    i04.\u0275\u0275advance(7);
    i04.\u0275\u0275textInterpolate(ctx_r1.selectedInquiry()?.subject);
    i04.\u0275\u0275advance(4);
    i04.\u0275\u0275textInterpolate(ctx_r1.selectedInquiry()?.customer);
    i04.\u0275\u0275advance();
    i04.\u0275\u0275textInterpolate2(" (", ctx_r1.selectedInquiry()?.email, ") \xB7 ", ctx_r1.selectedInquiry()?.date, " ");
    i04.\u0275\u0275advance(9);
    i04.\u0275\u0275textInterpolate1(" ", ctx_r1.selectedInquiry()?.status, " ");
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275textInterpolate1(" ", ctx_r1.selectedInquiry()?.message, " ");
    i04.\u0275\u0275advance(5);
    i04.\u0275\u0275repeater(ctx_r1.quickTemplates);
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275domProperty("value", ctx_r1.replyMessage());
    i04.\u0275\u0275advance(5);
    i04.\u0275\u0275conditional(ctx_r1.selectedInquiry()?.status !== "In Progress" && ctx_r1.selectedInquiry()?.status !== "Resolved" ? 35 : -1);
  }
}
function ContactInquiriesComponent_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275domElementStart(0, "div", 33)(1, "div", 73)(2, "div", 74)(3, "div", 75);
    i04.\u0275\u0275text(4, " \u{1F5D1}\uFE0F ");
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275domElementStart(5, "div", 76)(6, "h3", 77);
    i04.\u0275\u0275text(7, "Delete Inquiry");
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275domElementStart(8, "p", 78);
    i04.\u0275\u0275text(9, " Are you sure you want to permanently delete the inquiry from ");
    i04.\u0275\u0275domElementStart(10, "strong");
    i04.\u0275\u0275text(11);
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275text(12, " regarding ");
    i04.\u0275\u0275domElementStart(13, "em");
    i04.\u0275\u0275text(14);
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275text(15, "? ");
    i04.\u0275\u0275domElementEnd()()();
    i04.\u0275\u0275domElementStart(16, "div", 79)(17, "button", 80);
    i04.\u0275\u0275domListener("click", function ContactInquiriesComponent_Conditional_65_Template_button_click_17_listener() {
      i04.\u0275\u0275restoreView(_r10);
      const ctx_r1 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r1.inquiryToDelete.set(null));
    });
    i04.\u0275\u0275text(18, " Cancel ");
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275domElementStart(19, "button", 81);
    i04.\u0275\u0275domListener("click", function ContactInquiriesComponent_Conditional_65_Template_button_click_19_listener() {
      i04.\u0275\u0275restoreView(_r10);
      const ctx_r1 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r1.confirmDeleteInquiry());
    });
    i04.\u0275\u0275text(20, " Delete Inquiry ");
    i04.\u0275\u0275domElementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = i04.\u0275\u0275nextContext();
    i04.\u0275\u0275advance(11);
    i04.\u0275\u0275textInterpolate(ctx_r1.inquiryToDelete()?.customer);
    i04.\u0275\u0275advance(3);
    i04.\u0275\u0275textInterpolate1("\u201C", ctx_r1.inquiryToDelete()?.subject, "\u201D");
  }
}
var INITIAL_INQUIRIES = [
  {
    id: "INQ-2026-001",
    customer: "Emeka Nwosu",
    email: "emekanwosu@mail.com",
    phone: "+234 701 456 7890",
    subject: "Partnership enquiry",
    category: "Partnership",
    message: "Hello XYRAA team, I would like more information regarding this. Kindly get back to me with your corporate distributor partnership deck and terms.",
    date: "29 Sept 2026",
    status: "New"
  },
  {
    id: "INQ-2026-002",
    customer: "Fatima Bello",
    email: "fatimabello@mail.com",
    phone: "+234 802 123 9988",
    subject: "Bulk order question",
    category: "Wholesale Order",
    message: "Hello XYRAA team, I would like more information regarding this. Kindly get in touch regarding minimum order quantities for regional wholesale supply.",
    date: "27 Sept 2026",
    status: "In Progress"
  },
  {
    id: "INQ-2026-003",
    customer: "Tunde Balogun",
    email: "tundebalogun@mail.com",
    phone: "+234 803 444 5566",
    subject: "Product warranty",
    category: "Warranty & Support",
    message: "Hello XYRAA team, I would like more information regarding this. Kindly get me warranty validation guidelines for consumer claims.",
    date: "25 Sept 2026",
    status: "Resolved"
  },
  {
    id: "INQ-2026-004",
    customer: "Grace Eze",
    email: "graceeze@mail.com",
    phone: "+234 814 555 1212",
    subject: "Delivery timeline",
    category: "Logistics",
    message: "Hello XYRAA team, I would like more information regarding this. Kindly get an estimated dispatch timeline for deliveries to Port Harcourt.",
    date: "23 Sept 2026",
    status: "New"
  },
  {
    id: "INQ-2026-005",
    customer: "Ibrahim Musa",
    email: "ibrahimmusa@mail.com",
    phone: "+234 805 777 8899",
    subject: "Retail distribution",
    category: "Distribution",
    message: "Hello XYRAA team, I would like more information regarding this. Kindly get back with retail onboarding requirements for Kaduna branch.",
    date: "20 Sept 2026",
    status: "In Progress"
  },
  {
    id: "INQ-2026-006",
    customer: "Amina Mohammed",
    email: "aminamohammed@mail.com",
    phone: "+234 803 890 1234",
    subject: "Custom packaging inquiry",
    category: "Packaging",
    message: "Hello XYRAA team, I would like more information regarding this. Kindly get details on custom branded sleeves and master packaging.",
    date: "18 Sept 2026",
    status: "New"
  },
  {
    id: "INQ-2026-007",
    customer: "Chinedu Okeke",
    email: "chineduokeke@mail.com",
    phone: "+234 818 333 4455",
    subject: "Sample request terms",
    category: "Sample Requests",
    message: "Hello XYRAA team, I would like more information regarding this. Kindly get our quality control unit sample testing units for review.",
    date: "15 Sept 2026",
    status: "In Progress"
  },
  {
    id: "INQ-2026-008",
    customer: "Blessing Adeyemi",
    email: "blessingadeyemi@mail.com",
    phone: "+234 809 666 7788",
    subject: "Invoice verification",
    category: "Billing",
    message: "Hello XYRAA team, I would like more information regarding this. Kindly get our accounting department the official stamped receipt and invoice.",
    date: "12 Sept 2026",
    status: "Resolved"
  }
];
var ContactInquiriesComponent = class _ContactInquiriesComponent {
  constructor() {
    this.inquiries = signal4(
      INITIAL_INQUIRIES,
      ...ngDevMode ? [{ debugName: "inquiries" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.searchQuery = signal4(
      "",
      ...ngDevMode ? [{ debugName: "searchQuery" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.statusFilter = signal4(
      "All",
      ...ngDevMode ? [{ debugName: "statusFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedInquiry = signal4(
      null,
      ...ngDevMode ? [{ debugName: "selectedInquiry" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.inquiryToDelete = signal4(
      null,
      ...ngDevMode ? [{ debugName: "inquiryToDelete" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.replyMessage = signal4(
      "",
      ...ngDevMode ? [{ debugName: "replyMessage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.toastMessage = signal4(
      "",
      ...ngDevMode ? [{ debugName: "toastMessage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.quickTemplates = [
      "Thank you for contacting us. We have received your inquiry and our team is preparing the details.",
      "Our regional wholesale terms and price catalogue are available for immediate review.",
      "Thank you for reaching out regarding warranty. Your request has been forwarded to our customer service desk.",
      "Shipment tracking details for your order have been dispatched via SMS and registered email."
    ];
    this.newCount = computed4(
      () => this.inquiries().filter((i) => i.status === "New").length,
      ...ngDevMode ? [{ debugName: "newCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.resolvedCount = computed4(
      () => this.inquiries().filter((i) => i.status === "Resolved").length,
      ...ngDevMode ? [{ debugName: "resolvedCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredInquiries = computed4(
      () => {
        const list = this.inquiries();
        const q = this.searchQuery().toLowerCase().trim();
        const st = this.statusFilter();
        return list.filter((inq) => {
          const matchesStatus = st === "All" || inq.status === st;
          const matchesSearch = !q || inq.customer.toLowerCase().includes(q) || inq.email.toLowerCase().includes(q) || inq.subject.toLowerCase().includes(q) || inq.message.toLowerCase().includes(q);
          return matchesStatus && matchesSearch;
        });
      },
      ...ngDevMode ? [{ debugName: "filteredInquiries" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  onSearchInput(event) {
    const val = event.target.value;
    this.searchQuery.set(val);
  }
  onStatusFilterChange(event) {
    const val = event.target.value;
    this.statusFilter.set(val);
  }
  openReplyModal(inq) {
    this.selectedInquiry.set(inq);
    this.replyMessage.set("");
  }
  markInquiryStatus(status) {
    const current = this.selectedInquiry();
    if (!current)
      return;
    this.inquiries.update((prev) => prev.map((i) => i.id === current.id ? __spreadProps(__spreadValues({}, i), { status }) : i));
    this.showToast(`Inquiry ${current.id} marked as ${status}.`);
    this.selectedInquiry.set(null);
  }
  sendReplyAndResolve() {
    const current = this.selectedInquiry();
    if (!current)
      return;
    this.inquiries.update((prev) => prev.map((i) => i.id === current.id ? __spreadProps(__spreadValues({}, i), { status: "Resolved" }) : i));
    this.showToast(`Reply dispatched to ${current.email} and marked Resolved!`);
    this.selectedInquiry.set(null);
    this.replyMessage.set("");
  }
  confirmDeleteInquiry() {
    const target = this.inquiryToDelete();
    if (!target)
      return;
    this.inquiries.update((prev) => prev.filter((i) => i.id !== target.id));
    this.showToast(`Inquiry from "${target.customer}" deleted.`);
    this.inquiryToDelete.set(null);
  }
  showToast(msg) {
    this.toastMessage.set(msg);
    setTimeout(() => {
      this.toastMessage.set("");
    }, 3500);
  }
  static {
    this.\u0275fac = function ContactInquiriesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ContactInquiriesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i04.\u0275\u0275defineComponent({ type: _ContactInquiriesComponent, selectors: [["app-contact-inquiries"]], decls: 66, vars: 10, consts: [[1, "admin-view-wrap"], [1, "mb-6"], [1, "admin-view-eyebrow"], [1, "text-2xl", "sm:text-3xl", "font-bold", "text-[#111827]", "tracking-tight"], [1, "text-sm", "text-[#6B7280]", "mt-1"], [1, "mb-6", "p-4", "rounded-xl", "bg-emerald-50", "border", "border-emerald-200", "text-emerald-800", "text-sm", "font-medium", "flex", "items-center", "justify-between", "animate-in", "fade-in"], [1, "grid", "grid-cols-1", "sm:grid-cols-3", "gap-4", "mb-6"], [1, "bg-white", "rounded-2xl", "border", "border-[#E5E7EB]", "p-5", "shadow-xs"], [1, "text-[11px]", "font-bold", "text-[#6B7280]", "uppercase", "tracking-wider", "block", "mb-2"], [1, "text-3xl", "font-extrabold", "text-[#111827]"], [1, "text-3xl", "font-extrabold", "text-[#D97706]"], [1, "text-3xl", "font-extrabold", "text-[#059669]"], [1, "flex", "flex-wrap", "items-center", "gap-3", "mb-6"], [1, "relative", "min-w-[260px]", "max-w-sm"], [1, "w-4", "h-4", "text-[#9CA3AF]", "absolute", "left-3.5", "top-1/2", "-translate-y-1/2"], ["type", "text", "placeholder", "Search inquiries by customer, subject, or message...", 1, "w-full", "text-xs", "sm:text-sm", "pl-10", "pr-8", "py-2", "rounded-full", "border", "border-[#E5E7EB]", "bg-white", "text-[#111827]", "placeholder:text-[#9CA3AF]", "focus:outline-none", "focus:border-[#5F0819]", "shadow-2xs", 3, "input", "value"], ["type", "button", 1, "absolute", "right-3", "top-1/2", "-translate-y-1/2", "text-[#9CA3AF]", "hover:text-[#111827]"], [1, "relative"], [1, "appearance-none", "text-xs", "sm:text-sm", "pl-4", "pr-9", "py-2", "rounded-full", "border", "border-[#E5E7EB]", "bg-white", "text-[#111827]", "focus:outline-none", "focus:border-[#5F0819]", "shadow-2xs", "cursor-pointer", "font-medium", 3, "change", "value"], ["value", "All"], ["value", "New"], ["value", "In Progress"], ["value", "Resolved"], [1, "pointer-events-none", "absolute", "right-3", "top-1/2", "-translate-y-1/2", "text-[#6B7280]"], [1, "admin-card", "overflow-hidden", "bg-white", "border", "border-[#E5E7EB]", "rounded-2xl", "shadow-xs"], [1, "admin-table-wrap", "overflow-x-auto"], [1, "admin-table", "w-full", "text-left"], [1, "border-b", "border-[#E5E7EB]", "bg-[#FAF8F5]/60", "text-[11px]", "font-bold", "text-[#6B7280]", "uppercase", "tracking-wider"], [1, "py-3.5", "px-6"], [1, "py-3.5", "px-6", "text-right"], [1, "divide-y", "divide-[#E5E7EB]", "text-sm"], [1, "hover:bg-[#FAF8F5]/60", "transition-colors"], [1, "fixed", "inset-0", "z-50", "bg-black/60", "backdrop-blur-sm", "flex", "items-center", "justify-center", "p-4", "animate-in", "fade-in", "duration-200"], [1, "fixed", "inset-0", "z-50", "bg-black/60", "backdrop-blur-xs", "flex", "items-center", "justify-center", "p-4", "animate-in", "fade-in", "duration-150"], ["type", "button", 1, "text-emerald-600", "hover:text-emerald-900", "font-bold", 3, "click"], ["type", "button", 1, "absolute", "right-3", "top-1/2", "-translate-y-1/2", "text-[#9CA3AF]", "hover:text-[#111827]", 3, "click"], [1, "px-6", "py-4", "whitespace-nowrap"], [1, "font-bold", "text-sm", "text-[#111827]"], [1, "text-xs", "text-[#9CA3AF]", "mt-0.5", "font-mono"], [1, "text-sm", "font-semibold", "text-[#111827]"], [1, "block", "text-xs", "text-[#8C827A]", "mt-0.5"], [1, "px-6", "py-4", "max-w-xs"], [1, "text-xs", "text-[#6B7280]", "truncate", 3, "title"], [1, "px-6", "py-4", "whitespace-nowrap", "text-xs", "text-[#4B5563]"], [1, "inline-flex", "items-center", "px-2.5", "py-1", "rounded-full", "text-xs", "font-semibold", "border"], [1, "px-6", "py-4", "whitespace-nowrap", "text-right"], [1, "inline-flex", "items-center", "justify-end", "gap-1.5"], ["type", "button", 1, "border", "border-[#E5E7EB]", "bg-white", "hover:bg-[#FAF8F5]", "hover:border-[#5F0819]", "hover:text-[#5F0819]", "text-xs", "font-semibold", "px-3.5", "py-1.5", "rounded-full", "shadow-2xs", "transition-colors", "cursor-pointer", 3, "click"], ["type", "button", "title", "Delete inquiry", 1, "w-7", "h-7", "rounded-full", "border", "border-[#E5E7EB]", "text-[#DC2626]", "hover:bg-[#FEF2F2]", "hover:border-[#FECACA]", "flex", "items-center", "justify-center", "transition-colors", "cursor-pointer", "shadow-2xs", 3, "click"], ["colSpan", "6", 1, "py-12", "text-center", "text-[#9CA3AF]"], [1, "bg-[#FAF7F2]", "border", "border-[#5F0819]", "rounded-2xl", "max-w-xl", "w-full", "p-6", "shadow-2xl", "space-y-4", "max-h-[90vh]", "overflow-y-auto"], [1, "flex", "items-start", "justify-between", "border-b", "border-[#E6E1DA]", "pb-3"], [1, "text-[10px]", "font-extrabold", "uppercase", "tracking-widest", "text-[#5F0819]"], [1, "text-xl", "font-bold", "text-[#1F1815]"], [1, "text-xs", "text-[#8C827A]", "mt-0.5"], ["type", "button", 1, "text-[#8C827A]", "hover:text-[#1F1815]", "p-1.5", "rounded-full", "hover:bg-black/5", "cursor-pointer", 3, "click"], [1, "space-y-3"], [1, "bg-white", "p-4", "rounded-xl", "border", "border-[#EBE5DF]"], [1, "flex", "items-center", "justify-between", "mb-2"], [1, "text-[10px]", "font-bold", "text-[#8C827A]", "uppercase", "tracking-wider"], [1, "text-xs", "font-semibold", "px-2.5", "py-0.5", "rounded-full", "border", "bg-[#FAF7F2]", "text-[#5F0819]"], [1, "text-sm", "text-[#1F1815]", "leading-relaxed", "whitespace-pre-line"], [1, "text-[10px]", "uppercase", "font-bold", "text-[#8C827A]", "block", "mb-1"], [1, "flex", "flex-wrap", "gap-1.5", "mb-2"], ["type", "button", 1, "text-[11px]", "px-2.5", "py-1", "bg-white", "hover:bg-[#EBE5DF]", "border", "border-[#EBE5DF]", "rounded-full", "text-[#4A4440]", "transition-colors", "cursor-pointer"], ["rows", "4", "placeholder", "Type official reply to customer...", 1, "w-full", "text-xs", "p-3", "rounded-xl", "border", "border-[#EBE5DF]", "bg-white", "text-[#2C2623]", "focus:outline-none", "focus:border-[#5F0819]", 3, "input", "value"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-2", "pt-3", "border-t", "border-[#E6E1DA]"], [1, "flex", "items-center", "gap-2"], ["type", "button", 1, "text-xs", "border", "border-[#D8CFC4]", "hover:bg-white", "text-[#4A4440]", "px-4", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", "font-medium", 3, "click"], ["type", "button", 1, "text-xs", "border", "border-[#D8CFC4]", "hover:bg-[#FAF7F2]", "text-[#4A4440]", "px-3.5", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", "font-semibold"], ["type", "button", 1, "text-xs", "bg-[#059669]", "text-white", "hover:bg-[#047857]", "px-4", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", "font-semibold", "shadow-xs", 3, "click"], ["type", "button", 1, "text-[11px]", "px-2.5", "py-1", "bg-white", "hover:bg-[#EBE5DF]", "border", "border-[#EBE5DF]", "rounded-full", "text-[#4A4440]", "transition-colors", "cursor-pointer", 3, "click"], ["type", "button", 1, "text-xs", "border", "border-[#D8CFC4]", "hover:bg-[#FAF7F2]", "text-[#4A4440]", "px-3.5", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", "font-semibold", 3, "click"], [1, "bg-[#FAF7F2]", "border", "border-[#D8CFC4]", "rounded-2xl", "max-w-md", "w-full", "p-6", "shadow-2xl", "space-y-4"], [1, "flex", "items-start", "gap-3"], [1, "w-10", "h-10", "rounded-full", "bg-red-100", "text-red-700", "flex", "items-center", "justify-center", "shrink-0"], [1, "flex-1"], [1, "text-base", "font-bold", "text-[#2C2623]"], [1, "text-xs", "text-[#6E645E]", "mt-1", "leading-relaxed"], [1, "flex", "justify-end", "gap-2", "pt-2", "border-t", "border-[#E8E2D9]"], ["type", "button", 1, "border", "border-[#D1D5DB]", "hover:bg-white", "text-xs", "font-semibold", "px-4", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", 3, "click"], ["type", "button", 1, "bg-red-600", "hover:bg-red-700", "text-white", "text-xs", "font-semibold", "px-4", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", 3, "click"]], template: function ContactInquiriesComponent_Template(rf, ctx) {
      if (rf & 1) {
        i04.\u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "span", 2);
        i04.\u0275\u0275text(3, "CUSTOMER SUPPORT");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(4, "h1", 3);
        i04.\u0275\u0275text(5, "Contact Inquiries");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(6, "p", 4);
        i04.\u0275\u0275text(7, " Customer, retailer and wholesale inquiries submitted via the website contact form ");
        i04.\u0275\u0275domElementEnd()();
        i04.\u0275\u0275conditionalCreate(8, ContactInquiriesComponent_Conditional_8_Template, 5, 1, "div", 5);
        i04.\u0275\u0275domElementStart(9, "div", 6)(10, "div", 7)(11, "span", 8);
        i04.\u0275\u0275text(12, " TOTAL MESSAGES ");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(13, "span", 9);
        i04.\u0275\u0275text(14);
        i04.\u0275\u0275domElementEnd()();
        i04.\u0275\u0275domElementStart(15, "div", 7)(16, "span", 8);
        i04.\u0275\u0275text(17, " NEW UNANSWERED ");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(18, "span", 10);
        i04.\u0275\u0275text(19);
        i04.\u0275\u0275domElementEnd()();
        i04.\u0275\u0275domElementStart(20, "div", 7)(21, "span", 8);
        i04.\u0275\u0275text(22, " RESOLVED ");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(23, "span", 11);
        i04.\u0275\u0275text(24);
        i04.\u0275\u0275domElementEnd()()();
        i04.\u0275\u0275domElementStart(25, "div", 12)(26, "div", 13)(27, "span", 14);
        i04.\u0275\u0275text(28, "\u{1F50D}");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(29, "input", 15);
        i04.\u0275\u0275domListener("input", function ContactInquiriesComponent_Template_input_input_29_listener($event) {
          return ctx.onSearchInput($event);
        });
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275conditionalCreate(30, ContactInquiriesComponent_Conditional_30_Template, 2, 0, "button", 16);
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(31, "div", 17)(32, "select", 18);
        i04.\u0275\u0275domListener("change", function ContactInquiriesComponent_Template_select_change_32_listener($event) {
          return ctx.onStatusFilterChange($event);
        });
        i04.\u0275\u0275domElementStart(33, "option", 19);
        i04.\u0275\u0275text(34, "All statuses");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(35, "option", 20);
        i04.\u0275\u0275text(36, "New");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(37, "option", 21);
        i04.\u0275\u0275text(38, "In Progress");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(39, "option", 22);
        i04.\u0275\u0275text(40, "Resolved");
        i04.\u0275\u0275domElementEnd()();
        i04.\u0275\u0275domElementStart(41, "span", 23);
        i04.\u0275\u0275text(42, "\u25BC");
        i04.\u0275\u0275domElementEnd()()();
        i04.\u0275\u0275domElementStart(43, "div", 24)(44, "div", 25)(45, "table", 26)(46, "thead")(47, "tr", 27)(48, "th", 28);
        i04.\u0275\u0275text(49, "CUSTOMER");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(50, "th", 28);
        i04.\u0275\u0275text(51, "SUBJECT");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(52, "th", 28);
        i04.\u0275\u0275text(53, "MESSAGE PREVIEW");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(54, "th", 28);
        i04.\u0275\u0275text(55, "DATE");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(56, "th", 28);
        i04.\u0275\u0275text(57, "STATUS");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(58, "th", 29);
        i04.\u0275\u0275text(59, "ACTIONS");
        i04.\u0275\u0275domElementEnd()()();
        i04.\u0275\u0275domElementStart(60, "tbody", 30);
        i04.\u0275\u0275repeaterCreate(61, ContactInquiriesComponent_For_62_Template, 25, 26, "tr", 31, _forTrack04);
        i04.\u0275\u0275conditionalCreate(63, ContactInquiriesComponent_Conditional_63_Template, 3, 0, "tr");
        i04.\u0275\u0275domElementEnd()()()();
        i04.\u0275\u0275conditionalCreate(64, ContactInquiriesComponent_Conditional_64_Template, 38, 8, "div", 32);
        i04.\u0275\u0275conditionalCreate(65, ContactInquiriesComponent_Conditional_65_Template, 21, 2, "div", 33);
        i04.\u0275\u0275domElementEnd();
      }
      if (rf & 2) {
        i04.\u0275\u0275advance(8);
        i04.\u0275\u0275conditional(ctx.toastMessage() ? 8 : -1);
        i04.\u0275\u0275advance(6);
        i04.\u0275\u0275textInterpolate1(" ", ctx.inquiries().length, " ");
        i04.\u0275\u0275advance(5);
        i04.\u0275\u0275textInterpolate1(" ", ctx.newCount(), " ");
        i04.\u0275\u0275advance(5);
        i04.\u0275\u0275textInterpolate1(" ", ctx.resolvedCount(), " ");
        i04.\u0275\u0275advance(5);
        i04.\u0275\u0275domProperty("value", ctx.searchQuery());
        i04.\u0275\u0275advance();
        i04.\u0275\u0275conditional(ctx.searchQuery() ? 30 : -1);
        i04.\u0275\u0275advance(2);
        i04.\u0275\u0275domProperty("value", ctx.statusFilter());
        i04.\u0275\u0275advance(29);
        i04.\u0275\u0275repeater(ctx.filteredInquiries());
        i04.\u0275\u0275advance(2);
        i04.\u0275\u0275conditional(ctx.filteredInquiries().length === 0 ? 63 : -1);
        i04.\u0275\u0275advance();
        i04.\u0275\u0275conditional(ctx.selectedInquiry() ? 64 : -1);
        i04.\u0275\u0275advance();
        i04.\u0275\u0275conditional(ctx.inquiryToDelete() ? 65 : -1);
      }
    }, dependencies: [CommonModule4, RouterModule4], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassMetadata(ContactInquiriesComponent, [{
    type: Component4,
    args: [{ selector: "app-contact-inquiries", standalone: true, imports: [CommonModule4, RouterModule4], template: `<div class="admin-view-wrap">
  <!-- Header -->
  <div class="mb-6">
    <span class="admin-view-eyebrow">CUSTOMER SUPPORT</span>
    <h1 class="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight">Contact Inquiries</h1>
    <p class="text-sm text-[#6B7280] mt-1">
      Customer, retailer and wholesale inquiries submitted via the website contact form
    </p>
  </div>

  @if (toastMessage()) {
    <div class="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center justify-between animate-in fade-in">
      <span>{{ toastMessage() }}</span>
      <button type="button" (click)="toastMessage.set('')" class="text-emerald-600 hover:text-emerald-900 font-bold">\u2715</button>
    </div>
  }

  <!-- 3 Metric Summary Cards -->
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs">
      <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block mb-2">
        TOTAL MESSAGES
      </span>
      <span class="text-3xl font-extrabold text-[#111827]">
        {{ inquiries().length }}
      </span>
    </div>
    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs">
      <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block mb-2">
        NEW UNANSWERED
      </span>
      <span class="text-3xl font-extrabold text-[#D97706]">
        {{ newCount() }}
      </span>
    </div>
    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs">
      <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block mb-2">
        RESOLVED
      </span>
      <span class="text-3xl font-extrabold text-[#059669]">
        {{ resolvedCount() }}
      </span>
    </div>
  </div>

  <!-- Search & Status Filter Controls -->
  <div class="flex flex-wrap items-center gap-3 mb-6">
    <div class="relative min-w-[260px] max-w-sm">
      <span class="w-4 h-4 text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2">\u{1F50D}</span>
      <input
        type="text"
        placeholder="Search inquiries by customer, subject, or message..."
        [value]="searchQuery()"
        (input)="onSearchInput($event)"
        class="w-full text-xs sm:text-sm pl-10 pr-8 py-2 rounded-full border border-[#E5E7EB] bg-white text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5F0819] shadow-2xs"
      />
      @if (searchQuery()) {
        <button
          type="button"
          (click)="searchQuery.set('')"
          class="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#111827]"
        >
          \u2715
        </button>
      }
    </div>

    <div class="relative">
      <select
        [value]="statusFilter()"
        (change)="onStatusFilterChange($event)"
        class="appearance-none text-xs sm:text-sm pl-4 pr-9 py-2 rounded-full border border-[#E5E7EB] bg-white text-[#111827] focus:outline-none focus:border-[#5F0819] shadow-2xs cursor-pointer font-medium"
      >
        <option value="All">All statuses</option>
        <option value="New">New</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
      </select>
      <span class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280]">\u25BC</span>
    </div>
  </div>

  <!-- Table Card -->
  <div class="admin-card overflow-hidden bg-white border border-[#E5E7EB] rounded-2xl shadow-xs">
    <div class="admin-table-wrap overflow-x-auto">
      <table class="admin-table w-full text-left">
        <thead>
          <tr class="border-b border-[#E5E7EB] bg-[#FAF8F5]/60 text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">
            <th class="py-3.5 px-6">CUSTOMER</th>
            <th class="py-3.5 px-6">SUBJECT</th>
            <th class="py-3.5 px-6">MESSAGE PREVIEW</th>
            <th class="py-3.5 px-6">DATE</th>
            <th class="py-3.5 px-6">STATUS</th>
            <th class="py-3.5 px-6 text-right">ACTIONS</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[#E5E7EB] text-sm">
          @for (inq of filteredInquiries(); track inq.id) {
            <tr class="hover:bg-[#FAF8F5]/60 transition-colors">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="font-bold text-sm text-[#111827]">{{ inq.customer }}</div>
                <div class="text-xs text-[#9CA3AF] mt-0.5 font-mono">{{ inq.email }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="text-sm font-semibold text-[#111827]">{{ inq.subject }}</span>
                <span class="block text-xs text-[#8C827A] mt-0.5">{{ inq.category }}</span>
              </td>
              <td class="px-6 py-4 max-w-xs">
                <p class="text-xs text-[#6B7280] truncate" [title]="inq.message">
                  {{ inq.message }}
                </p>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-xs text-[#4B5563]">
                {{ inq.date }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span
                  class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border"
                  [class.bg-[#FFFBEB]]="inq.status === 'New'"
                  [class.text-[#D97706]]="inq.status === 'New'"
                  [class.border-[#FDE68A]]="inq.status === 'New'"
                  [class.bg-[#FEF3C7]]="inq.status === 'In Progress'"
                  [class.text-[#B45309]]="inq.status === 'In Progress'"
                  [class.border-[#FCD34D]]="inq.status === 'In Progress'"
                  [class.bg-[#ECFDF5]]="inq.status === 'Resolved'"
                  [class.text-[#059669]]="inq.status === 'Resolved'"
                  [class.border-[#A7F3D0]]="inq.status === 'Resolved'"
                >
                  {{ inq.status }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right">
                <div class="inline-flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    (click)="openReplyModal(inq)"
                    class="border border-[#E5E7EB] bg-white hover:bg-[#FAF8F5] hover:border-[#5F0819] hover:text-[#5F0819] text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-2xs transition-colors cursor-pointer"
                  >
                    Reply
                  </button>
                  <button
                    type="button"
                    (click)="inquiryToDelete.set(inq)"
                    class="w-7 h-7 rounded-full border border-[#E5E7EB] text-[#DC2626] hover:bg-[#FEF2F2] hover:border-[#FECACA] flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
                    title="Delete inquiry"
                  >
                    \u{1F5D1}\uFE0F
                  </button>
                </div>
              </td>
            </tr>
          }
          @if (filteredInquiries().length === 0) {
            <tr>
              <td colSpan="6" class="py-12 text-center text-[#9CA3AF]">
                No contact inquiries matching your filter.
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  </div>

  <!-- Contact Inquiry Reply Dossier Modal -->
  @if (selectedInquiry()) {
    <div class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div class="bg-[#FAF7F2] border border-[#5F0819] rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
        <div class="flex items-start justify-between border-b border-[#E6E1DA] pb-3">
          <div>
            <span class="text-[10px] font-extrabold uppercase tracking-widest text-[#5F0819]">
              Contact Inquiry Dossier
            </span>
            <h3 class="text-xl font-bold text-[#1F1815]">{{ selectedInquiry()?.subject }}</h3>
            <p class="text-xs text-[#8C827A] mt-0.5">
              From: <strong>{{ selectedInquiry()?.customer }}</strong> ({{ selectedInquiry()?.email }}) \xB7 {{ selectedInquiry()?.date }}
            </p>
          </div>
          <button
            type="button"
            (click)="selectedInquiry.set(null)"
            class="text-[#8C827A] hover:text-[#1F1815] p-1.5 rounded-full hover:bg-black/5 cursor-pointer"
          >
            \u2715
          </button>
        </div>

        <div class="space-y-3">
          <!-- Customer Original Message -->
          <div class="bg-white p-4 rounded-xl border border-[#EBE5DF]">
            <div class="flex items-center justify-between mb-2">
              <span class="text-[10px] font-bold text-[#8C827A] uppercase tracking-wider">
                Original Message
              </span>
              <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full border bg-[#FAF7F2] text-[#5F0819]">
                {{ selectedInquiry()?.status }}
              </span>
            </div>
            <p class="text-sm text-[#1F1815] leading-relaxed whitespace-pre-line">
              {{ selectedInquiry()?.message }}
            </p>
          </div>

          <!-- Quick Templates -->
          <div>
            <label class="text-[10px] uppercase font-bold text-[#8C827A] block mb-1">
              Quick Response Templates
            </label>
            <div class="flex flex-wrap gap-1.5 mb-2">
              @for (tpl of quickTemplates; track tpl) {
                <button
                  type="button"
                  (click)="replyMessage.set(tpl)"
                  class="text-[11px] px-2.5 py-1 bg-white hover:bg-[#EBE5DF] border border-[#EBE5DF] rounded-full text-[#4A4440] transition-colors cursor-pointer"
                >
                  {{ tpl.slice(0, 36) }}...
                </button>
              }
            </div>
            <textarea
              rows="4"
              [value]="replyMessage()"
              (input)="replyMessage.set($any($event.target).value)"
              placeholder="Type official reply to customer..."
              class="w-full text-xs p-3 rounded-xl border border-[#EBE5DF] bg-white text-[#2C2623] focus:outline-none focus:border-[#5F0819]"
            ></textarea>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E6E1DA]">
          <div class="flex items-center gap-2">
            <button
              type="button"
              (click)="selectedInquiry.set(null)"
              class="text-xs border border-[#D8CFC4] hover:bg-white text-[#4A4440] px-4 py-2 rounded-xl transition-colors cursor-pointer font-medium"
            >
              Cancel
            </button>
            @if (selectedInquiry()?.status !== 'In Progress' && selectedInquiry()?.status !== 'Resolved') {
              <button
                type="button"
                (click)="markInquiryStatus('In Progress')"
                class="text-xs border border-[#D8CFC4] hover:bg-[#FAF7F2] text-[#4A4440] px-3.5 py-2 rounded-xl transition-colors cursor-pointer font-semibold"
              >
                Mark In Progress
              </button>
            }
          </div>
          <button
            type="button"
            (click)="sendReplyAndResolve()"
            class="text-xs bg-[#059669] text-white hover:bg-[#047857] px-4 py-2 rounded-xl transition-colors cursor-pointer font-semibold shadow-xs"
          >
            \u2713 Send Reply & Resolve
          </button>
        </div>
      </div>
    </div>
  }

  <!-- Delete Confirmation Modal -->
  @if (inquiryToDelete()) {
    <div class="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div class="bg-[#FAF7F2] border border-[#D8CFC4] rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-full bg-red-100 text-red-700 flex items-center justify-center shrink-0">
            \u{1F5D1}\uFE0F
          </div>
          <div class="flex-1">
            <h3 class="text-base font-bold text-[#2C2623]">Delete Inquiry</h3>
            <p class="text-xs text-[#6E645E] mt-1 leading-relaxed">
              Are you sure you want to permanently delete the inquiry from <strong>{{ inquiryToDelete()?.customer }}</strong> regarding <em>&ldquo;{{ inquiryToDelete()?.subject }}&rdquo;</em>?
            </p>
          </div>
        </div>

        <div class="flex justify-end gap-2 pt-2 border-t border-[#E8E2D9]">
          <button
            type="button"
            (click)="inquiryToDelete.set(null)"
            class="border border-[#D1D5DB] hover:bg-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            (click)="confirmDeleteInquiry()"
            class="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors cursor-pointer"
          >
            Delete Inquiry
          </button>
        </div>
      </div>
    </div>
  }
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassDebugInfo(ContactInquiriesComponent, { className: "ContactInquiriesComponent", filePath: "projects/admin-crm/src/app/contact-inquiries/contact-inquiries.component.ts", lineNumber: 114 });
})();

// projects/admin-crm/src/app/app.routes.ts
var ADMIN_CRM_ROUTES = [
  { path: "", component: CustomersComponent },
  { path: "customers", component: CustomersComponent },
  { path: "distributors", component: DistributorsComponent },
  { path: "quotes", component: QuoteRequestsComponent },
  { path: "contacts", component: ContactInquiriesComponent }
];
export {
  ADMIN_CRM_ROUTES
};
//# sourceMappingURL=Module.js.map
