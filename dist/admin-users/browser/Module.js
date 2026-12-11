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

// projects/admin-users/src/app/users/users.component.ts
import { Component, computed, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import * as i0 from "@angular/core";
import * as i1 from "@angular/router";
var _forTrack0 = ($index, $item) => $item.id;
function UsersManagementComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i0.\u0275\u0275getCurrentView();
    i0.\u0275\u0275elementStart(0, "div", 6)(1, "span");
    i0.\u0275\u0275text(2);
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(3, "button", 37);
    i0.\u0275\u0275listener("click", function UsersManagementComponent_Conditional_13_Template_button_click_3_listener() {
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
function UsersManagementComponent_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = i0.\u0275\u0275getCurrentView();
    i0.\u0275\u0275elementStart(0, "button", 38);
    i0.\u0275\u0275listener("click", function UsersManagementComponent_Conditional_41_Template_button_click_0_listener() {
      i0.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.searchQuery.set(""));
    });
    i0.\u0275\u0275text(1, " \u2715 ");
    i0.\u0275\u0275elementEnd();
  }
}
function UsersManagementComponent_For_79_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = i0.\u0275\u0275getCurrentView();
    i0.\u0275\u0275elementStart(0, "tr", 35)(1, "td", 39)(2, "div", 40)(3, "div", 41);
    i0.\u0275\u0275text(4);
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(5, "span");
    i0.\u0275\u0275text(6);
    i0.\u0275\u0275elementEnd()()();
    i0.\u0275\u0275elementStart(7, "td", 42);
    i0.\u0275\u0275text(8);
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(9, "td", 32)(10, "span", 43);
    i0.\u0275\u0275text(11);
    i0.\u0275\u0275elementEnd()();
    i0.\u0275\u0275elementStart(12, "td", 44);
    i0.\u0275\u0275text(13);
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(14, "td", 32)(15, "span", 45);
    i0.\u0275\u0275text(16);
    i0.\u0275\u0275elementEnd()();
    i0.\u0275\u0275elementStart(17, "td", 33)(18, "div", 46)(19, "button", 47);
    i0.\u0275\u0275listener("click", function UsersManagementComponent_For_79_Template_button_click_19_listener() {
      const u_r5 = i0.\u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.openEditUserModal(u_r5));
    });
    i0.\u0275\u0275text(20, " \u270F\uFE0F ");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(21, "button", 48);
    i0.\u0275\u0275listener("click", function UsersManagementComponent_For_79_Template_button_click_21_listener() {
      const u_r5 = i0.\u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.toggleUserStatus(u_r5.id));
    });
    i0.\u0275\u0275text(22);
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(23, "button", 49);
    i0.\u0275\u0275listener("click", function UsersManagementComponent_For_79_Template_button_click_23_listener() {
      const u_r5 = i0.\u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.userToDelete.set(u_r5));
    });
    i0.\u0275\u0275text(24, " \u{1F5D1}\uFE0F ");
    i0.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const u_r5 = ctx.$implicit;
    i0.\u0275\u0275advance(4);
    i0.\u0275\u0275textInterpolate1(" ", u_r5.name.slice(0, 2).toUpperCase(), " ");
    i0.\u0275\u0275advance(2);
    i0.\u0275\u0275textInterpolate(u_r5.name);
    i0.\u0275\u0275advance(2);
    i0.\u0275\u0275textInterpolate(u_r5.email);
    i0.\u0275\u0275advance(3);
    i0.\u0275\u0275textInterpolate1(" ", u_r5.role, " ");
    i0.\u0275\u0275advance(2);
    i0.\u0275\u0275textInterpolate(u_r5.lastLogin);
    i0.\u0275\u0275advance(2);
    i0.\u0275\u0275classProp("bg-[#E6F4EA]", u_r5.status === "Active")("text-[#137333]", u_r5.status === "Active")("bg-[#FCE8E6]", u_r5.status === "Disabled")("text-[#C5221F]", u_r5.status === "Disabled");
    i0.\u0275\u0275advance();
    i0.\u0275\u0275textInterpolate1(" ", u_r5.status, " ");
    i0.\u0275\u0275advance(5);
    i0.\u0275\u0275classProp("border-[#E5E7EB]", true)("text-[#DC2626]", u_r5.status === "Active")("hover:bg-[#FEF2F2]", u_r5.status === "Active")("text-[#16A34A]", u_r5.status === "Disabled")("hover:bg-[#F0FDF4]", u_r5.status === "Disabled");
    i0.\u0275\u0275property("title", u_r5.status === "Active" ? "Disable user" : "Activate user");
    i0.\u0275\u0275advance();
    i0.\u0275\u0275textInterpolate1(" ", u_r5.status === "Active" ? "\u{1F6AB}" : "\u2713", " ");
  }
}
function UsersManagementComponent_Conditional_80_Template(rf, ctx) {
  if (rf & 1) {
    i0.\u0275\u0275elementStart(0, "tr")(1, "td", 50);
    i0.\u0275\u0275text(2, " No admin users matching your filter criteria. ");
    i0.\u0275\u0275elementEnd()();
  }
}
function UsersManagementComponent_Conditional_81_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = i0.\u0275\u0275getCurrentView();
    i0.\u0275\u0275elementStart(0, "div", 36)(1, "div", 51)(2, "div", 52)(3, "h3", 53);
    i0.\u0275\u0275text(4);
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(5, "button", 54);
    i0.\u0275\u0275listener("click", function UsersManagementComponent_Conditional_81_Template_button_click_5_listener() {
      i0.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.userModalOpen.set(false));
    });
    i0.\u0275\u0275text(6, " \u2715 ");
    i0.\u0275\u0275elementEnd()();
    i0.\u0275\u0275elementStart(7, "form", 55);
    i0.\u0275\u0275listener("submit", function UsersManagementComponent_Conditional_81_Template_form_submit_7_listener($event) {
      i0.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.saveUser($event));
    });
    i0.\u0275\u0275elementStart(8, "div")(9, "label", 56);
    i0.\u0275\u0275text(10, " Full Name ");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(11, "input", 57);
    i0.\u0275\u0275listener("input", function UsersManagementComponent_Conditional_81_Template_input_input_11_listener($event) {
      i0.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.formName.set($event.target.value));
    });
    i0.\u0275\u0275elementEnd()();
    i0.\u0275\u0275elementStart(12, "div")(13, "label", 56);
    i0.\u0275\u0275text(14, " Email Address ");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(15, "input", 58);
    i0.\u0275\u0275listener("input", function UsersManagementComponent_Conditional_81_Template_input_input_15_listener($event) {
      i0.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.formEmail.set($event.target.value));
    });
    i0.\u0275\u0275elementEnd()();
    i0.\u0275\u0275elementStart(16, "div", 59)(17, "div")(18, "label", 56);
    i0.\u0275\u0275text(19, " Role ");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(20, "select", 60);
    i0.\u0275\u0275listener("change", function UsersManagementComponent_Conditional_81_Template_select_change_20_listener($event) {
      i0.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.formRole.set($event.target.value));
    });
    i0.\u0275\u0275elementStart(21, "option", 22);
    i0.\u0275\u0275text(22, "Super Admin");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(23, "option", 23);
    i0.\u0275\u0275text(24, "Content Manager");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(25, "option", 24);
    i0.\u0275\u0275text(26, "Sales/Lead Manager");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(27, "option", 25);
    i0.\u0275\u0275text(28, "Blog Manager");
    i0.\u0275\u0275elementEnd()()();
    i0.\u0275\u0275elementStart(29, "div")(30, "label", 56);
    i0.\u0275\u0275text(31, " Status ");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(32, "select", 60);
    i0.\u0275\u0275listener("change", function UsersManagementComponent_Conditional_81_Template_select_change_32_listener($event) {
      i0.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.formStatus.set($event.target.value));
    });
    i0.\u0275\u0275elementStart(33, "option", 61);
    i0.\u0275\u0275text(34, "Active");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(35, "option", 62);
    i0.\u0275\u0275text(36, "Disabled");
    i0.\u0275\u0275elementEnd()()()();
    i0.\u0275\u0275elementStart(37, "div", 63)(38, "button", 64);
    i0.\u0275\u0275listener("click", function UsersManagementComponent_Conditional_81_Template_button_click_38_listener() {
      i0.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.userModalOpen.set(false));
    });
    i0.\u0275\u0275text(39, " Cancel ");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(40, "button", 65);
    i0.\u0275\u0275text(41);
    i0.\u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = i0.\u0275\u0275nextContext();
    i0.\u0275\u0275advance(4);
    i0.\u0275\u0275textInterpolate1(" ", ctx_r1.editingUser() ? "Edit Admin User" : "Create Admin User", " ");
    i0.\u0275\u0275advance(7);
    i0.\u0275\u0275property("value", ctx_r1.formName());
    i0.\u0275\u0275advance(4);
    i0.\u0275\u0275property("value", ctx_r1.formEmail());
    i0.\u0275\u0275advance(5);
    i0.\u0275\u0275property("value", ctx_r1.formRole());
    i0.\u0275\u0275advance(12);
    i0.\u0275\u0275property("value", ctx_r1.formStatus());
    i0.\u0275\u0275advance(9);
    i0.\u0275\u0275textInterpolate1(" ", ctx_r1.editingUser() ? "Save Changes" : "Create User", " ");
  }
}
function UsersManagementComponent_Conditional_82_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = i0.\u0275\u0275getCurrentView();
    i0.\u0275\u0275elementStart(0, "div", 36)(1, "div", 66)(2, "div", 67)(3, "div", 68);
    i0.\u0275\u0275text(4, " \u{1F5D1}\uFE0F ");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(5, "div", 69)(6, "h3", 70);
    i0.\u0275\u0275text(7, "Delete Admin User");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(8, "p", 71);
    i0.\u0275\u0275text(9, " Are you sure you want to permanently remove ");
    i0.\u0275\u0275elementStart(10, "strong");
    i0.\u0275\u0275text(11);
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275text(12);
    i0.\u0275\u0275elementEnd()()();
    i0.\u0275\u0275elementStart(13, "div", 72)(14, "button", 73);
    i0.\u0275\u0275listener("click", function UsersManagementComponent_Conditional_82_Template_button_click_14_listener() {
      i0.\u0275\u0275restoreView(_r7);
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.userToDelete.set(null));
    });
    i0.\u0275\u0275text(15, " Cancel ");
    i0.\u0275\u0275elementEnd();
    i0.\u0275\u0275elementStart(16, "button", 74);
    i0.\u0275\u0275listener("click", function UsersManagementComponent_Conditional_82_Template_button_click_16_listener() {
      i0.\u0275\u0275restoreView(_r7);
      const ctx_r1 = i0.\u0275\u0275nextContext();
      return i0.\u0275\u0275resetView(ctx_r1.confirmDeleteUser());
    });
    i0.\u0275\u0275text(17, " Delete User ");
    i0.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = i0.\u0275\u0275nextContext();
    i0.\u0275\u0275advance(11);
    i0.\u0275\u0275textInterpolate(ctx_r1.userToDelete()?.name);
    i0.\u0275\u0275advance();
    i0.\u0275\u0275textInterpolate1(" (", ctx_r1.userToDelete()?.email, ") from platform admin users? ");
  }
}
var INITIAL_ADMIN_USERS = [
  {
    id: "usr-1",
    name: "Nigson Administrator",
    email: "admin@nigson.com",
    role: "Super Admin",
    lastLogin: "29 Sept 2026",
    status: "Active"
  },
  {
    id: "usr-2",
    name: "Ada Christopher",
    email: "ada.content@nigson.com",
    role: "Content Manager",
    lastLogin: "28 Sept 2026",
    status: "Active"
  },
  {
    id: "usr-3",
    name: "Segun Alabi",
    email: "segun.sales@nigson.com",
    role: "Sales/Lead Manager",
    lastLogin: "27 Sept 2026",
    status: "Active"
  },
  {
    id: "usr-4",
    name: "Ruth Ejike",
    email: "ruth.blog@nigson.com",
    role: "Blog Manager",
    lastLogin: "10 Sept 2026",
    status: "Disabled"
  }
];
var UsersManagementComponent = class _UsersManagementComponent {
  constructor() {
    this.users = signal(
      INITIAL_ADMIN_USERS,
      ...ngDevMode ? [{ debugName: "users" }] : (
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
    this.roleFilter = signal(
      "All roles",
      ...ngDevMode ? [{ debugName: "roleFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.userModalOpen = signal(
      false,
      ...ngDevMode ? [{ debugName: "userModalOpen" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.editingUser = signal(
      null,
      ...ngDevMode ? [{ debugName: "editingUser" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.userToDelete = signal(
      null,
      ...ngDevMode ? [{ debugName: "userToDelete" }] : (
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
    this.formName = signal(
      "",
      ...ngDevMode ? [{ debugName: "formName" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.formEmail = signal(
      "",
      ...ngDevMode ? [{ debugName: "formEmail" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.formRole = signal(
      "Super Admin",
      ...ngDevMode ? [{ debugName: "formRole" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.formStatus = signal(
      "Active",
      ...ngDevMode ? [{ debugName: "formStatus" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.totalUsersCount = computed(
      () => this.users().length,
      ...ngDevMode ? [{ debugName: "totalUsersCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.activeUsersCount = computed(
      () => this.users().filter((u) => u.status === "Active").length,
      ...ngDevMode ? [{ debugName: "activeUsersCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.disabledUsersCount = computed(
      () => this.users().filter((u) => u.status === "Disabled").length,
      ...ngDevMode ? [{ debugName: "disabledUsersCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredUsers = computed(
      () => {
        const q = this.searchQuery().toLowerCase().trim();
        const role = this.roleFilter();
        return this.users().filter((u) => {
          const matchesRole = role === "All roles" || u.role === role;
          const matchesSearch = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
          return matchesRole && matchesSearch;
        });
      },
      ...ngDevMode ? [{ debugName: "filteredUsers" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  onSearchInput(event) {
    const val = event.target.value;
    this.searchQuery.set(val);
  }
  onRoleFilterChange(event) {
    const val = event.target.value;
    this.roleFilter.set(val);
  }
  openCreateUserModal() {
    this.editingUser.set(null);
    this.formName.set("");
    this.formEmail.set("");
    this.formRole.set("Content Manager");
    this.formStatus.set("Active");
    this.userModalOpen.set(true);
  }
  openEditUserModal(user) {
    this.editingUser.set(user);
    this.formName.set(user.name);
    this.formEmail.set(user.email);
    this.formRole.set(user.role);
    this.formStatus.set(user.status);
    this.userModalOpen.set(true);
  }
  saveUser(event) {
    event.preventDefault();
    const name = this.formName().trim();
    const email = this.formEmail().trim();
    if (!name || !email)
      return;
    const currentEditing = this.editingUser();
    if (currentEditing) {
      this.users.update((prev) => prev.map((u) => u.id === currentEditing.id ? __spreadProps(__spreadValues({}, u), {
        name,
        email,
        role: this.formRole(),
        status: this.formStatus()
      }) : u));
      this.showToast(`User ${name} updated successfully!`);
    } else {
      const newUser = {
        id: `usr-${Date.now()}`,
        name,
        email,
        role: this.formRole(),
        lastLogin: "Never",
        status: this.formStatus()
      };
      this.users.update((prev) => [newUser, ...prev]);
      this.showToast(`Admin user ${name} created successfully!`);
    }
    this.userModalOpen.set(false);
  }
  toggleUserStatus(id) {
    this.users.update((prev) => prev.map((u) => {
      if (u.id === id) {
        const newStatus = u.status === "Active" ? "Disabled" : "Active";
        this.showToast(`User ${u.name} status updated to ${newStatus}.`);
        return __spreadProps(__spreadValues({}, u), { status: newStatus });
      }
      return u;
    }));
  }
  confirmDeleteUser() {
    const target = this.userToDelete();
    if (!target)
      return;
    this.users.update((prev) => prev.filter((u) => u.id !== target.id));
    this.showToast(`Admin user ${target.name} has been permanently deleted.`);
    this.userToDelete.set(null);
  }
  showToast(msg) {
    this.toastMessage.set(msg);
    setTimeout(() => {
      this.toastMessage.set("");
    }, 3500);
  }
  static {
    this.\u0275fac = function UsersManagementComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UsersManagementComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({ type: _UsersManagementComponent, selectors: [["app-users-management"]], decls: 83, vars: 10, consts: [[1, "admin-view-wrap"], [1, "flex", "flex-col", "sm:flex-row", "sm:items-center", "sm:justify-between", "gap-4", "mb-6"], [1, "admin-view-eyebrow"], [1, "text-2xl", "sm:text-3xl", "font-bold", "text-[#111827]", "tracking-tight"], [1, "text-sm", "text-[#6B7280]", "mt-1"], ["type", "button", 1, "bg-[#5F0819]", "hover:bg-[#430612]", "text-white", "px-5", "py-2.5", "rounded-full", "font-semibold", "text-sm", "shadow-sm", "inline-flex", "items-center", "gap-1.5", "transition-colors", "self-start", "sm:self-auto", "cursor-pointer", 3, "click"], [1, "mb-6", "p-4", "rounded-xl", "bg-emerald-50", "border", "border-emerald-200", "text-emerald-800", "text-sm", "font-medium", "flex", "items-center", "justify-between", "animate-in", "fade-in"], [1, "grid", "grid-cols-1", "sm:grid-cols-3", "gap-5", "mb-6"], [1, "bg-white", "rounded-2xl", "border", "border-[#E5E7EB]", "p-5", "shadow-xs"], [1, "text-[11px]", "font-bold", "tracking-wider", "text-[#6B7280]", "uppercase", "block"], [1, "text-3xl", "font-extrabold", "text-[#111827]", "mt-3"], [1, "text-xs", "text-[#6B7280]", "mt-1", "block"], [1, "text-3xl", "font-extrabold", "text-[#059669]", "mt-3"], [1, "text-3xl", "font-extrabold", "text-[#DC2626]", "mt-3"], [1, "flex", "flex-wrap", "items-center", "gap-3", "mb-6"], [1, "relative", "flex-1", "min-w-[240px]", "max-w-sm"], [1, "absolute", "left-3.5", "top-1/2", "-translate-y-1/2", "text-[#9CA3AF]"], ["type", "text", "placeholder", "Search admin users by name or email...", 1, "w-full", "pl-9", "pr-8", "py-2", "bg-white", "rounded-xl", "border", "border-[#E5E7EB]", "text-sm", "text-[#111827]", "placeholder-[#9CA3AF]", "focus:outline-none", "focus:border-[#5F0819]", "shadow-xs", 3, "input", "value"], ["type", "button", 1, "absolute", "right-2.5", "top-1/2", "-translate-y-1/2", "text-[#9CA3AF]", "hover:text-[#111827]", "cursor-pointer"], [1, "relative"], [1, "appearance-none", "bg-white", "border", "border-[#E5E7EB]", "rounded-xl", "px-4", "py-2", "pr-9", "text-sm", "font-medium", "text-[#374151]", "hover:border-[#D1D5DB]", "focus:outline-none", "focus:border-[#5F0819]", "shadow-xs", "cursor-pointer", 3, "change", "value"], ["value", "All roles"], ["value", "Super Admin"], ["value", "Content Manager"], ["value", "Sales/Lead Manager"], ["value", "Blog Manager"], [1, "pointer-events-none", "absolute", "right-3", "top-1/2", "-translate-y-1/2", "text-[#6B7280]"], ["routerLink", "/admin/roles", 1, "border", "border-[#E5E7EB]", "bg-white", "hover:bg-[#FAF8F5]", "text-[#111827]", "px-4", "py-2", "rounded-xl", "text-sm", "font-semibold", "shadow-2xs", "transition-colors", "inline-flex", "items-center", "gap-1.5", "ml-auto"], [1, "bg-white", "rounded-2xl", "border", "border-[#E5E7EB]", "shadow-xs", "overflow-hidden"], [1, "overflow-x-auto"], [1, "w-full", "text-left", "border-collapse"], [1, "border-b", "border-[#F3F4F6]", "text-[11px]", "font-bold", "uppercase", "text-[#6B7280]", "tracking-wider"], [1, "py-4", "px-6"], [1, "py-4", "px-6", "text-right"], [1, "divide-y", "divide-[#F3F4F6]", "text-sm"], [1, "hover:bg-[#FAF8F5]/60", "transition-colors"], [1, "fixed", "inset-0", "z-50", "bg-black/60", "backdrop-blur-xs", "flex", "items-center", "justify-center", "p-4", "animate-in", "fade-in", "duration-150"], ["type", "button", 1, "text-emerald-600", "hover:text-emerald-900", "font-bold", 3, "click"], ["type", "button", 1, "absolute", "right-2.5", "top-1/2", "-translate-y-1/2", "text-[#9CA3AF]", "hover:text-[#111827]", "cursor-pointer", 3, "click"], [1, "py-4", "px-6", "font-bold", "text-[#111827]"], [1, "flex", "items-center", "gap-3"], [1, "w-8", "h-8", "rounded-full", "bg-[#5F0819]/10", "text-[#5F0819]", "font-bold", "text-xs", "flex", "items-center", "justify-center", "shrink-0"], [1, "py-4", "px-6", "text-[#4B5563]", "font-mono", "text-xs"], [1, "inline-block", "px-3", "py-1", "rounded-full", "text-xs", "font-semibold", "bg-[#FAF7F2]", "border", "border-[#E6E1DA]", "text-[#4A4440]"], [1, "py-4", "px-6", "text-[#6B7280]", "text-xs"], [1, "inline-block", "px-3", "py-1", "rounded-full", "text-xs", "font-semibold"], [1, "inline-flex", "items-center", "justify-end", "gap-1.5"], ["type", "button", "title", "Edit user", 1, "w-8", "h-8", "rounded-lg", "border", "border-[#E5E7EB]", "text-[#6B7280]", "hover:text-[#111827]", "hover:border-[#D1D5DB]", "hover:bg-[#F9FAFB]", "flex", "items-center", "justify-center", "transition-all", "cursor-pointer", "shadow-2xs", 3, "click"], ["type", "button", 1, "w-8", "h-8", "rounded-lg", "border", "flex", "items-center", "justify-center", "transition-all", "cursor-pointer", "shadow-2xs", 3, "click", "title"], ["type", "button", "title", "Delete user", 1, "w-8", "h-8", "rounded-lg", "border", "border-[#E5E7EB]", "text-[#DC2626]", "hover:bg-[#FEF2F2]", "hover:border-[#FECACA]", "flex", "items-center", "justify-center", "transition-all", "cursor-pointer", "shadow-2xs", 3, "click"], ["colSpan", "6", 1, "py-12", "text-center", "text-[#9CA3AF]"], [1, "bg-white", "border", "border-[#E5E7EB]", "rounded-2xl", "max-w-lg", "w-full", "p-6", "shadow-2xl", "space-y-5"], [1, "flex", "items-center", "justify-between", "pb-3", "border-b", "border-[#F3F4F6]"], [1, "text-lg", "font-bold", "text-[#111827]"], ["type", "button", 1, "w-8", "h-8", "rounded-full", "border", "border-[#E5E7EB]", "flex", "items-center", "justify-center", "text-[#9CA3AF]", "hover:text-[#111827]", "cursor-pointer", 3, "click"], [1, "space-y-4", 3, "submit"], [1, "block", "text-xs", "font-bold", "text-[#374151]", "uppercase", "tracking-wider", "mb-1.5"], ["type", "text", "required", "", "placeholder", "e.g. Segun Alabi", 1, "w-full", "px-3.5", "py-2.5", "bg-white", "border", "border-[#D1D5DB]", "rounded-xl", "text-sm", "text-[#111827]", "focus:outline-none", "focus:border-[#5F0819]", 3, "input", "value"], ["type", "email", "required", "", "placeholder", "e.g. user@xyraa.com", 1, "w-full", "px-3.5", "py-2.5", "bg-white", "border", "border-[#D1D5DB]", "rounded-xl", "text-sm", "text-[#111827]", "focus:outline-none", "focus:border-[#5F0819]", 3, "input", "value"], [1, "grid", "grid-cols-2", "gap-4"], [1, "w-full", "px-3.5", "py-2.5", "bg-white", "border", "border-[#D1D5DB]", "rounded-xl", "text-sm", "text-[#111827]", "focus:outline-none", "focus:border-[#5F0819]", 3, "change", "value"], ["value", "Active"], ["value", "Disabled"], [1, "flex", "justify-end", "gap-2.5", "pt-4", "border-t", "border-[#F3F4F6]"], ["type", "button", 1, "border", "border-[#D1D5DB]", "hover:bg-[#FAF8F5]", "text-xs", "font-semibold", "px-4", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", 3, "click"], ["type", "submit", 1, "bg-[#5F0819]", "hover:bg-[#430612]", "text-white", "px-5", "py-2", "rounded-xl", "font-semibold", "text-xs", "shadow-sm", "transition-colors", "cursor-pointer"], [1, "bg-[#FAF7F2]", "border", "border-[#D8CFC4]", "rounded-2xl", "max-w-md", "w-full", "p-6", "shadow-2xl", "space-y-4"], [1, "flex", "items-start", "gap-3"], [1, "w-10", "h-10", "rounded-full", "bg-red-100", "text-red-700", "flex", "items-center", "justify-center", "shrink-0"], [1, "flex-1"], [1, "text-base", "font-bold", "text-[#2C2623]"], [1, "text-xs", "text-[#6E645E]", "mt-1", "leading-relaxed"], [1, "flex", "justify-end", "gap-2", "pt-2", "border-t", "border-[#E8E2D9]"], ["type", "button", 1, "border", "border-[#D1D5DB]", "hover:bg-white", "text-xs", "font-semibold", "px-4", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", 3, "click"], ["type", "button", 1, "bg-red-600", "hover:bg-red-700", "text-white", "text-xs", "font-semibold", "px-4", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", 3, "click"]], template: function UsersManagementComponent_Template(rf, ctx) {
      if (rf & 1) {
        i0.\u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "span", 2);
        i0.\u0275\u0275text(4, "SYSTEM ADMINISTRATION");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(5, "h1", 3);
        i0.\u0275\u0275text(6, "Admin Users");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(7, "p", 4);
        i0.\u0275\u0275text(8, " Team members with privileged access to the XYRAA Admin Portal ");
        i0.\u0275\u0275elementEnd()();
        i0.\u0275\u0275elementStart(9, "button", 5);
        i0.\u0275\u0275listener("click", function UsersManagementComponent_Template_button_click_9_listener() {
          return ctx.openCreateUserModal();
        });
        i0.\u0275\u0275elementStart(10, "span");
        i0.\u0275\u0275text(11, "+");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275text(12, " Create admin user ");
        i0.\u0275\u0275elementEnd()();
        i0.\u0275\u0275conditionalCreate(13, UsersManagementComponent_Conditional_13_Template, 5, 1, "div", 6);
        i0.\u0275\u0275elementStart(14, "div", 7)(15, "div", 8)(16, "span", 9);
        i0.\u0275\u0275text(17, " ADMIN USERS ");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(18, "div", 10);
        i0.\u0275\u0275text(19);
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(20, "span", 11);
        i0.\u0275\u0275text(21, "Full and scoped access seats");
        i0.\u0275\u0275elementEnd()();
        i0.\u0275\u0275elementStart(22, "div", 8)(23, "span", 9);
        i0.\u0275\u0275text(24, " ACTIVE ");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(25, "div", 12);
        i0.\u0275\u0275text(26);
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(27, "span", 11);
        i0.\u0275\u0275text(28, "Operational credentials");
        i0.\u0275\u0275elementEnd()();
        i0.\u0275\u0275elementStart(29, "div", 8)(30, "span", 9);
        i0.\u0275\u0275text(31, " DISABLED ");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(32, "div", 13);
        i0.\u0275\u0275text(33);
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(34, "span", 11);
        i0.\u0275\u0275text(35, "Revoked or dormant accounts");
        i0.\u0275\u0275elementEnd()()();
        i0.\u0275\u0275elementStart(36, "div", 14)(37, "div", 15)(38, "span", 16);
        i0.\u0275\u0275text(39, "\u{1F50D}");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(40, "input", 17);
        i0.\u0275\u0275listener("input", function UsersManagementComponent_Template_input_input_40_listener($event) {
          return ctx.onSearchInput($event);
        });
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275conditionalCreate(41, UsersManagementComponent_Conditional_41_Template, 2, 0, "button", 18);
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(42, "div", 19)(43, "select", 20);
        i0.\u0275\u0275listener("change", function UsersManagementComponent_Template_select_change_43_listener($event) {
          return ctx.onRoleFilterChange($event);
        });
        i0.\u0275\u0275elementStart(44, "option", 21);
        i0.\u0275\u0275text(45, "All roles");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(46, "option", 22);
        i0.\u0275\u0275text(47, "Super Admin");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(48, "option", 23);
        i0.\u0275\u0275text(49, "Content Manager");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(50, "option", 24);
        i0.\u0275\u0275text(51, "Sales/Lead Manager");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(52, "option", 25);
        i0.\u0275\u0275text(53, "Blog Manager");
        i0.\u0275\u0275elementEnd()();
        i0.\u0275\u0275elementStart(54, "span", 26);
        i0.\u0275\u0275text(55, "\u25BC");
        i0.\u0275\u0275elementEnd()();
        i0.\u0275\u0275elementStart(56, "a", 27)(57, "span");
        i0.\u0275\u0275text(58, "\u{1F6E1}\uFE0F");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275text(59, " Manage Roles & Permissions \u2192 ");
        i0.\u0275\u0275elementEnd()();
        i0.\u0275\u0275elementStart(60, "div", 28)(61, "div", 29)(62, "table", 30)(63, "thead")(64, "tr", 31)(65, "th", 32);
        i0.\u0275\u0275text(66, "NAME");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(67, "th", 32);
        i0.\u0275\u0275text(68, "EMAIL");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(69, "th", 32);
        i0.\u0275\u0275text(70, "ROLE");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(71, "th", 32);
        i0.\u0275\u0275text(72, "LAST LOGIN");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(73, "th", 32);
        i0.\u0275\u0275text(74, "STATUS");
        i0.\u0275\u0275elementEnd();
        i0.\u0275\u0275elementStart(75, "th", 33);
        i0.\u0275\u0275text(76, "ACTIONS");
        i0.\u0275\u0275elementEnd()()();
        i0.\u0275\u0275elementStart(77, "tbody", 34);
        i0.\u0275\u0275repeaterCreate(78, UsersManagementComponent_For_79_Template, 25, 26, "tr", 35, _forTrack0);
        i0.\u0275\u0275conditionalCreate(80, UsersManagementComponent_Conditional_80_Template, 3, 0, "tr");
        i0.\u0275\u0275elementEnd()()()();
        i0.\u0275\u0275conditionalCreate(81, UsersManagementComponent_Conditional_81_Template, 42, 6, "div", 36);
        i0.\u0275\u0275conditionalCreate(82, UsersManagementComponent_Conditional_82_Template, 18, 2, "div", 36);
        i0.\u0275\u0275elementEnd();
      }
      if (rf & 2) {
        i0.\u0275\u0275advance(13);
        i0.\u0275\u0275conditional(ctx.toastMessage() ? 13 : -1);
        i0.\u0275\u0275advance(6);
        i0.\u0275\u0275textInterpolate1(" ", ctx.totalUsersCount(), " ");
        i0.\u0275\u0275advance(7);
        i0.\u0275\u0275textInterpolate1(" ", ctx.activeUsersCount(), " ");
        i0.\u0275\u0275advance(7);
        i0.\u0275\u0275textInterpolate1(" ", ctx.disabledUsersCount(), " ");
        i0.\u0275\u0275advance(7);
        i0.\u0275\u0275property("value", ctx.searchQuery());
        i0.\u0275\u0275advance();
        i0.\u0275\u0275conditional(ctx.searchQuery() ? 41 : -1);
        i0.\u0275\u0275advance(2);
        i0.\u0275\u0275property("value", ctx.roleFilter());
        i0.\u0275\u0275advance(35);
        i0.\u0275\u0275repeater(ctx.filteredUsers());
        i0.\u0275\u0275advance(2);
        i0.\u0275\u0275conditional(ctx.filteredUsers().length === 0 ? 80 : -1);
        i0.\u0275\u0275advance();
        i0.\u0275\u0275conditional(ctx.userModalOpen() ? 81 : -1);
        i0.\u0275\u0275advance();
        i0.\u0275\u0275conditional(ctx.userToDelete() ? 82 : -1);
      }
    }, dependencies: [CommonModule, RouterModule, i1.RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(UsersManagementComponent, [{
    type: Component,
    args: [{ selector: "app-users-management", standalone: true, imports: [CommonModule, RouterModule], template: `<div class="admin-view-wrap">
  <!-- Header -->
  <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
    <div>
      <span class="admin-view-eyebrow">SYSTEM ADMINISTRATION</span>
      <h1 class="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight">Admin Users</h1>
      <p class="text-sm text-[#6B7280] mt-1">
        Team members with privileged access to the XYRAA Admin Portal
      </p>
    </div>
    <button
      type="button"
      (click)="openCreateUserModal()"
      class="bg-[#5F0819] hover:bg-[#430612] text-white px-5 py-2.5 rounded-full font-semibold text-sm shadow-sm inline-flex items-center gap-1.5 transition-colors self-start sm:self-auto cursor-pointer"
    >
      <span>+</span> Create admin user
    </button>
  </div>

  @if (toastMessage()) {
    <div class="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center justify-between animate-in fade-in">
      <span>{{ toastMessage() }}</span>
      <button type="button" (click)="toastMessage.set('')" class="text-emerald-600 hover:text-emerald-900 font-bold">\u2715</button>
    </div>
  }

  <!-- 3 Metric Cards -->
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs">
      <span class="text-[11px] font-bold tracking-wider text-[#6B7280] uppercase block">
        ADMIN USERS
      </span>
      <div class="text-3xl font-extrabold text-[#111827] mt-3">
        {{ totalUsersCount() }}
      </div>
      <span class="text-xs text-[#6B7280] mt-1 block">Full and scoped access seats</span>
    </div>

    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs">
      <span class="text-[11px] font-bold tracking-wider text-[#6B7280] uppercase block">
        ACTIVE
      </span>
      <div class="text-3xl font-extrabold text-[#059669] mt-3">
        {{ activeUsersCount() }}
      </div>
      <span class="text-xs text-[#6B7280] mt-1 block">Operational credentials</span>
    </div>

    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs">
      <span class="text-[11px] font-bold tracking-wider text-[#6B7280] uppercase block">
        DISABLED
      </span>
      <div class="text-3xl font-extrabold text-[#DC2626] mt-3">
        {{ disabledUsersCount() }}
      </div>
      <span class="text-xs text-[#6B7280] mt-1 block">Revoked or dormant accounts</span>
    </div>
  </div>

  <!-- Search & Role Filter Bar -->
  <div class="flex flex-wrap items-center gap-3 mb-6">
    <div class="relative flex-1 min-w-[240px] max-w-sm">
      <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]">\u{1F50D}</span>
      <input
        type="text"
        placeholder="Search admin users by name or email..."
        [value]="searchQuery()"
        (input)="onSearchInput($event)"
        class="w-full pl-9 pr-8 py-2 bg-white rounded-xl border border-[#E5E7EB] text-sm text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:border-[#5F0819] shadow-xs"
      />
      @if (searchQuery()) {
        <button
          type="button"
          (click)="searchQuery.set('')"
          class="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#111827] cursor-pointer"
        >
          \u2715
        </button>
      }
    </div>

    <div class="relative">
      <select
        [value]="roleFilter()"
        (change)="onRoleFilterChange($event)"
        class="appearance-none bg-white border border-[#E5E7EB] rounded-xl px-4 py-2 pr-9 text-sm font-medium text-[#374151] hover:border-[#D1D5DB] focus:outline-none focus:border-[#5F0819] shadow-xs cursor-pointer"
      >
        <option value="All roles">All roles</option>
        <option value="Super Admin">Super Admin</option>
        <option value="Content Manager">Content Manager</option>
        <option value="Sales/Lead Manager">Sales/Lead Manager</option>
        <option value="Blog Manager">Blog Manager</option>
      </select>
      <span class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280]">\u25BC</span>
    </div>

    <a
      routerLink="/admin/roles"
      class="border border-[#E5E7EB] bg-white hover:bg-[#FAF8F5] text-[#111827] px-4 py-2 rounded-xl text-sm font-semibold shadow-2xs transition-colors inline-flex items-center gap-1.5 ml-auto"
    >
      <span>\u{1F6E1}\uFE0F</span> Manage Roles & Permissions \u2192
    </a>
  </div>

  <!-- Table Card -->
  <div class="bg-white rounded-2xl border border-[#E5E7EB] shadow-xs overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="border-b border-[#F3F4F6] text-[11px] font-bold uppercase text-[#6B7280] tracking-wider">
            <th class="py-4 px-6">NAME</th>
            <th class="py-4 px-6">EMAIL</th>
            <th class="py-4 px-6">ROLE</th>
            <th class="py-4 px-6">LAST LOGIN</th>
            <th class="py-4 px-6">STATUS</th>
            <th class="py-4 px-6 text-right">ACTIONS</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[#F3F4F6] text-sm">
          @for (u of filteredUsers(); track u.id) {
            <tr class="hover:bg-[#FAF8F5]/60 transition-colors">
              <td class="py-4 px-6 font-bold text-[#111827]">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-full bg-[#5F0819]/10 text-[#5F0819] font-bold text-xs flex items-center justify-center shrink-0">
                    {{ u.name.slice(0, 2).toUpperCase() }}
                  </div>
                  <span>{{ u.name }}</span>
                </div>
              </td>
              <td class="py-4 px-6 text-[#4B5563] font-mono text-xs">{{ u.email }}</td>
              <td class="py-4 px-6">
                <span class="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#FAF7F2] border border-[#E6E1DA] text-[#4A4440]">
                  {{ u.role }}
                </span>
              </td>
              <td class="py-4 px-6 text-[#6B7280] text-xs">{{ u.lastLogin }}</td>
              <td class="py-4 px-6">
                <span
                  class="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                  [class.bg-[#E6F4EA]]="u.status === 'Active'"
                  [class.text-[#137333]]="u.status === 'Active'"
                  [class.bg-[#FCE8E6]]="u.status === 'Disabled'"
                  [class.text-[#C5221F]]="u.status === 'Disabled'"
                >
                  {{ u.status }}
                </span>
              </td>
              <td class="py-4 px-6 text-right">
                <div class="inline-flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    (click)="openEditUserModal(u)"
                    class="w-8 h-8 rounded-lg border border-[#E5E7EB] text-[#6B7280] hover:text-[#111827] hover:border-[#D1D5DB] hover:bg-[#F9FAFB] flex items-center justify-center transition-all cursor-pointer shadow-2xs"
                    title="Edit user"
                  >
                    \u270F\uFE0F
                  </button>
                  <button
                    type="button"
                    (click)="toggleUserStatus(u.id)"
                    class="w-8 h-8 rounded-lg border flex items-center justify-center transition-all cursor-pointer shadow-2xs"
                    [class.border-[#E5E7EB]]="true"
                    [class.text-[#DC2626]]="u.status === 'Active'"
                    [class.hover:bg-[#FEF2F2]]="u.status === 'Active'"
                    [class.text-[#16A34A]]="u.status === 'Disabled'"
                    [class.hover:bg-[#F0FDF4]]="u.status === 'Disabled'"
                    [title]="u.status === 'Active' ? 'Disable user' : 'Activate user'"
                  >
                    {{ u.status === 'Active' ? '\u{1F6AB}' : '\u2713' }}
                  </button>
                  <button
                    type="button"
                    (click)="userToDelete.set(u)"
                    class="w-8 h-8 rounded-lg border border-[#E5E7EB] text-[#DC2626] hover:bg-[#FEF2F2] hover:border-[#FECACA] flex items-center justify-center transition-all cursor-pointer shadow-2xs"
                    title="Delete user"
                  >
                    \u{1F5D1}\uFE0F
                  </button>
                </div>
              </td>
            </tr>
          }
          @if (filteredUsers().length === 0) {
            <tr>
              <td colSpan="6" class="py-12 text-center text-[#9CA3AF]">
                No admin users matching your filter criteria.
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  </div>

  <!-- Create / Edit Admin User Modal -->
  @if (userModalOpen()) {
    <div class="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div class="bg-white border border-[#E5E7EB] rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5">
        <div class="flex items-center justify-between pb-3 border-b border-[#F3F4F6]">
          <h3 class="text-lg font-bold text-[#111827]">
            {{ editingUser() ? "Edit Admin User" : "Create Admin User" }}
          </h3>
          <button
            type="button"
            (click)="userModalOpen.set(false)"
            class="w-8 h-8 rounded-full border border-[#E5E7EB] flex items-center justify-center text-[#9CA3AF] hover:text-[#111827] cursor-pointer"
          >
            \u2715
          </button>
        </div>

        <form (submit)="saveUser($event)" class="space-y-4">
          <div>
            <label class="block text-xs font-bold text-[#374151] uppercase tracking-wider mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Segun Alabi"
              [value]="formName()"
              (input)="formName.set($any($event.target).value)"
              class="w-full px-3.5 py-2.5 bg-white border border-[#D1D5DB] rounded-xl text-sm text-[#111827] focus:outline-none focus:border-[#5F0819]"
            />
          </div>

          <div>
            <label class="block text-xs font-bold text-[#374151] uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              placeholder="e.g. user@xyraa.com"
              [value]="formEmail()"
              (input)="formEmail.set($any($event.target).value)"
              class="w-full px-3.5 py-2.5 bg-white border border-[#D1D5DB] rounded-xl text-sm text-[#111827] focus:outline-none focus:border-[#5F0819]"
            />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-bold text-[#374151] uppercase tracking-wider mb-1.5">
                Role
              </label>
              <select
                [value]="formRole()"
                (change)="formRole.set($any($event.target).value)"
                class="w-full px-3.5 py-2.5 bg-white border border-[#D1D5DB] rounded-xl text-sm text-[#111827] focus:outline-none focus:border-[#5F0819]"
              >
                <option value="Super Admin">Super Admin</option>
                <option value="Content Manager">Content Manager</option>
                <option value="Sales/Lead Manager">Sales/Lead Manager</option>
                <option value="Blog Manager">Blog Manager</option>
              </select>
            </div>

            <div>
              <label class="block text-xs font-bold text-[#374151] uppercase tracking-wider mb-1.5">
                Status
              </label>
              <select
                [value]="formStatus()"
                (change)="formStatus.set($any($event.target).value)"
                class="w-full px-3.5 py-2.5 bg-white border border-[#D1D5DB] rounded-xl text-sm text-[#111827] focus:outline-none focus:border-[#5F0819]"
              >
                <option value="Active">Active</option>
                <option value="Disabled">Disabled</option>
              </select>
            </div>
          </div>

          <div class="flex justify-end gap-2.5 pt-4 border-t border-[#F3F4F6]">
            <button
              type="button"
              (click)="userModalOpen.set(false)"
              class="border border-[#D1D5DB] hover:bg-[#FAF8F5] text-xs font-semibold px-4 py-2 rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="bg-[#5F0819] hover:bg-[#430612] text-white px-5 py-2 rounded-xl font-semibold text-xs shadow-sm transition-colors cursor-pointer"
            >
              {{ editingUser() ? "Save Changes" : "Create User" }}
            </button>
          </div>
        </form>
      </div>
    </div>
  }

  <!-- Delete Admin User Confirmation Modal -->
  @if (userToDelete()) {
    <div class="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div class="bg-[#FAF7F2] border border-[#D8CFC4] rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-full bg-red-100 text-red-700 flex items-center justify-center shrink-0">
            \u{1F5D1}\uFE0F
          </div>
          <div class="flex-1">
            <h3 class="text-base font-bold text-[#2C2623]">Delete Admin User</h3>
            <p class="text-xs text-[#6E645E] mt-1 leading-relaxed">
              Are you sure you want to permanently remove <strong>{{ userToDelete()?.name }}</strong> ({{ userToDelete()?.email }}) from platform admin users?
            </p>
          </div>
        </div>

        <div class="flex justify-end gap-2 pt-2 border-t border-[#E8E2D9]">
          <button
            type="button"
            (click)="userToDelete.set(null)"
            class="border border-[#D1D5DB] hover:bg-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            (click)="confirmDeleteUser()"
            class="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors cursor-pointer"
          >
            Delete User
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
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassDebugInfo(UsersManagementComponent, { className: "UsersManagementComponent", filePath: "projects/admin-users/src/app/users/users.component.ts", lineNumber: 55 });
})();

// projects/admin-users/src/app/roles/roles.component.ts
import { Component as Component2, signal as signal2 } from "@angular/core";
import { CommonModule as CommonModule2 } from "@angular/common";
import { RouterModule as RouterModule2 } from "@angular/router";
import * as i02 from "@angular/core";
import * as i12 from "@angular/router";
var _forTrack02 = ($index, $item) => $item.id;
function RolesComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 8)(1, "span");
    i02.\u0275\u0275text(2);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "button", 12);
    i02.\u0275\u0275listener("click", function RolesComponent_Conditional_18_Template_button_click_3_listener() {
      i02.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.toastMessage.set(""));
    });
    i02.\u0275\u0275text(4, "\u2715");
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r1.toastMessage());
  }
}
function RolesComponent_For_21_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "span", 17);
    i02.\u0275\u0275text(1, "System Role");
    i02.\u0275\u0275elementEnd();
  }
}
function RolesComponent_For_21_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "button", 25);
    i02.\u0275\u0275listener("click", function RolesComponent_For_21_Conditional_10_Template_button_click_0_listener() {
      i02.\u0275\u0275restoreView(_r4);
      const role_r5 = i02.\u0275\u0275nextContext().$implicit;
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.roleToDelete.set(role_r5));
    });
    i02.\u0275\u0275text(1, " \u{1F5D1}\uFE0F ");
    i02.\u0275\u0275elementEnd();
  }
}
function RolesComponent_For_21_For_15_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "span", 21);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const perm_r6 = ctx.$implicit;
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", perm_r6, " ");
  }
}
function RolesComponent_For_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 10)(1, "div")(2, "div", 13)(3, "div", 14)(4, "div", 15);
    i02.\u0275\u0275text(5, " \u{1F6E1}\uFE0F ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(6, "div")(7, "h3", 16);
    i02.\u0275\u0275text(8);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275conditionalCreate(9, RolesComponent_For_21_Conditional_9_Template, 2, 0, "span", 17);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275conditionalCreate(10, RolesComponent_For_21_Conditional_10_Template, 2, 0, "button", 18);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(11, "p", 19);
    i02.\u0275\u0275text(12);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(13, "div", 20);
    i02.\u0275\u0275repeaterCreate(14, RolesComponent_For_21_For_15_Template, 2, 1, "span", 21, i02.\u0275\u0275repeaterTrackByIdentity);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(16, "div", 22)(17, "button", 23);
    i02.\u0275\u0275listener("click", function RolesComponent_For_21_Template_button_click_17_listener() {
      const role_r5 = i02.\u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.openEditPermissions(role_r5));
    });
    i02.\u0275\u0275text(18, " Edit permissions ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(19, "span", 24);
    i02.\u0275\u0275text(20);
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const role_r5 = ctx.$implicit;
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(8);
    i02.\u0275\u0275textInterpolate(role_r5.name);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(role_r5.isSystem ? 9 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(!role_r5.isSystem ? 10 : -1);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate3(" ", role_r5.assignedCount, " admin user", role_r5.assignedCount === 1 ? "" : "s", " assigned \xB7 ", role_r5.permissions.length, " permissions granted ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275repeater(role_r5.permissions);
    i02.\u0275\u0275advance(6);
    i02.\u0275\u0275textInterpolate2(" ", role_r5.permissions.length, "/", ctx_r1.ALL_SYSTEM_SECTIONS.length, " sections ");
  }
}
function RolesComponent_Conditional_22_For_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "button", 41);
    i02.\u0275\u0275listener("click", function RolesComponent_Conditional_22_For_22_Template_button_click_0_listener() {
      const sec_r9 = i02.\u0275\u0275restoreView(_r8).$implicit;
      const ctx_r1 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r1.togglePermission(sec_r9));
    });
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sec_r9 = ctx.$implicit;
    const ctx_r1 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275classProp("bg-[#5F0819]", ctx_r1.isPermissionSelected(sec_r9))("text-[#FAF7F2]", ctx_r1.isPermissionSelected(sec_r9))("border-[#5F0819]", ctx_r1.isPermissionSelected(sec_r9))("shadow-xs]", ctx_r1.isPermissionSelected(sec_r9))("bg-[#FAF7F2]", !ctx_r1.isPermissionSelected(sec_r9))("text-[#4A4440]", !ctx_r1.isPermissionSelected(sec_r9))("border-[#E6E1DA]", !ctx_r1.isPermissionSelected(sec_r9));
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate2(" ", ctx_r1.isPermissionSelected(sec_r9) ? "\u2713 " : "+ ", "", sec_r9, " ");
  }
}
function RolesComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 11)(1, "div", 26)(2, "div", 27)(3, "div", 28)(4, "div", 29);
    i02.\u0275\u0275text(5, " \u{1F6E1}\uFE0F ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(6, "h3", 30);
    i02.\u0275\u0275text(7, "Create New Role");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(8, "button", 31);
    i02.\u0275\u0275listener("click", function RolesComponent_Conditional_22_Template_button_click_8_listener() {
      i02.\u0275\u0275restoreView(_r7);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.createRoleModalOpen.set(false));
    });
    i02.\u0275\u0275text(9, " \u2715 ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(10, "form", 32);
    i02.\u0275\u0275listener("submit", function RolesComponent_Conditional_22_Template_form_submit_10_listener($event) {
      i02.\u0275\u0275restoreView(_r7);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.saveNewRole($event));
    });
    i02.\u0275\u0275elementStart(11, "div")(12, "label", 33);
    i02.\u0275\u0275text(13, " Role Name ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(14, "input", 34);
    i02.\u0275\u0275listener("input", function RolesComponent_Conditional_22_Template_input_input_14_listener($event) {
      i02.\u0275\u0275restoreView(_r7);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.newRoleName.set($event.target.value));
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(15, "div")(16, "label", 33);
    i02.\u0275\u0275text(17, " Section Access Permissions ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(18, "p", 35);
    i02.\u0275\u0275text(19, " Click each pill to toggle access permissions for this role: ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(20, "div", 36);
    i02.\u0275\u0275repeaterCreate(21, RolesComponent_Conditional_22_For_22_Template, 2, 16, "button", 37, i02.\u0275\u0275repeaterTrackByIdentity);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(23, "div", 38)(24, "button", 39);
    i02.\u0275\u0275listener("click", function RolesComponent_Conditional_22_Template_button_click_24_listener() {
      i02.\u0275\u0275restoreView(_r7);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.createRoleModalOpen.set(false));
    });
    i02.\u0275\u0275text(25, " Cancel ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(26, "button", 40);
    i02.\u0275\u0275text(27, " Create Role ");
    i02.\u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(14);
    i02.\u0275\u0275property("value", ctx_r1.newRoleName());
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275repeater(ctx_r1.ALL_SYSTEM_SECTIONS);
  }
}
function RolesComponent_Conditional_23_For_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "button", 41);
    i02.\u0275\u0275listener("click", function RolesComponent_Conditional_23_For_26_Template_button_click_0_listener() {
      const sec_r12 = i02.\u0275\u0275restoreView(_r11).$implicit;
      const ctx_r1 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r1.togglePermission(sec_r12));
    });
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sec_r12 = ctx.$implicit;
    const ctx_r1 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275classProp("bg-[#5F0819]", ctx_r1.isPermissionSelected(sec_r12))("text-[#FAF7F2]", ctx_r1.isPermissionSelected(sec_r12))("border-[#5F0819]", ctx_r1.isPermissionSelected(sec_r12))("shadow-xs]", ctx_r1.isPermissionSelected(sec_r12))("bg-[#FAF7F2]", !ctx_r1.isPermissionSelected(sec_r12))("text-[#4A4440]", !ctx_r1.isPermissionSelected(sec_r12))("border-[#E6E1DA]", !ctx_r1.isPermissionSelected(sec_r12));
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate2(" ", ctx_r1.isPermissionSelected(sec_r12) ? "\u2713 " : "+ ", "", sec_r12, " ");
  }
}
function RolesComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 11)(1, "div", 26)(2, "div", 27)(3, "div", 28)(4, "div", 29);
    i02.\u0275\u0275text(5, " \u{1F6E1}\uFE0F ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(6, "div")(7, "h3", 30);
    i02.\u0275\u0275text(8);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(9, "p", 42);
    i02.\u0275\u0275text(10, "Toggle modules this role is authorized to read and modify");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(11, "button", 31);
    i02.\u0275\u0275listener("click", function RolesComponent_Conditional_23_Template_button_click_11_listener() {
      i02.\u0275\u0275restoreView(_r10);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.editingRole.set(null));
    });
    i02.\u0275\u0275text(12, " \u2715 ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(13, "div", 43)(14, "div", 44)(15, "span", 45);
    i02.\u0275\u0275text(16);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(17, "div", 46)(18, "button", 47);
    i02.\u0275\u0275listener("click", function RolesComponent_Conditional_23_Template_button_click_18_listener() {
      i02.\u0275\u0275restoreView(_r10);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.selectAllPermissions());
    });
    i02.\u0275\u0275text(19, " Select All ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(20, "span", 48);
    i02.\u0275\u0275text(21, "\xB7");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(22, "button", 49);
    i02.\u0275\u0275listener("click", function RolesComponent_Conditional_23_Template_button_click_22_listener() {
      i02.\u0275\u0275restoreView(_r10);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.clearAllPermissions());
    });
    i02.\u0275\u0275text(23, " Clear ");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(24, "div", 50);
    i02.\u0275\u0275repeaterCreate(25, RolesComponent_Conditional_23_For_26_Template, 2, 16, "button", 37, i02.\u0275\u0275repeaterTrackByIdentity);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(27, "div", 38)(28, "button", 39);
    i02.\u0275\u0275listener("click", function RolesComponent_Conditional_23_Template_button_click_28_listener() {
      i02.\u0275\u0275restoreView(_r10);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.editingRole.set(null));
    });
    i02.\u0275\u0275text(29, " Cancel ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(30, "button", 51);
    i02.\u0275\u0275listener("click", function RolesComponent_Conditional_23_Template_button_click_30_listener() {
      i02.\u0275\u0275restoreView(_r10);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.saveRolePermissions());
    });
    i02.\u0275\u0275text(31, " Save Permissions ");
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(8);
    i02.\u0275\u0275textInterpolate1("Edit Permissions: ", ctx_r1.editingRole()?.name);
    i02.\u0275\u0275advance(8);
    i02.\u0275\u0275textInterpolate2(" Assigned Modules (", ctx_r1.selectedPermissions().length, "/", ctx_r1.ALL_SYSTEM_SECTIONS.length, ") ");
    i02.\u0275\u0275advance(9);
    i02.\u0275\u0275repeater(ctx_r1.ALL_SYSTEM_SECTIONS);
  }
}
function RolesComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 11)(1, "div", 52)(2, "div", 53)(3, "div", 54);
    i02.\u0275\u0275text(4, " \u{1F5D1}\uFE0F ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "div", 55)(6, "h3", 56);
    i02.\u0275\u0275text(7, "Delete Role");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(8, "p", 57);
    i02.\u0275\u0275text(9, " Are you sure you want to permanently delete the ");
    i02.\u0275\u0275elementStart(10, "strong");
    i02.\u0275\u0275text(11);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(12, " role? Any team members assigned this role will need to be reallocated. ");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(13, "div", 58)(14, "button", 59);
    i02.\u0275\u0275listener("click", function RolesComponent_Conditional_24_Template_button_click_14_listener() {
      i02.\u0275\u0275restoreView(_r13);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.roleToDelete.set(null));
    });
    i02.\u0275\u0275text(15, " Cancel ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(16, "button", 60);
    i02.\u0275\u0275listener("click", function RolesComponent_Conditional_24_Template_button_click_16_listener() {
      i02.\u0275\u0275restoreView(_r13);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.confirmDeleteRole());
    });
    i02.\u0275\u0275text(17, " Delete Role ");
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(11);
    i02.\u0275\u0275textInterpolate(ctx_r1.roleToDelete()?.name);
  }
}
var ALL_SYSTEM_SECTIONS = [
  "Dashboard",
  "Pages",
  "Products",
  "Categories",
  "Reviews",
  "Distributor Applications",
  "Quote Requests",
  "Contact Inquiries",
  "Orders",
  "Customers",
  "Wholesale",
  "Distributors",
  "Inventory",
  "Business Analytics",
  "Blog Posts",
  "Promotions",
  "Payments",
  "Reports",
  "Admin Users",
  "Roles & Permissions"
];
var INITIAL_ROLES = [
  {
    id: "role-1",
    name: "Super Admin",
    assignedCount: 1,
    isSystem: true,
    permissions: [
      "Dashboard",
      "Pages",
      "Products",
      "Reviews",
      "Distributor Applications",
      "Quote Requests",
      "Contact Inquiries",
      "Inventory",
      "Orders",
      "Customers",
      "Business Analytics",
      "Blog Posts",
      "Admin Users",
      "Roles & Permissions"
    ]
  },
  {
    id: "role-2",
    name: "Content Manager",
    assignedCount: 1,
    isSystem: false,
    permissions: ["Dashboard", "Pages", "Products", "Reviews", "Blog Posts"]
  },
  {
    id: "role-3",
    name: "Sales/Lead Manager",
    assignedCount: 1,
    isSystem: false,
    permissions: [
      "Dashboard",
      "Distributor Applications",
      "Quote Requests",
      "Contact Inquiries",
      "Orders",
      "Customers",
      "Inventory",
      "Business Analytics"
    ]
  },
  {
    id: "role-4",
    name: "Blog Manager",
    assignedCount: 1,
    isSystem: false,
    permissions: ["Dashboard", "Blog Posts"]
  }
];
var RolesComponent = class _RolesComponent {
  constructor() {
    this.ALL_SYSTEM_SECTIONS = ALL_SYSTEM_SECTIONS;
    this.rolesList = signal2(
      INITIAL_ROLES,
      ...ngDevMode ? [{ debugName: "rolesList" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.createRoleModalOpen = signal2(
      false,
      ...ngDevMode ? [{ debugName: "createRoleModalOpen" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.editingRole = signal2(
      null,
      ...ngDevMode ? [{ debugName: "editingRole" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.roleToDelete = signal2(
      null,
      ...ngDevMode ? [{ debugName: "roleToDelete" }] : (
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
    this.newRoleName = signal2(
      "",
      ...ngDevMode ? [{ debugName: "newRoleName" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedPermissions = signal2(
      ["Dashboard"],
      ...ngDevMode ? [{ debugName: "selectedPermissions" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  openCreateRoleModal() {
    this.newRoleName.set("");
    this.selectedPermissions.set(["Dashboard", "Orders", "Products"]);
    this.createRoleModalOpen.set(true);
  }
  openEditPermissions(role) {
    this.editingRole.set(role);
    this.selectedPermissions.set([...role.permissions]);
  }
  isPermissionSelected(section) {
    return this.selectedPermissions().includes(section);
  }
  togglePermission(section) {
    this.selectedPermissions.update((prev) => prev.includes(section) ? prev.filter((p) => p !== section) : [...prev, section]);
  }
  selectAllPermissions() {
    this.selectedPermissions.set([...ALL_SYSTEM_SECTIONS]);
  }
  clearAllPermissions() {
    this.selectedPermissions.set(["Dashboard"]);
  }
  saveNewRole(event) {
    event.preventDefault();
    const name = this.newRoleName().trim();
    if (!name)
      return;
    const newRole = {
      id: `role-${Date.now()}`,
      name,
      assignedCount: 0,
      isSystem: false,
      permissions: this.selectedPermissions()
    };
    this.rolesList.update((prev) => [...prev, newRole]);
    this.showToast(`Role "${name}" created with ${newRole.permissions.length} permissions!`);
    this.createRoleModalOpen.set(false);
  }
  saveRolePermissions() {
    const role = this.editingRole();
    if (!role)
      return;
    this.rolesList.update((prev) => prev.map((r) => r.id === role.id ? __spreadProps(__spreadValues({}, r), { permissions: this.selectedPermissions() }) : r));
    this.showToast(`Permissions updated for role "${role.name}"!`);
    this.editingRole.set(null);
  }
  confirmDeleteRole() {
    const target = this.roleToDelete();
    if (!target || target.isSystem)
      return;
    this.rolesList.update((prev) => prev.filter((r) => r.id !== target.id));
    this.showToast(`Role "${target.name}" has been deleted.`);
    this.roleToDelete.set(null);
  }
  showToast(msg) {
    this.toastMessage.set(msg);
    setTimeout(() => {
      this.toastMessage.set("");
    }, 3500);
  }
  static {
    this.\u0275fac = function RolesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _RolesComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _RolesComponent, selectors: [["app-roles-permissions"]], decls: 25, vars: 4, consts: [[1, "admin-view-wrap"], [1, "flex", "flex-col", "sm:flex-row", "sm:items-center", "sm:justify-between", "gap-4", "mb-8"], [1, "admin-view-eyebrow"], [1, "text-2xl", "sm:text-3xl", "font-bold", "text-[#111827]", "tracking-tight"], [1, "text-sm", "text-[#6B7280]", "mt-1"], [1, "flex", "items-center", "gap-2"], ["routerLink", "/admin/users", 1, "border", "border-[#E5E7EB]", "bg-white", "hover:bg-[#FAF8F5]", "text-[#111827]", "px-4", "py-2.5", "rounded-full", "text-sm", "font-semibold", "shadow-2xs", "transition-colors", "inline-flex", "items-center", "gap-1.5"], ["type", "button", 1, "bg-[#5F0819]", "hover:bg-[#430511]", "text-[#FAF7F2]", "px-5", "py-2.5", "rounded-full", "font-semibold", "text-sm", "shadow-sm", "inline-flex", "items-center", "gap-1.5", "transition-colors", "self-start", "sm:self-auto", "cursor-pointer", 3, "click"], [1, "mb-6", "p-4", "rounded-xl", "bg-emerald-50", "border", "border-emerald-200", "text-emerald-800", "text-sm", "font-medium", "flex", "items-center", "justify-between", "animate-in", "fade-in"], [1, "grid", "grid-cols-1", "md:grid-cols-2", "lg:grid-cols-3", "gap-6"], [1, "bg-white", "rounded-2xl", "border", "border-[#E6E1DA]", "p-6", "shadow-xs", "flex", "flex-col", "justify-between", "hover:border-[#5F0819]/50", "transition-all"], [1, "fixed", "inset-0", "z-50", "bg-black/60", "backdrop-blur-xs", "flex", "items-center", "justify-center", "p-4", "animate-in", "fade-in", "duration-150"], ["type", "button", 1, "text-emerald-600", "hover:text-emerald-900", "font-bold", 3, "click"], [1, "flex", "items-center", "justify-between", "gap-2", "mb-1"], [1, "flex", "items-center", "gap-2.5", "min-w-0"], [1, "w-8", "h-8", "rounded-full", "bg-[#5F0819]/10", "text-[#5F0819]", "flex", "items-center", "justify-center", "shrink-0"], [1, "text-base", "font-bold", "text-[#111827]", "truncate"], [1, "text-[10px]", "uppercase", "font-bold", "text-[#5F0819]", "tracking-wider", "block"], ["type", "button", "title", "Delete role", 1, "w-7", "h-7", "rounded-lg", "border", "border-[#E6E1DA]", "text-red-500", "hover:text-red-700", "hover:bg-red-50", "hover:border-red-200", "flex", "items-center", "justify-center", "transition-colors", "cursor-pointer", "shrink-0", "shadow-2xs"], [1, "text-xs", "text-[#6B7280]", "mb-4", "mt-2"], [1, "flex", "flex-wrap", "gap-1.5", "mb-6", "max-h-48", "overflow-y-auto", "p-0.5"], [1, "bg-[#FAF7F2]", "border", "border-[#E6E1DA]", "text-[#4A4440]", "hover:border-[#5F0819]/60", "hover:text-[#5F0819]", "px-2.5", "py-1", "rounded-full", "text-xs", "font-medium", "transition-colors", "cursor-default"], [1, "pt-3", "border-t", "border-[#F3F4F6]", "flex", "items-center", "justify-between"], ["type", "button", 1, "border", "border-[#E6E1DA]", "bg-white", "hover:border-[#5F0819]", "hover:text-[#5F0819]", "hover:bg-[#FAF8F5]", "text-[#4A4440]", "px-4", "py-1.5", "rounded-full", "text-xs", "font-semibold", "shadow-2xs", "transition-colors", "cursor-pointer", 3, "click"], [1, "text-[11px]", "text-[#8C827A]"], ["type", "button", "title", "Delete role", 1, "w-7", "h-7", "rounded-lg", "border", "border-[#E6E1DA]", "text-red-500", "hover:text-red-700", "hover:bg-red-50", "hover:border-red-200", "flex", "items-center", "justify-center", "transition-colors", "cursor-pointer", "shrink-0", "shadow-2xs", 3, "click"], [1, "bg-white", "border", "border-[#E6E1DA]", "rounded-2xl", "max-w-lg", "w-full", "p-6", "shadow-2xl", "space-y-5", "max-h-[90vh]", "flex", "flex-col"], [1, "flex", "items-center", "justify-between", "pb-3", "border-b", "border-[#F3F4F6]"], [1, "flex", "items-center", "gap-2.5"], [1, "w-8", "h-8", "rounded-full", "bg-[#5F0819]/10", "text-[#5F0819]", "flex", "items-center", "justify-center"], [1, "text-lg", "font-bold", "text-[#111827]"], ["type", "button", 1, "w-8", "h-8", "rounded-full", "border", "border-[#E6E1DA]", "flex", "items-center", "justify-center", "text-[#9CA3AF]", "hover:text-[#111827]", "cursor-pointer", 3, "click"], [1, "space-y-4", "overflow-y-auto", "flex-1", "pr-1", 3, "submit"], [1, "block", "text-xs", "font-bold", "text-[#374151]", "uppercase", "tracking-wider", "mb-1.5"], ["type", "text", "required", "", "placeholder", "e.g. Operations Coordinator", 1, "w-full", "px-3.5", "py-2.5", "bg-white", "border", "border-[#D1D5DB]", "rounded-xl", "text-sm", "text-[#111827]", "focus:outline-none", "focus:border-[#5F0819]", 3, "input", "value"], [1, "text-xs", "text-[#6B7280]", "mb-3"], [1, "flex", "flex-wrap", "gap-2", "max-h-56", "overflow-y-auto", "p-1"], ["type", "button", 1, "px-3", "py-1.5", "rounded-full", "text-xs", "font-medium", "border", "transition-all", "cursor-pointer", 3, "bg-[#5F0819]", "text-[#FAF7F2]", "border-[#5F0819]", "shadow-xs]", "bg-[#FAF7F2]", "text-[#4A4440]", "border-[#E6E1DA]"], [1, "flex", "justify-end", "gap-2.5", "pt-4", "border-t", "border-[#F3F4F6]"], ["type", "button", 1, "border", "border-[#D1D5DB]", "hover:bg-[#FAF8F5]", "text-xs", "font-semibold", "px-4", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", 3, "click"], ["type", "submit", 1, "bg-[#5F0819]", "hover:bg-[#430612]", "text-white", "px-5", "py-2", "rounded-xl", "font-semibold", "text-xs", "shadow-sm", "transition-colors", "cursor-pointer"], ["type", "button", 1, "px-3", "py-1.5", "rounded-full", "text-xs", "font-medium", "border", "transition-all", "cursor-pointer", 3, "click"], [1, "text-xs", "text-[#6B7280]"], [1, "space-y-4", "overflow-y-auto", "flex-1", "pr-1"], [1, "flex", "items-center", "justify-between"], [1, "text-xs", "font-bold", "text-[#374151]", "uppercase", "tracking-wider"], [1, "flex", "gap-2"], ["type", "button", 1, "text-xs", "text-[#5F0819]", "hover:underline", "font-semibold", 3, "click"], [1, "text-[#D1D5DB]"], ["type", "button", 1, "text-xs", "text-[#6B7280]", "hover:underline", "font-semibold", 3, "click"], [1, "flex", "flex-wrap", "gap-2", "max-h-60", "overflow-y-auto", "p-1"], ["type", "button", 1, "bg-[#5F0819]", "hover:bg-[#430612]", "text-white", "px-5", "py-2", "rounded-xl", "font-semibold", "text-xs", "shadow-sm", "transition-colors", "cursor-pointer", 3, "click"], [1, "bg-[#FAF7F2]", "border", "border-[#D8CFC4]", "rounded-2xl", "max-w-md", "w-full", "p-6", "shadow-2xl", "space-y-4"], [1, "flex", "items-start", "gap-3"], [1, "w-10", "h-10", "rounded-full", "bg-red-100", "text-red-700", "flex", "items-center", "justify-center", "shrink-0"], [1, "flex-1"], [1, "text-base", "font-bold", "text-[#2C2623]"], [1, "text-xs", "text-[#6E645E]", "mt-1", "leading-relaxed"], [1, "flex", "justify-end", "gap-2", "pt-2", "border-t", "border-[#E8E2D9]"], ["type", "button", 1, "border", "border-[#D1D5DB]", "hover:bg-white", "text-xs", "font-semibold", "px-4", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", 3, "click"], ["type", "button", 1, "bg-red-600", "hover:bg-red-700", "text-white", "text-xs", "font-semibold", "px-4", "py-2", "rounded-xl", "transition-colors", "cursor-pointer", 3, "click"]], template: function RolesComponent_Template(rf, ctx) {
      if (rf & 1) {
        i02.\u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "span", 2);
        i02.\u0275\u0275text(4, "ACCESS CONTROL");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(5, "h1", 3);
        i02.\u0275\u0275text(6, " Roles & Permissions ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(7, "p", 4);
        i02.\u0275\u0275text(8, " Super Admin can assign which sections and operational dashboards each role may access ");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(9, "div", 5)(10, "a", 6)(11, "span");
        i02.\u0275\u0275text(12, "\u{1F465}");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275text(13, " View Admin Users ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(14, "button", 7);
        i02.\u0275\u0275listener("click", function RolesComponent_Template_button_click_14_listener() {
          return ctx.openCreateRoleModal();
        });
        i02.\u0275\u0275elementStart(15, "span");
        i02.\u0275\u0275text(16, "+");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275text(17, " Create role ");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275conditionalCreate(18, RolesComponent_Conditional_18_Template, 5, 1, "div", 8);
        i02.\u0275\u0275elementStart(19, "div", 9);
        i02.\u0275\u0275repeaterCreate(20, RolesComponent_For_21_Template, 21, 8, "div", 10, _forTrack02);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275conditionalCreate(22, RolesComponent_Conditional_22_Template, 28, 1, "div", 11);
        i02.\u0275\u0275conditionalCreate(23, RolesComponent_Conditional_23_Template, 32, 3, "div", 11);
        i02.\u0275\u0275conditionalCreate(24, RolesComponent_Conditional_24_Template, 18, 1, "div", 11);
        i02.\u0275\u0275elementEnd();
      }
      if (rf & 2) {
        i02.\u0275\u0275advance(18);
        i02.\u0275\u0275conditional(ctx.toastMessage() ? 18 : -1);
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275repeater(ctx.rolesList());
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275conditional(ctx.createRoleModalOpen() ? 22 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.editingRole() ? 23 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.roleToDelete() ? 24 : -1);
      }
    }, dependencies: [CommonModule2, RouterModule2, i12.RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(RolesComponent, [{
    type: Component2,
    args: [{ selector: "app-roles-permissions", standalone: true, imports: [CommonModule2, RouterModule2], template: `<div class="admin-view-wrap">
  <!-- Header -->
  <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
    <div>
      <span class="admin-view-eyebrow">ACCESS CONTROL</span>
      <h1 class="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight">
        Roles & Permissions
      </h1>
      <p class="text-sm text-[#6B7280] mt-1">
        Super Admin can assign which sections and operational dashboards each role may access
      </p>
    </div>
    <div class="flex items-center gap-2">
      <a
        routerLink="/admin/users"
        class="border border-[#E5E7EB] bg-white hover:bg-[#FAF8F5] text-[#111827] px-4 py-2.5 rounded-full text-sm font-semibold shadow-2xs transition-colors inline-flex items-center gap-1.5"
      >
        <span>\u{1F465}</span> View Admin Users
      </a>
      <button
        type="button"
        (click)="openCreateRoleModal()"
        class="bg-[#5F0819] hover:bg-[#430511] text-[#FAF7F2] px-5 py-2.5 rounded-full font-semibold text-sm shadow-sm inline-flex items-center gap-1.5 transition-colors self-start sm:self-auto cursor-pointer"
      >
        <span>+</span> Create role
      </button>
    </div>
  </div>

  @if (toastMessage()) {
    <div class="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center justify-between animate-in fade-in">
      <span>{{ toastMessage() }}</span>
      <button type="button" (click)="toastMessage.set('')" class="text-emerald-600 hover:text-emerald-900 font-bold">\u2715</button>
    </div>
  }

  <!-- Roles Cards Grid -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    @for (role of rolesList(); track role.id) {
      <div class="bg-white rounded-2xl border border-[#E6E1DA] p-6 shadow-xs flex flex-col justify-between hover:border-[#5F0819]/50 transition-all">
        <div>
          <!-- Top Header of Card -->
          <div class="flex items-center justify-between gap-2 mb-1">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="w-8 h-8 rounded-full bg-[#5F0819]/10 text-[#5F0819] flex items-center justify-center shrink-0">
                \u{1F6E1}\uFE0F
              </div>
              <div>
                <h3 class="text-base font-bold text-[#111827] truncate">{{ role.name }}</h3>
                @if (role.isSystem) {
                  <span class="text-[10px] uppercase font-bold text-[#5F0819] tracking-wider block">System Role</span>
                }
              </div>
            </div>

            @if (!role.isSystem) {
              <button
                type="button"
                (click)="roleToDelete.set(role)"
                class="w-7 h-7 rounded-lg border border-[#E6E1DA] text-red-500 hover:text-red-700 hover:bg-red-50 hover:border-red-200 flex items-center justify-center transition-colors cursor-pointer shrink-0 shadow-2xs"
                title="Delete role"
              >
                \u{1F5D1}\uFE0F
              </button>
            }
          </div>

          <!-- Subtitle -->
          <p class="text-xs text-[#6B7280] mb-4 mt-2">
            {{ role.assignedCount }} admin user{{ role.assignedCount === 1 ? "" : "s" }} assigned \xB7 {{ role.permissions.length }} permissions granted
          </p>

          <!-- Pill tags -->
          <div class="flex flex-wrap gap-1.5 mb-6 max-h-48 overflow-y-auto p-0.5">
            @for (perm of role.permissions; track perm) {
              <span class="bg-[#FAF7F2] border border-[#E6E1DA] text-[#4A4440] hover:border-[#5F0819]/60 hover:text-[#5F0819] px-2.5 py-1 rounded-full text-xs font-medium transition-colors cursor-default">
                {{ perm }}
              </span>
            }
          </div>
        </div>

        <!-- Bottom Action -->
        <div class="pt-3 border-t border-[#F3F4F6] flex items-center justify-between">
          <button
            type="button"
            (click)="openEditPermissions(role)"
            class="border border-[#E6E1DA] bg-white hover:border-[#5F0819] hover:text-[#5F0819] hover:bg-[#FAF8F5] text-[#4A4440] px-4 py-1.5 rounded-full text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
          >
            Edit permissions
          </button>
          <span class="text-[11px] text-[#8C827A]">
            {{ role.permissions.length }}/{{ ALL_SYSTEM_SECTIONS.length }} sections
          </span>
        </div>
      </div>
    }
  </div>

  <!-- Create Role Modal -->
  @if (createRoleModalOpen()) {
    <div class="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div class="bg-white border border-[#E6E1DA] rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 max-h-[90vh] flex flex-col">
        <div class="flex items-center justify-between pb-3 border-b border-[#F3F4F6]">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-full bg-[#5F0819]/10 text-[#5F0819] flex items-center justify-center">
              \u{1F6E1}\uFE0F
            </div>
            <h3 class="text-lg font-bold text-[#111827]">Create New Role</h3>
          </div>
          <button
            type="button"
            (click)="createRoleModalOpen.set(false)"
            class="w-8 h-8 rounded-full border border-[#E6E1DA] flex items-center justify-center text-[#9CA3AF] hover:text-[#111827] cursor-pointer"
          >
            \u2715
          </button>
        </div>

        <form (submit)="saveNewRole($event)" class="space-y-4 overflow-y-auto flex-1 pr-1">
          <div>
            <label class="block text-xs font-bold text-[#374151] uppercase tracking-wider mb-1.5">
              Role Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Operations Coordinator"
              [value]="newRoleName()"
              (input)="newRoleName.set($any($event.target).value)"
              class="w-full px-3.5 py-2.5 bg-white border border-[#D1D5DB] rounded-xl text-sm text-[#111827] focus:outline-none focus:border-[#5F0819]"
            />
          </div>

          <div>
            <label class="block text-xs font-bold text-[#374151] uppercase tracking-wider mb-1.5">
              Section Access Permissions
            </label>
            <p class="text-xs text-[#6B7280] mb-3">
              Click each pill to toggle access permissions for this role:
            </p>
            <div class="flex flex-wrap gap-2 max-h-56 overflow-y-auto p-1">
              @for (sec of ALL_SYSTEM_SECTIONS; track sec) {
                <button
                  type="button"
                  (click)="togglePermission(sec)"
                  class="px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer"
                  [class.bg-[#5F0819]]="isPermissionSelected(sec)"
                  [class.text-[#FAF7F2]]="isPermissionSelected(sec)"
                  [class.border-[#5F0819]]="isPermissionSelected(sec)"
                  [class.shadow-xs]]="isPermissionSelected(sec)"
                  [class.bg-[#FAF7F2]]="!isPermissionSelected(sec)"
                  [class.text-[#4A4440]]="!isPermissionSelected(sec)"
                  [class.border-[#E6E1DA]]="!isPermissionSelected(sec)"
                >
                  {{ isPermissionSelected(sec) ? "\u2713 " : "+ " }}{{ sec }}
                </button>
              }
            </div>
          </div>

          <div class="flex justify-end gap-2.5 pt-4 border-t border-[#F3F4F6]">
            <button
              type="button"
              (click)="createRoleModalOpen.set(false)"
              class="border border-[#D1D5DB] hover:bg-[#FAF8F5] text-xs font-semibold px-4 py-2 rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="bg-[#5F0819] hover:bg-[#430612] text-white px-5 py-2 rounded-xl font-semibold text-xs shadow-sm transition-colors cursor-pointer"
            >
              Create Role
            </button>
          </div>
        </form>
      </div>
    </div>
  }

  <!-- Edit Role Permissions Modal -->
  @if (editingRole()) {
    <div class="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div class="bg-white border border-[#E6E1DA] rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 max-h-[90vh] flex flex-col">
        <div class="flex items-center justify-between pb-3 border-b border-[#F3F4F6]">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-full bg-[#5F0819]/10 text-[#5F0819] flex items-center justify-center">
              \u{1F6E1}\uFE0F
            </div>
            <div>
              <h3 class="text-lg font-bold text-[#111827]">Edit Permissions: {{ editingRole()?.name }}</h3>
              <p class="text-xs text-[#6B7280]">Toggle modules this role is authorized to read and modify</p>
            </div>
          </div>
          <button
            type="button"
            (click)="editingRole.set(null)"
            class="w-8 h-8 rounded-full border border-[#E6E1DA] flex items-center justify-center text-[#9CA3AF] hover:text-[#111827] cursor-pointer"
          >
            \u2715
          </button>
        </div>

        <div class="space-y-4 overflow-y-auto flex-1 pr-1">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-[#374151] uppercase tracking-wider">
              Assigned Modules ({{ selectedPermissions().length }}/{{ ALL_SYSTEM_SECTIONS.length }})
            </span>
            <div class="flex gap-2">
              <button
                type="button"
                (click)="selectAllPermissions()"
                class="text-xs text-[#5F0819] hover:underline font-semibold"
              >
                Select All
              </button>
              <span class="text-[#D1D5DB]">\xB7</span>
              <button
                type="button"
                (click)="clearAllPermissions()"
                class="text-xs text-[#6B7280] hover:underline font-semibold"
              >
                Clear
              </button>
            </div>
          </div>

          <div class="flex flex-wrap gap-2 max-h-60 overflow-y-auto p-1">
            @for (sec of ALL_SYSTEM_SECTIONS; track sec) {
              <button
                type="button"
                (click)="togglePermission(sec)"
                class="px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer"
                [class.bg-[#5F0819]]="isPermissionSelected(sec)"
                [class.text-[#FAF7F2]]="isPermissionSelected(sec)"
                [class.border-[#5F0819]]="isPermissionSelected(sec)"
                [class.shadow-xs]]="isPermissionSelected(sec)"
                [class.bg-[#FAF7F2]]="!isPermissionSelected(sec)"
                [class.text-[#4A4440]]="!isPermissionSelected(sec)"
                [class.border-[#E6E1DA]]="!isPermissionSelected(sec)"
              >
                {{ isPermissionSelected(sec) ? "\u2713 " : "+ " }}{{ sec }}
              </button>
            }
          </div>
        </div>

        <div class="flex justify-end gap-2.5 pt-4 border-t border-[#F3F4F6]">
          <button
            type="button"
            (click)="editingRole.set(null)"
            class="border border-[#D1D5DB] hover:bg-[#FAF8F5] text-xs font-semibold px-4 py-2 rounded-xl transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            (click)="saveRolePermissions()"
            class="bg-[#5F0819] hover:bg-[#430612] text-white px-5 py-2 rounded-xl font-semibold text-xs shadow-sm transition-colors cursor-pointer"
          >
            Save Permissions
          </button>
        </div>
      </div>
    </div>
  }

  <!-- Delete Role Confirmation Modal -->
  @if (roleToDelete()) {
    <div class="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div class="bg-[#FAF7F2] border border-[#D8CFC4] rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-full bg-red-100 text-red-700 flex items-center justify-center shrink-0">
            \u{1F5D1}\uFE0F
          </div>
          <div class="flex-1">
            <h3 class="text-base font-bold text-[#2C2623]">Delete Role</h3>
            <p class="text-xs text-[#6E645E] mt-1 leading-relaxed">
              Are you sure you want to permanently delete the <strong>{{ roleToDelete()?.name }}</strong> role? Any team members assigned this role will need to be reallocated.
            </p>
          </div>
        </div>

        <div class="flex justify-end gap-2 pt-2 border-t border-[#E8E2D9]">
          <button
            type="button"
            (click)="roleToDelete.set(null)"
            class="border border-[#D1D5DB] hover:bg-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            (click)="confirmDeleteRole()"
            class="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors cursor-pointer"
          >
            Delete Role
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
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(RolesComponent, { className: "RolesComponent", filePath: "projects/admin-users/src/app/roles/roles.component.ts", lineNumber: 97 });
})();

// projects/admin-users/src/app/settings/settings.component.ts
import { Component as Component3, signal as signal3 } from "@angular/core";
import { CommonModule as CommonModule3 } from "@angular/common";
import { RouterModule as RouterModule3 } from "@angular/router";
import * as i03 from "@angular/core";
function SettingsComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i03.\u0275\u0275getCurrentView();
    i03.\u0275\u0275domElementStart(0, "div", 6)(1, "span");
    i03.\u0275\u0275text(2);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(3, "button", 50);
    i03.\u0275\u0275domListener("click", function SettingsComponent_Conditional_13_Template_button_click_3_listener() {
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
var SettingsComponent = class _SettingsComponent {
  constructor() {
    this.discreetWaybill = signal3(
      true,
      ...ngDevMode ? [{ debugName: "discreetWaybill" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.vatRate = signal3(
      7.5,
      ...ngDevMode ? [{ debugName: "vatRate" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.firsTin = signal3(
      "24891029-0001",
      ...ngDevMode ? [{ debugName: "firsTin" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.freeShippingThreshold = signal3(
      25e3,
      ...ngDevMode ? [{ debugName: "freeShippingThreshold" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.lagosShippingFee = signal3(
      2500,
      ...ngDevMode ? [{ debugName: "lagosShippingFee" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.maintenanceMode = signal3(
      false,
      ...ngDevMode ? [{ debugName: "maintenanceMode" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.adminName = signal3(
      "Nigson Administrator",
      ...ngDevMode ? [{ debugName: "adminName" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.adminEmail = signal3(
      "admin@nigson.com",
      ...ngDevMode ? [{ debugName: "adminEmail" }] : (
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
  }
  saveSettings() {
    this.toastMessage.set("System settings and taxation rules successfully saved!");
    setTimeout(() => {
      this.toastMessage.set("");
    }, 3500);
  }
  static {
    this.\u0275fac = function SettingsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SettingsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _SettingsComponent, selectors: [["app-system-settings"]], decls: 147, vars: 10, consts: [[1, "admin-view-wrap"], [1, "admin-view-header", "flex", "flex-col", "sm:flex-row", "sm:items-center", "sm:justify-between", "gap-4"], [1, "admin-view-eyebrow"], [1, "admin-view-title"], [1, "admin-view-sub"], ["type", "button", 1, "bg-[#5F0819]", "hover:bg-[#430612]", "text-white", "px-6", "py-2.5", "rounded-xl", "font-semibold", "text-sm", "shadow-sm", "inline-flex", "items-center", "gap-2", "cursor-pointer", "transition-colors", 3, "click"], [1, "mb-6", "p-4", "rounded-xl", "bg-emerald-50", "border", "border-emerald-200", "text-emerald-800", "text-sm", "font-medium", "flex", "items-center", "justify-between", "animate-in", "fade-in"], [1, "grid", "grid-cols-1", "lg:grid-cols-3", "gap-6"], [1, "lg:col-span-2", "space-y-6"], [1, "admin-card", "bg-white", "border", "border-[#E5E7EB]", "rounded-2xl", "p-6", "shadow-xs"], [1, "text-base", "font-bold", "text-[#111827]", "mb-1"], [1, "text-xs", "text-[#6B7280]", "mb-4"], [1, "space-y-4"], [1, "flex", "items-center", "justify-between", "p-4", "rounded-xl", "border", "border-[#E5E7EB]", "bg-[#FAF8F5]/60"], [1, "text-sm", "text-[#111827]", "block"], [1, "text-xs", "text-[#6B7280]"], [1, "admin-status-badge", "is-success", "text-xs", "font-semibold", "px-3", "py-1", "rounded-full", "bg-[#ECFDF5]", "text-[#059669]", "border", "border-[#A7F3D0]"], [1, "flex", "items-center", "justify-between", "p-4", "rounded-xl", "border", "border-[#E5E7EB]"], [1, "relative", "inline-flex", "items-center", "cursor-pointer"], ["type", "checkbox", 1, "sr-only", "peer", 3, "change", "checked"], [1, "w-11", "h-6", "bg-gray-200", "peer-focus:outline-none", "rounded-full", "peer", "peer-checked:after:translate-x-full", "peer-checked:after:border-white", "after:content-['']", "after:absolute", "after:top-[2px]", "after:left-[2px]", "after:bg-white", "after:border-gray-300", "after:border", "after:rounded-full", "after:h-5", "after:w-5", "after:transition-all", "peer-checked:bg-[#5F0819]"], [1, "grid", "grid-cols-1", "sm:grid-cols-2", "gap-4"], [1, "block", "text-xs", "font-bold", "text-[#374151]", "uppercase", "tracking-wider", "mb-1.5"], ["type", "text", "disabled", "", "value", "\u20A6 NGN \u2014 Nigerian Naira", 1, "w-full", "px-3.5", "py-2.5", "bg-[#FAF7F2]", "border", "border-[#E5E7EB]", "rounded-xl", "text-sm", "font-semibold", "text-[#111827]"], [1, "relative"], ["type", "number", 1, "w-full", "px-3.5", "py-2.5", "bg-white", "border", "border-[#D1D5DB]", "rounded-xl", "text-sm", "font-semibold", "text-[#111827]", "focus:outline-none", "focus:border-[#5F0819]", 3, "input", "value"], [1, "absolute", "right-3.5", "top-1/2", "-translate-y-1/2", "text-xs", "font-bold", "text-[#6B7280]"], [1, "sm:col-span-2"], ["type", "text", 1, "w-full", "px-3.5", "py-2.5", "bg-white", "border", "border-[#D1D5DB]", "rounded-xl", "text-sm", "font-mono", "text-[#111827]", "focus:outline-none", "focus:border-[#5F0819]", 3, "input", "value"], [1, "absolute", "left-3.5", "top-1/2", "-translate-y-1/2", "text-sm", "font-bold", "text-[#6B7280]"], ["type", "number", 1, "w-full", "pl-8", "pr-4", "py-2.5", "bg-white", "border", "border-[#D1D5DB]", "rounded-xl", "text-sm", "font-semibold", "text-[#111827]", "focus:outline-none", "focus:border-[#5F0819]", 3, "input", "value"], [1, "text-[11px]", "text-[#6B7280]", "mt-1", "block"], [1, "space-y-6"], [1, "flex", "items-center", "gap-3", "p-3", "bg-[#FAF8F5]", "rounded-xl", "border", "border-[#E6E1DA]", "mb-4"], [1, "w-10", "h-10", "rounded-full", "bg-[#5F0819]", "text-[#FAF7F2]", "font-bold", "text-sm", "flex", "items-center", "justify-center"], [1, "text-xs", "text-[#6B7280]", "block", "font-mono"], [1, "space-y-3", "text-xs"], [1, "flex", "justify-between", "py-1.5", "border-b", "border-[#F3F4F6]"], [1, "text-[#6B7280]"], [1, "font-bold", "text-[#5F0819]"], [1, "font-mono", "text-[#111827]"], [1, "flex", "justify-between", "py-1.5"], [1, "text-emerald-700", "font-semibold"], [1, "flex", "items-center", "justify-between", "p-3.5", "rounded-xl", "border", "border-[#E5E7EB]"], [1, "text-sm", "font-semibold", "text-[#111827]", "block"], [1, "text-xs", "text-[#6B7280]", "block"], [1, "w-11", "h-6", "bg-gray-200", "peer-focus:outline-none", "rounded-full", "peer", "peer-checked:after:translate-x-full", "peer-checked:after:border-white", "after:content-['']", "after:absolute", "after:top-[2px]", "after:left-[2px]", "after:bg-white", "after:border-gray-300", "after:border", "after:rounded-full", "after:h-5", "after:w-5", "after:transition-all", "peer-checked:bg-amber-600"], [1, "space-y-2.5", "mt-3", "text-xs"], [1, "flex", "items-center", "justify-between"], [1, "text-emerald-600", "font-semibold"], ["type", "button", 1, "text-emerald-600", "hover:text-emerald-900", "font-bold", 3, "click"]], template: function SettingsComponent_Template(rf, ctx) {
      if (rf & 1) {
        i03.\u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "span", 2);
        i03.\u0275\u0275text(4, "STORE CONFIGURATION");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(5, "h1", 3);
        i03.\u0275\u0275text(6, "System Settings");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(7, "p", 4);
        i03.\u0275\u0275text(8, " Security keys, packaging protocols, delivery APIs and administrator permissions. ");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(9, "button", 5);
        i03.\u0275\u0275domListener("click", function SettingsComponent_Template_button_click_9_listener() {
          return ctx.saveSettings();
        });
        i03.\u0275\u0275domElementStart(10, "span");
        i03.\u0275\u0275text(11, "\u{1F4BE}");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275text(12, " Save All Settings ");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275conditionalCreate(13, SettingsComponent_Conditional_13_Template, 5, 1, "div", 6);
        i03.\u0275\u0275domElementStart(14, "div", 7)(15, "div", 8)(16, "div", 9)(17, "h2", 10);
        i03.\u0275\u0275text(18, "Discreet Packaging & Privacy Protocols");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(19, "p", 11);
        i03.\u0275\u0275text(20, " Strict guidelines governing external labeling, courier manifests, and airway bill descriptions. ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(21, "div", 12)(22, "div", 13)(23, "div")(24, "strong", 14);
        i03.\u0275\u0275text(25, "Zero Product Branding External Enclosure");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(26, "span", 15);
        i03.\u0275\u0275text(27, " All shipments dispatched in plain brown double-walled corrugated boxes with tamper-evident security tape. ");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(28, "span", 16);
        i03.\u0275\u0275text(29, " \u2713 Always Enforced ");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(30, "div", 17)(31, "div")(32, "strong", 14);
        i03.\u0275\u0275text(33, "Discreet Courier Airway Bill Description");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(34, "span", 15);
        i03.\u0275\u0275text(35, ' Waybill item category declared as generic "Healthcare & Personal Essentials". ');
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(36, "label", 18)(37, "input", 19);
        i03.\u0275\u0275domListener("change", function SettingsComponent_Template_input_change_37_listener() {
          return ctx.discreetWaybill.set(!ctx.discreetWaybill());
        });
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElement(38, "div", 20);
        i03.\u0275\u0275domElementEnd()()()();
        i03.\u0275\u0275domElementStart(39, "div", 9)(40, "h2", 10);
        i03.\u0275\u0275text(41, "Currency, Pricing & Taxation");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(42, "p", 11);
        i03.\u0275\u0275text(43, " Operational settlement currency and statutory value-added tax rates. ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(44, "div", 21)(45, "div")(46, "label", 22);
        i03.\u0275\u0275text(47, " Settlement Currency ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElement(48, "input", 23);
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(49, "div")(50, "label", 22);
        i03.\u0275\u0275text(51, " Value Added Tax (VAT Rate) ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(52, "div", 24)(53, "input", 25);
        i03.\u0275\u0275domListener("input", function SettingsComponent_Template_input_input_53_listener($event) {
          return ctx.vatRate.set(+$event.target.value);
        });
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(54, "span", 26);
        i03.\u0275\u0275text(55, "% FIRS");
        i03.\u0275\u0275domElementEnd()()();
        i03.\u0275\u0275domElementStart(56, "div", 27)(57, "label", 22);
        i03.\u0275\u0275text(58, " Tax Identification Number (FIRS TIN) ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(59, "input", 28);
        i03.\u0275\u0275domListener("input", function SettingsComponent_Template_input_input_59_listener($event) {
          return ctx.firsTin.set($event.target.value);
        });
        i03.\u0275\u0275domElementEnd()()()();
        i03.\u0275\u0275domElementStart(60, "div", 9)(61, "h2", 10);
        i03.\u0275\u0275text(62, "Shipping Thresholds & Logistics");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(63, "p", 11);
        i03.\u0275\u0275text(64, " Rules for automated shipping fee calculation and fulfillment cut-offs. ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(65, "div", 21)(66, "div")(67, "label", 22);
        i03.\u0275\u0275text(68, " Free Shipping Threshold (NGN) ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(69, "div", 24)(70, "span", 29);
        i03.\u0275\u0275text(71, "\u20A6");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(72, "input", 30);
        i03.\u0275\u0275domListener("input", function SettingsComponent_Template_input_input_72_listener($event) {
          return ctx.freeShippingThreshold.set(+$event.target.value);
        });
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(73, "span", 31);
        i03.\u0275\u0275text(74, "Orders equal or above qualify for 100% free delivery");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(75, "div")(76, "label", 22);
        i03.\u0275\u0275text(77, " Standard Lagos Flat Delivery (NGN) ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(78, "div", 24)(79, "span", 29);
        i03.\u0275\u0275text(80, "\u20A6");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(81, "input", 30);
        i03.\u0275\u0275domListener("input", function SettingsComponent_Template_input_input_81_listener($event) {
          return ctx.lagosShippingFee.set(+$event.target.value);
        });
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(82, "span", 31);
        i03.\u0275\u0275text(83, "Standard courier rate within Lagos metropolis");
        i03.\u0275\u0275domElementEnd()()()()();
        i03.\u0275\u0275domElementStart(84, "div", 32)(85, "div", 9)(86, "h2", 10);
        i03.\u0275\u0275text(87, "Current Administrator");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(88, "p", 11);
        i03.\u0275\u0275text(89, "Signed-in profile credentials");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(90, "div", 33)(91, "div", 34);
        i03.\u0275\u0275text(92, " NA ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(93, "div")(94, "strong", 14);
        i03.\u0275\u0275text(95);
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(96, "span", 35);
        i03.\u0275\u0275text(97);
        i03.\u0275\u0275domElementEnd()()();
        i03.\u0275\u0275domElementStart(98, "div", 36)(99, "div", 37)(100, "span", 38);
        i03.\u0275\u0275text(101, "Role:");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(102, "span", 39);
        i03.\u0275\u0275text(103, "Super Administrator");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(104, "div", 37)(105, "span", 38);
        i03.\u0275\u0275text(106, "Active Session:");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(107, "span", 40);
        i03.\u0275\u0275text(108, "WAF / Secure 2FA");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(109, "div", 41)(110, "span", 38);
        i03.\u0275\u0275text(111, "Security Compliance:");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(112, "span", 42);
        i03.\u0275\u0275text(113, "Tier-1 PCI-DSS");
        i03.\u0275\u0275domElementEnd()()()();
        i03.\u0275\u0275domElementStart(114, "div", 9)(115, "h2", 10);
        i03.\u0275\u0275text(116, "Maintenance & Storefront Lock");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(117, "p", 11);
        i03.\u0275\u0275text(118, " Emergency lock for database migrations or catalog audits ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(119, "div", 43)(120, "div")(121, "span", 44);
        i03.\u0275\u0275text(122, "Maintenance Mode");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(123, "span", 45);
        i03.\u0275\u0275text(124);
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(125, "label", 18)(126, "input", 19);
        i03.\u0275\u0275domListener("change", function SettingsComponent_Template_input_change_126_listener() {
          return ctx.maintenanceMode.set(!ctx.maintenanceMode());
        });
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElement(127, "div", 46);
        i03.\u0275\u0275domElementEnd()()();
        i03.\u0275\u0275domElementStart(128, "div", 9)(129, "h2", 10);
        i03.\u0275\u0275text(130, "Live Hub Telemetry");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(131, "div", 47)(132, "div", 48)(133, "span", 38);
        i03.\u0275\u0275text(134, "Paystack Webhook API:");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(135, "span", 49);
        i03.\u0275\u0275text(136, "\u25CF Connected (200 OK)");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(137, "div", 48)(138, "span", 38);
        i03.\u0275\u0275text(139, "Redis Session Store:");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(140, "span", 49);
        i03.\u0275\u0275text(141, "\u25CF 1.2ms latency");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(142, "div", 48)(143, "span", 38);
        i03.\u0275\u0275text(144, "NAFDAC Certificate Registry:");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(145, "span", 49);
        i03.\u0275\u0275text(146, "\u25CF Verified Active");
        i03.\u0275\u0275domElementEnd()()()()()()();
      }
      if (rf & 2) {
        i03.\u0275\u0275advance(13);
        i03.\u0275\u0275conditional(ctx.toastMessage() ? 13 : -1);
        i03.\u0275\u0275advance(24);
        i03.\u0275\u0275domProperty("checked", ctx.discreetWaybill());
        i03.\u0275\u0275advance(16);
        i03.\u0275\u0275domProperty("value", ctx.vatRate());
        i03.\u0275\u0275advance(6);
        i03.\u0275\u0275domProperty("value", ctx.firsTin());
        i03.\u0275\u0275advance(13);
        i03.\u0275\u0275domProperty("value", ctx.freeShippingThreshold());
        i03.\u0275\u0275advance(9);
        i03.\u0275\u0275domProperty("value", ctx.lagosShippingFee());
        i03.\u0275\u0275advance(14);
        i03.\u0275\u0275textInterpolate(ctx.adminName());
        i03.\u0275\u0275advance(2);
        i03.\u0275\u0275textInterpolate(ctx.adminEmail());
        i03.\u0275\u0275advance(27);
        i03.\u0275\u0275textInterpolate1(" ", ctx.maintenanceMode() ? "Storefront showing maintenance notice" : "Storefront is live to public", " ");
        i03.\u0275\u0275advance(2);
        i03.\u0275\u0275domProperty("checked", ctx.maintenanceMode());
      }
    }, dependencies: [CommonModule3, RouterModule3], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassMetadata(SettingsComponent, [{
    type: Component3,
    args: [{ selector: "app-system-settings", standalone: true, imports: [CommonModule3, RouterModule3], template: `<div class="admin-view-wrap">
  <!-- Header -->
  <div class="admin-view-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
    <div>
      <span class="admin-view-eyebrow">STORE CONFIGURATION</span>
      <h1 class="admin-view-title">System Settings</h1>
      <p class="admin-view-sub">
        Security keys, packaging protocols, delivery APIs and administrator permissions.
      </p>
    </div>
    <button
      type="button"
      (click)="saveSettings()"
      class="bg-[#5F0819] hover:bg-[#430612] text-white px-6 py-2.5 rounded-xl font-semibold text-sm shadow-sm inline-flex items-center gap-2 cursor-pointer transition-colors"
    >
      <span>\u{1F4BE}</span> Save All Settings
    </button>
  </div>

  @if (toastMessage()) {
    <div class="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center justify-between animate-in fade-in">
      <span>{{ toastMessage() }}</span>
      <button type="button" (click)="toastMessage.set('')" class="text-emerald-600 hover:text-emerald-900 font-bold">\u2715</button>
    </div>
  }

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <!-- Left 2 Cols: Main Settings Form -->
    <div class="lg:col-span-2 space-y-6">
      <!-- 1. Packaging & Privacy -->
      <div class="admin-card bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs">
        <h2 class="text-base font-bold text-[#111827] mb-1">Discreet Packaging & Privacy Protocols</h2>
        <p class="text-xs text-[#6B7280] mb-4">
          Strict guidelines governing external labeling, courier manifests, and airway bill descriptions.
        </p>

        <div class="space-y-4">
          <div class="flex items-center justify-between p-4 rounded-xl border border-[#E5E7EB] bg-[#FAF8F5]/60">
            <div>
              <strong class="text-sm text-[#111827] block">Zero Product Branding External Enclosure</strong>
              <span class="text-xs text-[#6B7280]">
                All shipments dispatched in plain brown double-walled corrugated boxes with tamper-evident security tape.
              </span>
            </div>
            <span class="admin-status-badge is-success text-xs font-semibold px-3 py-1 rounded-full bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
              \u2713 Always Enforced
            </span>
          </div>

          <div class="flex items-center justify-between p-4 rounded-xl border border-[#E5E7EB]">
            <div>
              <strong class="text-sm text-[#111827] block">Discreet Courier Airway Bill Description</strong>
              <span class="text-xs text-[#6B7280]">
                Waybill item category declared as generic "Healthcare & Personal Essentials".
              </span>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                [checked]="discreetWaybill()"
                (change)="discreetWaybill.set(!discreetWaybill())"
                class="sr-only peer"
              />
              <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#5F0819]"></div>
            </label>
          </div>
        </div>
      </div>

      <!-- 2. Currency & Taxation -->
      <div class="admin-card bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs">
        <h2 class="text-base font-bold text-[#111827] mb-1">Currency, Pricing & Taxation</h2>
        <p class="text-xs text-[#6B7280] mb-4">
          Operational settlement currency and statutory value-added tax rates.
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-[#374151] uppercase tracking-wider mb-1.5">
              Settlement Currency
            </label>
            <input
              type="text"
              disabled
              value="\u20A6 NGN \u2014 Nigerian Naira"
              class="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E5E7EB] rounded-xl text-sm font-semibold text-[#111827]"
            />
          </div>

          <div>
            <label class="block text-xs font-bold text-[#374151] uppercase tracking-wider mb-1.5">
              Value Added Tax (VAT Rate)
            </label>
            <div class="relative">
              <input
                type="number"
                [value]="vatRate()"
                (input)="vatRate.set(+$any($event.target).value)"
                class="w-full px-3.5 py-2.5 bg-white border border-[#D1D5DB] rounded-xl text-sm font-semibold text-[#111827] focus:outline-none focus:border-[#5F0819]"
              />
              <span class="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#6B7280]">% FIRS</span>
            </div>
          </div>

          <div class="sm:col-span-2">
            <label class="block text-xs font-bold text-[#374151] uppercase tracking-wider mb-1.5">
              Tax Identification Number (FIRS TIN)
            </label>
            <input
              type="text"
              [value]="firsTin()"
              (input)="firsTin.set($any($event.target).value)"
              class="w-full px-3.5 py-2.5 bg-white border border-[#D1D5DB] rounded-xl text-sm font-mono text-[#111827] focus:outline-none focus:border-[#5F0819]"
            />
          </div>
        </div>
      </div>

      <!-- 3. Shipping Rules -->
      <div class="admin-card bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs">
        <h2 class="text-base font-bold text-[#111827] mb-1">Shipping Thresholds & Logistics</h2>
        <p class="text-xs text-[#6B7280] mb-4">
          Rules for automated shipping fee calculation and fulfillment cut-offs.
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-bold text-[#374151] uppercase tracking-wider mb-1.5">
              Free Shipping Threshold (NGN)
            </label>
            <div class="relative">
              <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-[#6B7280]">\u20A6</span>
              <input
                type="number"
                [value]="freeShippingThreshold()"
                (input)="freeShippingThreshold.set(+$any($event.target).value)"
                class="w-full pl-8 pr-4 py-2.5 bg-white border border-[#D1D5DB] rounded-xl text-sm font-semibold text-[#111827] focus:outline-none focus:border-[#5F0819]"
              />
            </div>
            <span class="text-[11px] text-[#6B7280] mt-1 block">Orders equal or above qualify for 100% free delivery</span>
          </div>

          <div>
            <label class="block text-xs font-bold text-[#374151] uppercase tracking-wider mb-1.5">
              Standard Lagos Flat Delivery (NGN)
            </label>
            <div class="relative">
              <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-[#6B7280]">\u20A6</span>
              <input
                type="number"
                [value]="lagosShippingFee()"
                (input)="lagosShippingFee.set(+$any($event.target).value)"
                class="w-full pl-8 pr-4 py-2.5 bg-white border border-[#D1D5DB] rounded-xl text-sm font-semibold text-[#111827] focus:outline-none focus:border-[#5F0819]"
              />
            </div>
            <span class="text-[11px] text-[#6B7280] mt-1 block">Standard courier rate within Lagos metropolis</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Right 1 Col: Admin Profile & Maintenance -->
    <div class="space-y-6">
      <!-- Admin Profile Card -->
      <div class="admin-card bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs">
        <h2 class="text-base font-bold text-[#111827] mb-1">Current Administrator</h2>
        <p class="text-xs text-[#6B7280] mb-4">Signed-in profile credentials</p>

        <div class="flex items-center gap-3 p-3 bg-[#FAF8F5] rounded-xl border border-[#E6E1DA] mb-4">
          <div class="w-10 h-10 rounded-full bg-[#5F0819] text-[#FAF7F2] font-bold text-sm flex items-center justify-center">
            NA
          </div>
          <div>
            <strong class="text-sm text-[#111827] block">{{ adminName() }}</strong>
            <span class="text-xs text-[#6B7280] block font-mono">{{ adminEmail() }}</span>
          </div>
        </div>

        <div class="space-y-3 text-xs">
          <div class="flex justify-between py-1.5 border-b border-[#F3F4F6]">
            <span class="text-[#6B7280]">Role:</span>
            <span class="font-bold text-[#5F0819]">Super Administrator</span>
          </div>
          <div class="flex justify-between py-1.5 border-b border-[#F3F4F6]">
            <span class="text-[#6B7280]">Active Session:</span>
            <span class="font-mono text-[#111827]">WAF / Secure 2FA</span>
          </div>
          <div class="flex justify-between py-1.5">
            <span class="text-[#6B7280]">Security Compliance:</span>
            <span class="text-emerald-700 font-semibold">Tier-1 PCI-DSS</span>
          </div>
        </div>
      </div>

      <!-- Maintenance Mode Switch -->
      <div class="admin-card bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs">
        <h2 class="text-base font-bold text-[#111827] mb-1">Maintenance & Storefront Lock</h2>
        <p class="text-xs text-[#6B7280] mb-4">
          Emergency lock for database migrations or catalog audits
        </p>

        <div class="flex items-center justify-between p-3.5 rounded-xl border border-[#E5E7EB]">
          <div>
            <span class="text-sm font-semibold text-[#111827] block">Maintenance Mode</span>
            <span class="text-xs text-[#6B7280] block">
              {{ maintenanceMode() ? "Storefront showing maintenance notice" : "Storefront is live to public" }}
            </span>
          </div>
          <label class="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              [checked]="maintenanceMode()"
              (change)="maintenanceMode.set(!maintenanceMode())"
              class="sr-only peer"
            />
            <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-600"></div>
          </label>
        </div>
      </div>

      <!-- Live Sync Telemetry -->
      <div class="admin-card bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs">
        <h2 class="text-base font-bold text-[#111827] mb-1">Live Hub Telemetry</h2>
        <div class="space-y-2.5 mt-3 text-xs">
          <div class="flex items-center justify-between">
            <span class="text-[#6B7280]">Paystack Webhook API:</span>
            <span class="text-emerald-600 font-semibold">\u25CF Connected (200 OK)</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-[#6B7280]">Redis Session Store:</span>
            <span class="text-emerald-600 font-semibold">\u25CF 1.2ms latency</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-[#6B7280]">NAFDAC Certificate Registry:</span>
            <span class="text-emerald-600 font-semibold">\u25CF Verified Active</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(SettingsComponent, { className: "SettingsComponent", filePath: "projects/admin-users/src/app/settings/settings.component.ts", lineNumber: 11 });
})();

// projects/admin-users/src/app/app.routes.ts
var ADMIN_USERS_ROUTES = [
  { path: "", component: UsersManagementComponent },
  { path: "users", component: UsersManagementComponent },
  { path: "roles", component: RolesComponent },
  { path: "settings", component: SettingsComponent }
];
export {
  ADMIN_USERS_ROUTES
};
//# sourceMappingURL=Module.js.map
