import React from "react";
import logo from "../../images/cdnlogo.com_meikirch.svg";

/* ── Types ───────────────────────────────────────── */

type Breadcrumb = {
  label: string;
  href?: string;
};

type PageHeaderProps = {
  title: string;
  breadcrumbs?: Breadcrumb[];
};

/**
 * PageHeader
 * Renders the blue-gradient banner with title, breadcrumb, and company logo.
 */
export default function PageHeader({
  title,
  breadcrumbs = [],
}: PageHeaderProps) {
  return (
    <div className="page-header_wrapper">
      <div className="page-header_left">
        <h2>{title}</h2>

        <div className="breadcrumb">
          {breadcrumbs.map((crumb, i) => (
            <React.Fragment key={i}>
              {i > 0 && <span>/</span>}

              {crumb.href ? (
                <a href={crumb.href}>{crumb.label}</a>
              ) : (
                <span>{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="page-header_right">
        <div className="page-header_company">
          <img
            src={logo}
            alt="Company Logo"
            className="page-header_company-logo"
          />
        </div>
      </div>
    </div>
  );
}