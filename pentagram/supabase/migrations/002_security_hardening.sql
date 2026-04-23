-- Harden lead-capture tables for production use.

alter table public.contacts
  alter column first_name type varchar(80),
  alter column last_name type varchar(80),
  alter column email type varchar(160),
  alter column phone type varchar(20),
  alter column interest type varchar(120),
  alter column status type varchar(20);

alter table public.estimates
  alter column name type varchar(120),
  alter column email type varchar(160),
  alter column phone type varchar(20),
  alter column property_type type varchar(40),
  alter column design_style type varchar(40),
  alter column package_tier type varchar(40),
  alter column timeline type varchar(80),
  alter column status type varchar(20);

alter table public.contacts
  add constraint contacts_email_format_chk
    check (email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'),
  add constraint contacts_phone_format_chk
    check (regexp_replace(phone, '\D', '', 'g') ~ '^[6-9][0-9]{9}$'),
  add constraint contacts_message_length_chk
    check (message is null or char_length(message) <= 2000),
  add constraint contacts_interest_length_chk
    check (interest is null or char_length(interest) <= 120),
  add constraint contacts_status_allowed_chk
    check (status in ('new', 'reviewed', 'converted', 'closed'));

alter table public.estimates
  add constraint estimates_email_format_chk
    check (email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'),
  add constraint estimates_phone_format_chk
    check (regexp_replace(phone, '\D', '', 'g') ~ '^[6-9][0-9]{9}$'),
  add constraint estimates_message_length_chk
    check (message is null or char_length(message) <= 2000),
  add constraint estimates_area_bounds_chk
    check (area_sqft is null or (area_sqft >= 300 and area_sqft <= 10000)),
  add constraint estimates_total_bounds_chk
    check (total_estimate is null or total_estimate >= 0),
  add constraint estimates_status_allowed_chk
    check (status in ('new', 'quoted', 'converted', 'closed'));
